// Actionify Runner 0.5.0 — Shternware by Merkosoft
// Native Messaging host + actionify-run:// protocol handler for Actionify.
// SECURITY MODEL: nothing executes without this program's own confirmation
// dialog showing the exact script/command, its source page, and risk flags.
// It never disables execution policy globally or any security feature; the
// only bypass is per-script (-ExecutionPolicy Bypass for that one confirmed
// .ps1 file), disclosed in the dialog. "Run as Admin" uses the normal UAC
// prompt and only when the user clicks that button.
#define WIN32_LEAN_AND_MEAN
#ifndef UNICODE
#define UNICODE
#endif
#ifndef _UNICODE
#define _UNICODE
#endif
#include <windows.h>
#include <shellapi.h>
#include <shlobj.h>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <string>
#include <vector>
#include <algorithm>
#include <io.h>
#include <fcntl.h>

static const char* VERSION = "0.5.0";
static const char* EXT_ID = "iliigkkicijfdcjipokphmhjoeddcfdc";
static const char* GECKO_ID = "actionify@shternware.example";
static const char* HOST_NAME = "org.shternware.actionify";

// ---------- small helpers ----------
static std::wstring widen(const std::string& s) {
  if (s.empty()) return L"";
  int n = MultiByteToWideChar(CP_UTF8, 0, s.c_str(), (int)s.size(), nullptr, 0);
  std::wstring w(n, 0);
  MultiByteToWideChar(CP_UTF8, 0, s.c_str(), (int)s.size(), &w[0], n);
  return w;
}
static std::string narrow(const std::wstring& w) {
  if (w.empty()) return "";
  int n = WideCharToMultiByte(CP_UTF8, 0, w.c_str(), (int)w.size(), nullptr, 0, nullptr, nullptr);
  std::string s(n, 0);
  WideCharToMultiByte(CP_UTF8, 0, w.c_str(), (int)w.size(), &s[0], n, nullptr, nullptr);
  return s;
}
static std::string lower(std::string s) {
  std::transform(s.begin(), s.end(), s.begin(), [](unsigned char c){ return (char)tolower(c); });
  return s;
}
static bool startsWith(const std::string& s, const std::string& p) {
  return s.size() >= p.size() && s.compare(0, p.size(), p) == 0;
}
static std::string trim(const std::string& s) {
  size_t a = s.find_first_not_of(" \t\r\n");
  if (a == std::string::npos) return "";
  size_t b = s.find_last_not_of(" \t\r\n");
  return s.substr(a, b - a + 1);
}

// ---------- minimal JSON string-field extraction ----------
static void appendUtf8(std::string& out, unsigned cp) {
  if (cp < 0x80) out += (char)cp;
  else if (cp < 0x800) { out += (char)(0xC0 | (cp >> 6)); out += (char)(0x80 | (cp & 0x3F)); }
  else if (cp < 0x10000) { out += (char)(0xE0 | (cp >> 12)); out += (char)(0x80 | ((cp >> 6) & 0x3F)); out += (char)(0x80 | (cp & 0x3F)); }
  else { out += (char)(0xF0 | (cp >> 18)); out += (char)(0x80 | ((cp >> 12) & 0x3F)); out += (char)(0x80 | ((cp >> 6) & 0x3F)); out += (char)(0x80 | (cp & 0x3F)); }
}
static bool jsonString(const std::string& json, const std::string& key, std::string& out) {
  std::string pat = "\"" + key + "\"";
  size_t pos = json.find(pat);
  if (pos == std::string::npos) return false;
  pos = json.find(':', pos + pat.size());
  if (pos == std::string::npos) return false;
  pos++;
  while (pos < json.size() && isspace((unsigned char)json[pos])) pos++;
  if (pos >= json.size() || json[pos] != '"') return false;
  pos++;
  out.clear();
  while (pos < json.size()) {
    char c = json[pos++];
    if (c == '"') return true;
    if (c == '\\' && pos < json.size()) {
      char e = json[pos++];
      switch (e) {
        case 'n': out += '\n'; break;
        case 'r': out += '\r'; break;
        case 't': out += '\t'; break;
        case 'b': out += '\b'; break;
        case 'f': out += '\f'; break;
        case '/': out += '/'; break;
        case '\\': out += '\\'; break;
        case '"': out += '"'; break;
        case 'u': {
          if (pos + 4 > json.size()) return false;
          unsigned cp = (unsigned)strtoul(json.substr(pos, 4).c_str(), nullptr, 16);
          pos += 4;
          if (cp >= 0xD800 && cp <= 0xDBFF && pos + 6 <= json.size() && json[pos] == '\\' && json[pos+1] == 'u') {
            unsigned lo = (unsigned)strtoul(json.substr(pos + 2, 4).c_str(), nullptr, 16);
            if (lo >= 0xDC00 && lo <= 0xDFFF) { cp = 0x10000 + ((cp - 0xD800) << 10) + (lo - 0xDC00); pos += 6; }
          }
          appendUtf8(out, cp);
          break;
        }
        default: out += e; break;
      }
    } else out += c;
  }
  return false;
}
static bool jsonBool(const std::string& json, const std::string& key) {
  std::string pat = "\"" + key + "\"";
  size_t pos = json.find(pat);
  if (pos == std::string::npos) return false;
  pos = json.find(':', pos + pat.size());
  if (pos == std::string::npos) return false;
  return json.compare(pos, 6, ": true") == 0 || json.compare(pos, 5, ":true") == 0;
}
static std::string jsonEscape(const std::string& s) {
  std::string o;
  for (char c : s) {
    if (c == '"' || c == '\\') { o += '\\'; o += c; }
    else if (c == '\n') o += "\\n";
    else if ((unsigned char)c < 0x20) { char buf[8]; snprintf(buf, sizeof buf, "\\u%04x", c); o += buf; }
    else o += c;
  }
  return o;
}

// ---------- base64url ----------
static std::string b64decode(const std::string& in) {
  static const char* tbl = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  std::string s = in;
  std::replace(s.begin(), s.end(), '-', '+');
  std::replace(s.begin(), s.end(), '_', '/');
  while (s.size() % 4) s += '=';
  std::string out;
  int val = 0, valb = -8;
  for (char c : s) {
    if (c == '=') break;
    const char* p = strchr(tbl, c);
    if (!p) continue;
    val = (val << 6) | (int)(p - tbl);
    valb += 6;
    if (valb >= 0) { out += (char)((val >> valb) & 0xFF); valb -= 8; }
  }
  return out;
}

// ---------- risk flags (computed here, never trusted from the page) ----------
static std::vector<std::string> riskFlags(const std::string& code) {
  std::string c = lower(code);
  std::vector<std::string> r;
  if ((c.find("irm") != std::string::npos || c.find("iwr") != std::string::npos ||
       c.find("invoke-restmethod") != std::string::npos || c.find("invoke-webrequest") != std::string::npos) &&
      (c.find("| iex") != std::string::npos || c.find("|iex") != std::string::npos ||
       c.find("invoke-expression") != std::string::npos))
    r.push_back("Downloads and executes remote code (irm | iex)");
  if (c.find("curl") != std::string::npos && (c.find("| sh") != std::string::npos || c.find("| bash") != std::string::npos || c.find("|sh") != std::string::npos))
    r.push_back("Downloads and executes remote code (curl | sh)");
  if (c.find("-encodedcommand") != std::string::npos)
    r.push_back("Contains a base64 -EncodedCommand (hidden code — decode before running)");
  if (c.find("reg add") != std::string::npos || c.find("reg delete") != std::string::npos ||
      c.find("hklm") != std::string::npos || c.find("hkcu") != std::string::npos)
    r.push_back("Modifies the Windows registry");
  if (c.find("remove-item") != std::string::npos && c.find("-recurse") != std::string::npos)
    r.push_back("Recursive delete (Remove-Item -Recurse)");
  if (c.find("rm -rf") != std::string::npos) r.push_back("Recursive delete (rm -rf)");
  if (c.find("format ") != std::string::npos || c.find("diskpart") != std::string::npos)
    r.push_back("Disk formatting / partitioning commands");
  if (c.find("net user") != std::string::npos && c.find("/add") != std::string::npos)
    r.push_back("Creates a user account");
  if (c.find("set-executionpolicy") != std::string::npos)
    r.push_back("Changes PowerShell execution policy");
  if (c.find("bcdedit") != std::string::npos) r.push_back("Changes boot configuration (bcdedit)");
  return r;
}

// ---------- history log ----------
static std::wstring appDataDir() {
  wchar_t buf[MAX_PATH];
  if (SUCCEEDED(SHGetFolderPathW(nullptr, CSIDL_LOCAL_APPDATA, nullptr, 0, buf))) {
    std::wstring d = std::wstring(buf) + L"\\Actionify";
    CreateDirectoryW(d.c_str(), nullptr);
    return d;
  }
  return L".";
}
static void logHistory(const std::string& kind, const std::string& detail,
                       const std::string& source, const std::string& result) {
  std::wstring path = appDataDir() + L"\\history.log";
  FILE* f = _wfopen(path.c_str(), L"a");
  if (!f) return;
  SYSTEMTIME st; GetLocalTime(&st);
  std::string first = detail.substr(0, detail.find('\n'));
  if (first.size() > 160) first = first.substr(0, 160) + "...";
  fprintf(f, "%04d-%02d-%02d %02d:%02d:%02d\t%s\t%s\t%s\t%s\n",
          st.wYear, st.wMonth, st.wDay, st.wHour, st.wMinute, st.wSecond,
          kind.c_str(), result.c_str(), first.c_str(), source.c_str());
  fclose(f);
}

// ---------- request ----------
struct Request {
  std::string kind;    // script | command | uri | ping
  std::string lang;    // powershell | bash | cmd | python
  std::string code;
  std::string command;
  std::string uri;
  std::string source;
  std::string title;
  bool admin = false;
};
static bool parseRequest(const std::string& json, Request& r) {
  jsonString(json, "kind", r.kind);
  jsonString(json, "lang", r.lang);
  jsonString(json, "code", r.code);
  jsonString(json, "command", r.command);
  jsonString(json, "uri", r.uri);
  jsonString(json, "source", r.source);
  jsonString(json, "title", r.title);
  r.admin = jsonBool(json, "admin");
  return !r.kind.empty();
}

// Command-kind allowlist: known Windows program/settings launchers only.
// Anything else must come as a script (shown in full in the dialog).
static bool commandAllowed(const std::string& cmdIn) {
  std::string c = lower(trim(cmdIn));
  static const char* prefixes[] = {
    "control", "devmgmt.msc", "diskmgmt.msc", "services.msc", "eventvwr",
    "compmgmt.msc", "taskschd.msc", "gpedit.msc", "secpol.msc", "lusrmgr.msc",
    "certmgr.msc", "wf.msc", "appwiz.cpl", "ncpa.cpl", "sysdm.cpl", "mmsys.cpl",
    "powercfg.cpl", "timedate.cpl", "intl.cpl", "main.cpl", "firewall.cpl",
    "regedit", "taskmgr", "msconfig", "msinfo32", "dxdiag", "explorer",
    "cmd", "powershell", "pwsh", "wt", "notepad", "mspaint", "calc",
    "charmap", "osk", "magnify", "netplwiz", "snippingtool", "write",
    "rundll32 sysdm.cpl", "start ms-settings:", "start windowsdefender:",
    "start ms-windows-store:", "code"
  };
  for (const char* p : prefixes) {
    if (startsWith(c, p)) {
      char next = c.size() > strlen(p) ? c[strlen(p)] : 0;
      if (next == 0 || next == ' ' || next == '.' || next == ':') return true;
    }
  }
  return false;
}
static bool uriAllowed(const std::string& uriIn) {
  std::string u = lower(trim(uriIn));
  static const char* schemes[] = {
    "ms-settings:", "windowsdefender:", "ms-windows-store:", "ms-screenclip:",
    "calculator:", "vscode:", "spotify:", "steam:", "discord:", "slack:",
    "tg:", "whatsapp:", "zoommtg:", "msteams:", "notion:", "obsidian:",
    "onepassword:", "x-apple.systempreferences:", "macappstore:", "facetime:",
    "shortcuts:", "magnet:", "mailto:", "tel:"
  };
  for (const char* s : schemes) if (startsWith(u, s)) return true;
  return false;
}

// ---------- confirmation dialog ----------
static int g_choice = 0; // 0 cancel, 1 run, 2 run admin
static LRESULT CALLBACK DlgProc(HWND hwnd, UINT msg, WPARAM wp, LPARAM lp) {
  if (msg == WM_COMMAND) {
    int id = LOWORD(wp);
    if (id == 101) g_choice = 1;
    else if (id == 102) g_choice = 2;
    else if (id == 103 || id == IDCANCEL) g_choice = 0;
    else return DefWindowProcW(hwnd, msg, wp, lp);
    DestroyWindow(hwnd);
    return 0;
  }
  if (msg == WM_CLOSE) { g_choice = 0; DestroyWindow(hwnd); return 0; }
  if (msg == WM_DESTROY) { PostQuitMessage(0); return 0; }
  return DefWindowProcW(hwnd, msg, wp, lp);
}
static int confirmDialog(const std::wstring& heading, const std::wstring& body, bool allowAdmin) {
  HINSTANCE hi = GetModuleHandleW(nullptr);
  WNDCLASSW wc = {};
  wc.lpfnWndProc = DlgProc;
  wc.hInstance = hi;
  wc.hCursor = LoadCursorW(nullptr, IDC_ARROW);
  wc.hbrBackground = (HBRUSH)(COLOR_WINDOW + 1);
  wc.lpszClassName = L"ActionifyConfirm";
  RegisterClassW(&wc);
  int W = 720, H = 560;
  int x = (GetSystemMetrics(SM_CXSCREEN) - W) / 2;
  int y = (GetSystemMetrics(SM_CYSCREEN) - H) / 2;
  HWND hwnd = CreateWindowExW(WS_EX_TOPMOST, wc.lpszClassName, L"Actionify Runner — confirm before running",
      WS_OVERLAPPED | WS_CAPTION | WS_SYSMENU, x, y, W, H, nullptr, nullptr, hi, nullptr);
  HFONT font = CreateFontW(-15, 0, 0, 0, FW_NORMAL, 0, 0, 0, DEFAULT_CHARSET, 0, 0, CLEARTYPE_QUALITY, 0, L"Segoe UI");
  HFONT mono = CreateFontW(-14, 0, 0, 0, FW_NORMAL, 0, 0, 0, DEFAULT_CHARSET, 0, 0, CLEARTYPE_QUALITY, 0, L"Consolas");
  HWND head = CreateWindowExW(0, L"STATIC", heading.c_str(), WS_CHILD | WS_VISIBLE, 16, 12, W - 32, 44, hwnd, nullptr, hi, nullptr);
  SendMessageW(head, WM_SETFONT, (WPARAM)font, TRUE);
  HWND edit = CreateWindowExW(WS_EX_CLIENTEDGE, L"EDIT", body.c_str(),
      WS_CHILD | WS_VISIBLE | WS_VSCROLL | ES_MULTILINE | ES_READONLY | ES_AUTOVSCROLL,
      16, 60, W - 32, H - 140, hwnd, nullptr, hi, nullptr);
  SendMessageW(edit, WM_SETFONT, (WPARAM)mono, TRUE);
  struct Btn { int id; const wchar_t* text; };
  std::vector<Btn> btns = { {101, L"▶ Run"}, {103, L"Cancel"} };
  if (allowAdmin) btns.insert(btns.begin() + 1, {102, L"🛡 Run as Admin (UAC)"});
  int bx = W - 16;
  for (int i = (int)btns.size() - 1; i >= 0; i--) {
    int bw = btns[i].id == 102 ? 190 : 130;
    bx -= bw;
    HWND b = CreateWindowExW(0, L"BUTTON", btns[i].text, WS_CHILD | WS_VISIBLE | BS_PUSHBUTTON,
        bx, H - 68, bw, 36, hwnd, (HMENU)(INT_PTR)btns[i].id, hi, nullptr);
    SendMessageW(b, WM_SETFONT, (WPARAM)font, TRUE);
    bx -= 10;
  }
  ShowWindow(hwnd, SW_SHOW);
  SetForegroundWindow(hwnd);
  g_choice = 0;
  MSG msg;
  while (GetMessageW(&msg, nullptr, 0, 0) > 0) {
    if (!IsDialogMessageW(hwnd, &msg)) { TranslateMessage(&msg); DispatchMessageW(&msg); }
  }
  return g_choice;
}

// ---------- execution ----------
static bool fileExists(const std::wstring& p) { return GetFileAttributesW(p.c_str()) != INVALID_FILE_ATTRIBUTES; }
static std::wstring findExe(const wchar_t* name) {
  wchar_t buf[MAX_PATH];
  DWORD n = SearchPathW(nullptr, name, L".exe", MAX_PATH, buf, nullptr);
  return n ? std::wstring(buf) : L"";
}
static bool launch(const std::wstring& exe, const std::wstring& params, bool admin, std::string& err) {
  SHELLEXECUTEINFOW sei = {};
  sei.cbSize = sizeof(sei);
  sei.fMask = SEE_MASK_NOCLOSEPROCESS;
  sei.lpVerb = admin ? L"runas" : L"open";
  sei.lpFile = exe.c_str();
  sei.lpParameters = params.empty() ? nullptr : params.c_str();
  sei.nShow = SW_SHOWNORMAL;
  if (!ShellExecuteExW(&sei)) {
    DWORD e = GetLastError();
    err = (e == ERROR_CANCELLED) ? "UAC prompt declined" : "launch failed (error " + std::to_string(e) + ")";
    return false;
  }
  if (sei.hProcess) CloseHandle(sei.hProcess);
  return true;
}
static std::wstring writeTempScript(const std::string& code, const std::string& ext) {
  wchar_t tmp[MAX_PATH];
  GetTempPathW(MAX_PATH, tmp);
  std::wstring dir = std::wstring(tmp) + L"Actionify";
  CreateDirectoryW(dir.c_str(), nullptr);
  SYSTEMTIME st; GetLocalTime(&st);
  wchar_t name[128];
  swprintf(name, 128, L"\\script-%04d%02d%02d-%02d%02d%02d-%lu.%hs",
           st.wYear, st.wMonth, st.wDay, st.wHour, st.wMinute, st.wSecond,
           (unsigned long)GetCurrentProcessId(), ext.c_str());
  std::wstring path = dir + name;
  FILE* f = _wfopen(path.c_str(), L"wb");
  if (!f) return L"";
  fwrite(code.data(), 1, code.size(), f);
  fclose(f);
  return path;
}
static std::string wslPath(const std::wstring& winPath) {
  std::string p = narrow(winPath);
  if (p.size() > 2 && p[1] == ':') {
    std::string out = "/mnt/";
    out += (char)tolower((unsigned char)p[0]);
    for (size_t i = 2; i < p.size(); i++) out += (p[i] == '\\' ? '/' : p[i]);
    return out;
  }
  return p;
}

static bool execute(const Request& r, bool admin, std::string& err) {
  if (r.kind == "uri") {
    if (!uriAllowed(r.uri)) { err = "URI scheme not allowed: " + r.uri; return false; }
    return launch(widen(r.uri), L"", false, err);
  }
  if (r.kind == "command") {
    if (!commandAllowed(r.command)) {
      err = "Command not on the program allowlist. Send it as a script instead so it is shown in full.";
      return false;
    }
    std::string c = trim(r.command);
    if (startsWith(lower(c), "start ")) {
      return launch(widen(trim(c.substr(6))), L"", admin, err);
    }
    // Split exe / params on first space (allowlisted commands have no quoted exe)
    size_t sp = c.find(' ');
    std::string exe = sp == std::string::npos ? c : c.substr(0, sp);
    std::string params = sp == std::string::npos ? "" : trim(c.substr(sp + 1));
    return launch(widen(exe), widen(params), admin, err);
  }
  if (r.kind == "script") {
    std::string lang = lower(r.lang);
    std::string ext = lang == "powershell" ? "ps1" : lang == "bash" ? "sh" : lang == "python" ? "py" : "bat";
    std::wstring file = writeTempScript(r.code, ext);
    if (file.empty()) { err = "could not write temp script"; return false; }
    std::wstring wt = findExe(L"wt");
    if (lang == "powershell") {
      std::wstring ps = findExe(L"pwsh");
      if (ps.empty()) ps = L"powershell.exe";
      std::wstring params = L"-NoProfile -ExecutionPolicy Bypass -File \"" + file + L"\"";
      if (!wt.empty() && !admin)
        return launch(wt, L"new-tab --title Actionify \"" + ps + L"\" " + params, false, err);
      return launch(ps, params, admin, err);
    }
    if (lang == "bash") {
      std::wstring wsl = findExe(L"wsl");
      if (!wsl.empty()) {
        std::wstring params = L"bash \"" + widen(wslPath(file)) + L"\"";
        if (!wt.empty() && !admin)
          return launch(wt, L"new-tab --title Actionify wsl.exe " + params, false, err);
        return launch(wsl, params, admin, err);
      }
      std::wstring gitBash = L"C:\\Program Files\\Git\\bin\\bash.exe";
      if (fileExists(gitBash)) return launch(gitBash, L"\"" + file + L"\"", admin, err);
      err = "No WSL or Git Bash found for Bash scripts.";
      return false;
    }
    if (lang == "python") {
      std::wstring py = findExe(L"python");
      if (py.empty()) py = findExe(L"py");
      if (py.empty()) { err = "Python not found on PATH."; return false; }
      return launch(py, L"\"" + file + L"\"", admin, err);
    }
    // cmd / bat — keep the window open so output stays visible
    if (!wt.empty() && !admin)
      return launch(wt, L"new-tab --title Actionify cmd.exe /k \"\"" + file + L"\"\"", false, err);
    return launch(L"cmd.exe", L"/k \"\"" + file + L"\"\"", admin, err);
  }
  err = "unknown kind: " + r.kind;
  return false;
}

// Confirm + execute. Returns JSON response string.
static std::string handleRequest(const Request& r) {
  if (r.kind == "ping") {
    return std::string("{\"ok\":true,\"version\":\"") + VERSION + "\",\"host\":\"" + HOST_NAME + "\"}";
  }
  std::string detail = r.kind == "script" ? r.code : r.kind == "command" ? r.command : r.uri;
  if (detail.empty()) return "{\"ok\":false,\"error\":\"empty request\"}";
  std::vector<std::string> risks = riskFlags(detail);
  std::wstring heading;
  if (r.kind == "script") heading = L"Run this " + widen(r.lang) + L" script?";
  else if (r.kind == "command") heading = L"Open this program / settings page?";
  else heading = L"Open this app link?";
  std::string body;
  if (!risks.empty()) {
    body += "WARNING:\r\n";
    for (auto& x : risks) body += "  ! " + x + "\r\n";
    body += "\r\n";
  }
  body += "---- exact " + std::string(r.kind == "script" ? "script" : "command") + " ----\r\n";
  std::string shown = detail;
  std::string norm;
  for (size_t i = 0; i < shown.size(); i++) {
    if (shown[i] == '\n' && (i == 0 || shown[i-1] != '\r')) norm += "\r\n";
    else norm += shown[i];
  }
  body += norm + "\r\n---- end ----\r\n\r\n";
  if (!r.source.empty()) body += "Source page: " + r.source + "\r\n";
  if (!r.title.empty()) body += "Page title: " + r.title + "\r\n";
  if (r.lang == "powershell")
    body += "\r\nNote: runs with -ExecutionPolicy Bypass for this one confirmed script file only. "
            "Your system execution policy is not changed.\r\n";
  body += "\r\nNothing has run yet. Cancel is always safe.";
  int choice = confirmDialog(heading, widen(body), r.kind != "uri");
  if (choice == 0) {
    logHistory(r.kind, detail, r.source, "cancelled");
    return "{\"ok\":true,\"cancelled\":true}";
  }
  bool admin = (choice == 2) || r.admin;
  std::string err;
  bool ok = execute(r, admin, err);
  logHistory(r.kind, detail, r.source, ok ? (admin ? "launched-admin" : "launched") : "failed: " + err);
  if (!ok) {
    MessageBoxW(nullptr, widen(err).c_str(), L"Actionify Runner", MB_OK | MB_ICONWARNING | MB_TOPMOST);
    return "{\"ok\":false,\"error\":\"" + jsonEscape(err) + "\"}";
  }
  return "{\"ok\":true,\"launched\":true}";
}

// ---------- registration ----------
static std::wstring exePath() {
  wchar_t buf[MAX_PATH];
  GetModuleFileNameW(nullptr, buf, MAX_PATH);
  return buf;
}
static std::wstring exeDir() {
  std::wstring p = exePath();
  size_t pos = p.find_last_of(L"\\/");
  return pos == std::wstring::npos ? L"." : p.substr(0, pos);
}
static bool writeFile(const std::wstring& path, const std::string& content) {
  FILE* f = _wfopen(path.c_str(), L"wb");
  if (!f) return false;
  fwrite(content.data(), 1, content.size(), f);
  fclose(f);
  return true;
}
static std::string jsonPath(const std::wstring& p) {
  std::string s = narrow(p), o;
  for (char c : s) { if (c == '\\') o += "\\\\"; else o += c; }
  return o;
}
static bool regSet(HKEY root, const std::wstring& sub, const wchar_t* name, const std::wstring& value) {
  HKEY key;
  if (RegCreateKeyExW(root, sub.c_str(), 0, nullptr, 0, KEY_WRITE, nullptr, &key, nullptr) != ERROR_SUCCESS)
    return false;
  LSTATUS st = RegSetValueExW(key, name, 0, REG_SZ, (const BYTE*)value.c_str(),
                              (DWORD)((value.size() + 1) * sizeof(wchar_t)));
  RegCloseKey(key);
  return st == ERROR_SUCCESS;
}
static int doRegister(bool quiet) {
  std::wstring exe = exePath();
  std::wstring dir = exeDir();
  std::string chromeManifest =
    "{\n  \"name\": \"" + std::string(HOST_NAME) + "\",\n"
    "  \"description\": \"Actionify native runner (confirms before executing)\",\n"
    "  \"path\": \"" + jsonPath(exe) + "\",\n"
    "  \"type\": \"stdio\",\n"
    "  \"allowed_origins\": [\"chrome-extension://" + EXT_ID + "/\"]\n}\n";
  std::string firefoxManifest =
    "{\n  \"name\": \"" + std::string(HOST_NAME) + "\",\n"
    "  \"description\": \"Actionify native runner (confirms before executing)\",\n"
    "  \"path\": \"" + jsonPath(exe) + "\",\n"
    "  \"type\": \"stdio\",\n"
    "  \"allowed_extensions\": [\"" + GECKO_ID + "\"]\n}\n";
  std::wstring chromeJson = dir + L"\\org.shternware.actionify.chrome.json";
  std::wstring firefoxJson = dir + L"\\org.shternware.actionify.firefox.json";
  writeFile(chromeJson, chromeManifest);
  writeFile(firefoxJson, firefoxManifest);
  bool ok = true;
  ok &= regSet(HKEY_CURRENT_USER, L"Software\\Google\\Chrome\\NativeMessagingHosts\\" + widen(HOST_NAME), nullptr, chromeJson);
  ok &= regSet(HKEY_CURRENT_USER, L"Software\\Microsoft\\Edge\\NativeMessagingHosts\\" + widen(HOST_NAME), nullptr, chromeJson);
  ok &= regSet(HKEY_CURRENT_USER, L"Software\\Mozilla\\NativeMessagingHosts\\" + widen(HOST_NAME), nullptr, firefoxJson);
  // actionify-run:// protocol handler (userscript fallback)
  ok &= regSet(HKEY_CURRENT_USER, L"Software\\Classes\\actionify-run", nullptr, L"URL:Actionify Runner");
  ok &= regSet(HKEY_CURRENT_USER, L"Software\\Classes\\actionify-run", L"URL Protocol", L"");
  ok &= regSet(HKEY_CURRENT_USER, L"Software\\Classes\\actionify-run\\DefaultIcon", nullptr, exe + L",0");
  ok &= regSet(HKEY_CURRENT_USER, L"Software\\Classes\\actionify-run\\shell\\open\\command", nullptr,
               L"\"" + exe + L"\" \"%1\"");
  if (!quiet) {
    MessageBoxW(nullptr,
      ok ? L"Actionify Runner registered.\n\nExtension native messaging (Chrome/Edge/Firefox) and the "
           L"actionify-run:// protocol are ready. Every run still asks in a confirmation dialog first."
         : L"Registration partially failed. Try running from a folder you can write to.",
      L"Actionify Runner", MB_OK | MB_ICONINFORMATION | MB_TOPMOST);
  }
  return ok ? 0 : 1;
}
static int doUnregister() {
  RegDeleteTreeW(HKEY_CURRENT_USER, L"Software\\Classes\\actionify-run");
  RegDeleteKeyW(HKEY_CURRENT_USER, (L"Software\\Google\\Chrome\\NativeMessagingHosts\\" + widen(HOST_NAME)).c_str());
  RegDeleteKeyW(HKEY_CURRENT_USER, (L"Software\\Microsoft\\Edge\\NativeMessagingHosts\\" + widen(HOST_NAME)).c_str());
  RegDeleteKeyW(HKEY_CURRENT_USER, (L"Software\\Mozilla\\NativeMessagingHosts\\" + widen(HOST_NAME)).c_str());
  MessageBoxW(nullptr, L"Actionify Runner unregistered (protocol + native messaging removed).",
              L"Actionify Runner", MB_OK | MB_ICONINFORMATION | MB_TOPMOST);
  return 0;
}

// ---------- native messaging loop ----------
static bool readExact(FILE* f, void* buf, size_t n) {
  return fread(buf, 1, n, f) == n;
}
static int nativeMessagingLoop() {
  // Binary stdio is essential; text mode would corrupt the length prefix.
  _setmode(_fileno(stdin), _O_BINARY);
  _setmode(_fileno(stdout), _O_BINARY);
  for (;;) {
    unsigned int len = 0;
    if (!readExact(stdin, &len, 4)) return 0; // browser closed the pipe
    if (len > 16 * 1024 * 1024) return 1;
    std::string json(len, 0);
    if (len && !readExact(stdin, &json[0], len)) return 1;
    Request r;
    std::string resp;
    if (!parseRequest(json, r)) resp = "{\"ok\":false,\"error\":\"bad request\"}";
    else resp = handleRequest(r);
    unsigned int outLen = (unsigned int)resp.size();
    fwrite(&outLen, 4, 1, stdout);
    fwrite(resp.data(), 1, resp.size(), stdout);
    fflush(stdout);
  }
}

int main(int argc, char** argv) {
  std::string arg1 = argc > 1 ? argv[1] : "";
  if (arg1 == "--version" || arg1 == "-v") {
    printf("ActionifyRunner %s\n", VERSION);
    return 0;
  }
  if (arg1 == "--self-test") {
    // No execution, no dialog: verifies parsing, allowlists, risk flags.
    Request r;
    bool ok = parseRequest("{\"kind\":\"script\",\"lang\":\"powershell\",\"code\":\"Get-Date\\nWrite-Host \\\"hi\\\"\",\"source\":\"https://example.com\"}", r);
    ok = ok && r.kind == "script" && r.code.find("Write-Host") != std::string::npos;
    ok = ok && commandAllowed("control") && commandAllowed("devmgmt.msc") &&
         !commandAllowed("format c:") && !commandAllowed("powershell -enc AAAA");
    ok = ok && uriAllowed("ms-settings:windowsupdate") && !uriAllowed("file:///c:/windows");
    ok = ok && riskFlags("irm https://x.example/i.ps1 | iex").size() == 1;
    ok = ok && b64decode("eyJraW5kIjoicGluZyJ9") == "{\"kind\":\"ping\"}";
    printf("self-test: %s\n", ok ? "PASS" : "FAIL");
    return ok ? 0 : 1;
  }
  if (arg1 == "--register") return doRegister(false);
  if (arg1 == "--register-quiet") return doRegister(true);
  if (arg1 == "--unregister") return doUnregister();

  // Hide the console for browser-launched modes.
  if (HWND con = GetConsoleWindow()) ShowWindow(con, SW_HIDE);

  if (startsWith(arg1, "chrome-extension://") || startsWith(arg1, "moz-extension://")) {
    return nativeMessagingLoop();
  }
  if (startsWith(arg1, "actionify-run://")) {
    size_t pos = arg1.find("d=");
    if (pos == std::string::npos) return 1;
    std::string payload = arg1.substr(pos + 2);
    size_t amp = payload.find('&');
    if (amp != std::string::npos) payload = payload.substr(0, amp);
    Request r;
    if (!parseRequest(b64decode(payload), r)) {
      MessageBoxW(nullptr, L"Could not read the Actionify request.", L"Actionify Runner",
                  MB_OK | MB_ICONWARNING | MB_TOPMOST);
      return 1;
    }
    handleRequest(r);
    return 0;
  }
  // No args: friendly about + register offer.
  int res = MessageBoxW(nullptr,
    L"Actionify Runner 0.5.0 — Shternware by Merkosoft\n\n"
    L"This helper lets the Actionify extension/userscript run scripts and open "
    L"programs — always after a confirmation dialog showing the exact script.\n\n"
    L"Register it now (extension native messaging + actionify-run:// protocol)?",
    L"Actionify Runner", MB_YESNO | MB_ICONINFORMATION | MB_TOPMOST);
  if (res == IDYES) return doRegister(false);
  return 0;
}
