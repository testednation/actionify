// ==UserScript==
// @name         Actionify
// @namespace    shternware.actionify
// @version      0.5.0
// @description  Linkifies magnets, infohashes, obfuscated URLs (hxxps, dot com), Windows paths, hashes, CVEs, addresses/intersections/Plus Codes (Google Maps), phones, emails, and Windows/Mac program & settings names (Control Panel, Task Manager, System Settings...), Selection mode (highlight text for actions), Copy / Download / Run buttons on script code blocks, and an optional native runner (extension native messaging or actionify-run:// protocol) that confirms before executing. Never auto-runs anything.
// @match        *://*/*
// @grant        none
// @icon         data:image/png;base64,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
// @homepageURL  https://gitlab.com/ibay770/actionify
// @supportURL   https://gitlab.com/ibay770/actionify/-/issues
// @updateURL    https://gitlab.com/ibay770/actionify/-/raw/main/actionify.user.js
// @downloadURL  https://gitlab.com/ibay770/actionify/-/raw/main/actionify.user.js
// @license      MIT
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  /* ---------- pure detectors (also unit-testable in Node) ---------- */


  /* ---------- Windows / Mac programs & settings pages ---------- */
  // win/mac = URI scheme a browser can actually open (ms-settings:, x-apple...).
  // winCmd/macCmd = command to copy when no URI exists (devmgmt.msc, regedit,
  // open -a "Activity Monitor"); the native-helper tier will launch these directly.
  function P(name, aliases, win, winCmd, mac, macCmd) {
    return { name: name, aliases: aliases || [], win: win || null, winCmd: winCmd || null, mac: mac || null, macCmd: macCmd || null };
  }
  var PROGRAMS = [
    // Windows staples
    P('Control Panel', [], null, 'control'),
    P('Windows Settings', ['Settings app'], 'ms-settings:', 'start ms-settings:'),
    P('Task Manager', [], null, 'taskmgr'),
    P('Registry Editor', ['Regedit'], null, 'regedit'),
    P('Device Manager', [], null, 'devmgmt.msc'),
    P('Disk Management', [], null, 'diskmgmt.msc'),
    P('File Explorer', ['Windows Explorer'], null, 'explorer'),
    P('Command Prompt', [], null, 'cmd'),
    P('Windows Terminal', [], null, 'wt'),
    P('Windows PowerShell', [], null, 'powershell'),
    P('Event Viewer', [], null, 'eventvwr.msc'),
    P('Computer Management', [], null, 'compmgmt.msc'),
    P('Task Scheduler', [], null, 'taskschd.msc'),
    P('System Configuration', ['Msconfig'], null, 'msconfig'),
    P('System Information', ['Msinfo32'], null, 'msinfo32'),
    P('DirectX Diagnostic Tool', ['Dxdiag'], null, 'dxdiag'),
    P('Programs and Features', ['Apps & features', 'Installed apps'], 'ms-settings:appsfeatures', 'appwiz.cpl'),
    P('Windows Update', [], 'ms-settings:windowsupdate', 'start ms-settings:windowsupdate'),
    P('Windows Security', ['Windows Defender'], 'ms-settings:windowsdefender', 'start windowsdefender:'),
    P('Microsoft Store', ['Windows Store'], 'ms-windows-store://home', 'start ms-windows-store://home'),
    P('Network Connections', [], null, 'ncpa.cpl'),
    P('Environment Variables', [], null, 'rundll32 sysdm.cpl,EditEnvironmentVariables'),
    P('System Properties', [], null, 'sysdm.cpl'),
    P('User Accounts', [], null, 'netplwiz'),
    P('Credential Manager', [], null, 'control /name Microsoft.CredentialManager'),
    P('Power Options', [], null, 'powercfg.cpl'),
    P('Windows Tools', ['Administrative Tools'], null, 'control admintools'),
    P('Group Policy Editor', ['Group Policy'], null, 'gpedit.msc'),
    P('Local Security Policy', [], null, 'secpol.msc'),
    P('Snipping Tool', [], 'ms-screenclip:', 'snippingtool'),
    P('Character Map', [], null, 'charmap'),
    P('On-Screen Keyboard', [], null, 'osk'),
    P('Magnifier', [], null, 'magnify'),
    P('Default Apps', ['Default apps'], 'ms-settings:defaultapps'),
    P('Startup Apps', ['Startup apps'], 'ms-settings:startupapps'),
    P('Remote Desktop', ['Remote Desktop settings'], 'ms-settings:remotedesktop'),
    P('BitLocker', [], null, 'control /name Microsoft.BitLockerDriveEncryption'),
    P('Xbox Game Bar', ['Game Bar'], 'ms-settings:gaming-gamebar'),
    // Settings pages (both platforms; click opens the right one for your OS)
    P('Bluetooth settings', ['Bluetooth & devices'], 'ms-settings:bluetooth', null, 'x-apple.systempreferences:com.apple.preferences.Bluetooth'),
    P('Wi-Fi settings', ['WiFi settings'], 'ms-settings:network-wifi', null, 'x-apple.systempreferences:com.apple.preference.network'),
    P('Network settings', ['Network & internet'], 'ms-settings:network', null, 'x-apple.systempreferences:com.apple.preference.network'),
    P('Display settings', ['Displays'], 'ms-settings:display', null, 'x-apple.systempreferences:com.apple.preference.displays'),
    P('Sound settings', ['Sound'], 'ms-settings:sound', 'mmsys.cpl', 'x-apple.systempreferences:com.apple.preference.sound'),
    P('Notification settings', ['Notifications'], 'ms-settings:notifications', null, 'x-apple.systempreferences:com.apple.preference.notifications'),
    P('Privacy settings', ['Privacy & security', 'Privacy & Security'], 'ms-settings:privacy', null, 'x-apple.systempreferences:com.apple.preference.security'),
    P('Date & Time', ['Date and Time'], 'ms-settings:dateandtime', 'timedate.cpl', 'x-apple.systempreferences:com.apple.preference.datetime'),
    P('Software Update', [], 'ms-settings:windowsupdate', null, 'x-apple.systempreferences:com.apple.preference.softwareupdate'),
    P('Printers & Scanners', ['Printers and Scanners', 'Printers'], 'ms-settings:printers', null, 'x-apple.systempreferences:com.apple.preference.printfax'),
    P('Accessibility settings', ['Accessibility', 'Ease of Access'], 'ms-settings:easeofaccess', null, 'x-apple.systempreferences:com.apple.preference.universalaccess'),
    P('Keyboard settings', ['Keyboard'], 'ms-settings:typing', 'control keyboard', 'x-apple.systempreferences:com.apple.preference.keyboard'),
    P('Mouse settings', ['Mouse'], 'ms-settings:mousetouchpad', 'main.cpl', 'x-apple.systempreferences:com.apple.preference.mouse'),
    P('Storage settings', ['Storage'], 'ms-settings:storagesense', null, 'x-apple.systempreferences:com.apple.settings.Storage'),
    P('Firewall', ['Windows Firewall'], null, 'wf.msc', 'x-apple.systempreferences:com.apple.preference.security?Firewall'),
    // Mac staples
    P('System Settings', ['System Preferences', 'macOS Settings'], null, null, 'x-apple.systempreferences:'),
    P('Activity Monitor', [], null, null, null, 'open -a "Activity Monitor"'),
    P('Disk Utility', [], null, null, null, 'open -a "Disk Utility"'),
    P('Keychain Access', [], null, null, null, 'open -a "Keychain Access"'),
    P('Time Machine', [], null, null, 'x-apple.systempreferences:com.apple.prefs.backup'),
    P('Users & Groups', [], null, null, 'x-apple.systempreferences:com.apple.preferences.users'),
    P('Trackpad settings', ['Trackpad'], null, null, 'x-apple.systempreferences:com.apple.preference.trackpad'),
    P('App Store', ['Mac App Store'], null, null, 'macappstore://'),
    P('FaceTime', [], null, null, 'facetime://'),
    P('Shortcuts app', [], null, null, 'shortcuts://'),
    // Cross-platform apps with URI schemes
    P('Visual Studio Code', ['VS Code'], 'vscode://', 'code', 'vscode://', 'code'),
    P('Microsoft Teams', [], 'msteams://', null, 'msteams://'),
    P('1Password', [], 'onepassword://', null, 'onepassword://')
  ];
  // Single-word / generic names only linkify with a verb: "open Notepad", "launch Finder"
  var VERB_PROGRAMS = [
    P('Notepad', [], null, 'notepad'), P('Calculator', [], 'calculator:', 'calc', null, 'open -a Calculator'),
    P('Paint', [], null, 'mspaint'), P('WordPad', [], null, 'write'),
    P('PowerShell', [], null, 'powershell', null, 'pwsh'),
    P('Finder', [], null, null, null, 'open -a Finder'),
    P('Terminal', [], null, 'wt', null, 'open -a Terminal'),
    P('Safari', [], null, null, null, 'open -a Safari'),
    P('Preview', [], null, null, null, 'open -a Preview'),
    P('Console', [], null, null, null, 'open -a Console'),
    P('Spotify', [], 'spotify:', null, 'spotify:'), P('Steam', [], 'steam://open/main', null, 'steam://open/main'),
    P('Discord', [], 'discord://', null, 'discord://'), P('Slack', [], 'slack://open', null, 'slack://open'),
    P('Zoom', [], 'zoommtg://', null, 'zoommtg://'), P('Telegram', [], 'tg://', null, 'tg://'),
    P('WhatsApp', [], 'whatsapp://', null, 'whatsapp://'), P('Notion', [], 'notion://', null, 'notion://'),
    P('Obsidian', [], 'obsidian://', null, 'obsidian://')
  ];
  var ALL_PROGRAMS = PROGRAMS.concat(VERB_PROGRAMS);
  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  var SINGLE_OK = { BitLocker: 1, Regedit: 1, Msconfig: 1, Dxdiag: 1, Msinfo32: 1, FaceTime: 1, '1Password': 1 };
  function programNames(list, allowSingle) {
    var names = [];
    list.forEach(function (e) {
      [e.name].concat(e.aliases || []).forEach(function (n) {
        // Generic single words (Mouse, Keyboard, Sound, Printers...) stay
        // lookup-only for settings chains; they must not linkify in prose.
        if (allowSingle || /[\s&-]/.test(n) || SINGLE_OK[n]) names.push(n);
      });
    });
    return names.sort(function (a, b) { return b.length - a.length; }).map(escapeRe);
  }
  function programFor(value) {
    var v = value.trim().replace(/^(?:open|launch|start|run|go to|navigate to|click|use)\s+(?:the\s+)?/i, '').toLowerCase();
    // Settings path chain: deepest segment that we know wins
    if (v.indexOf('>') >= 0) {
      var segs = v.split('>').map(function (x) { return x.trim(); });
      for (var i = segs.length - 1; i >= 0; i--) {
        var hit = programFor(segs[i]);
        if (hit) return hit;
        for (var j = 0; j < ALL_PROGRAMS.length; j++) {
          var names = [ALL_PROGRAMS[j].name].concat(ALL_PROGRAMS[j].aliases || []);
          for (var k = 0; k < names.length; k++) {
            if (segs[i].indexOf(names[k].toLowerCase()) >= 0) return ALL_PROGRAMS[j];
          }
        }
      }
      return programFor(segs[0] === 'settings' ? 'Windows Settings' : segs[0]);
    }
    if (v === 'settings') v = 'windows settings';
    for (var j = 0; j < ALL_PROGRAMS.length; j++) {
      var e = ALL_PROGRAMS[j];
      if (e.name.toLowerCase() === v) return e;
      for (var k = 0; k < (e.aliases || []).length; k++) if (e.aliases[k].toLowerCase() === v) return e;
    }
    return null;
  }

  var PATTERNS = [
    { type: 'magnet',  re: /magnet:\?xt=urn:btih:[A-Za-z0-9]+(?:&[^\s"'<>]+)*/ },
    // Obfuscated email first, so it claims the whole thing: name [at] example [dot] com
    { type: 'email', re: /\b(?!(?:mirror|go|visit|look|check|meet|available|found|hosted|located|download|get|see|more|now|here|back|home|work|school|online)\s+at\s+)[A-Za-z0-9._%+-]+\s*(?:\[at\]|\(at\)|\{at\}|\s+at\s+)\s*[A-Za-z0-9-]+(?:\s*(?:\[\.\]|\(\.\)|\[dot\]|\(dot\)|\s+dot\s+|\s+\.\s+)\s*[A-Za-z0-9-]+)+/i },
    { type: 'email', re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/ },
    { type: 'url',     re: /https?:\/\/[^\s"'<>]+/ },
    // Obfuscated / defanged URLs, as posted where links are banned:
    // hxxps://example[.]com/x · h**p://example.com · https : // example . com
    // www dot example dot com · example dot com · example[dot]com · example (dot) com
    // example . com/path · example dot com slash download · 192[.]168[.]1[.]1
    { type: 'obfuscated', re: /(?:hxxps?|h\*\*ps?|https?)\s*:\s*\/\/\s*[A-Za-z0-9-]+(?:\s*(?:\[\.\]|\(\.\)|\[dot\]|\(dot\)|\s+dot\s+|\s+\.\s+|\.)\s*[A-Za-z0-9-]+)+(?:\s*\/\s*[^\s"'<>]*)?/i },
    { type: 'obfuscated', re: /\bwww(?:\s*(?:\[\.\]|\(\.\)|\[dot\]|\(dot\)|\s+dot\s+|\s+\.\s+)\s*[A-Za-z0-9-]+)+\s*(?:\[\.\]|\(\.\)|\[dot\]|\(dot\)|\s+dot\s+|\s+\.\s+)\s*(?:com|net|org|io|co|ca|gov|edu|info|me|tv|gg|dev|app|xyz|online|site|tech|ai|us|uk|to|cc|biz|live|link|top|space|host|page|blog|news|shop|chat|cloud|design|studio|media|email|digital|world|today|life|zone|center|support|software|tools|free|best|global|systems|solutions|services|company|group|network|social|games|video|audio|art|store|download|stream|click|vip|fun|website|pro|club|name)\b(?:\s*(?:\/|\s+slash\s+)\s*[^\s"'<>]*)?/i },
    { type: 'obfuscated', re: /\b(?!the\b|a\b|an\b|site\b|website\b|dot\b|com\b|this\b|that\b|my\b|your\b|our\b|go\b|visit\b|check\b)[A-Za-z0-9][A-Za-z0-9-]{1,}(?:\s*(?:\[\.\]|\(\.\)|\{\.\}|\[dot\]|\(dot\)|\{dot\}|\s+dot\s+|\s+\.\s+)\s*[A-Za-z0-9-]+)*\s*(?:\[\.\]|\(\.\)|\{\.\}|\[dot\]|\(dot\)|\{dot\}|\s+dot\s+|\s+\.\s+)\s*(?:com|net|org|io|co|ca|gov|edu|info|me|tv|gg|dev|app|xyz|online|site|tech|ai|us|uk|to|cc|biz|live|link|top|space|host|page|blog|news|shop|chat|cloud|design|studio|media|email|digital|world|today|life|zone|center|support|software|tools|free|best|global|systems|solutions|services|company|group|network|social|games|video|audio|art|store|download|stream|click|vip|fun|website|pro|club|name)\b(?:\s*(?:\/|\s+slash\s+)\s*[^\s"'<>]*)?/i },
    { type: 'obfuscated', re: /\b\d{1,3}(?:\[\.\]|\(\.\))\d{1,3}(?:\[\.\]|\(\.\))\d{1,3}(?:\[\.\]|\(\.\))\d{1,3}\b(?:\/[^\s"'<>]*)?/ },
    // App / settings URI schemes pasted as text
    { type: 'applink', re: /(?:ms-settings|windowsdefender|ms-windows-store|ms-screenclip|calculator|spotify|steam|vscode|obsidian|notion|slack|discord|tg|whatsapp|zoommtg|msteams|onepassword|x-apple\.systempreferences|macappstore|facetime|shortcuts):[^\s"'<>]*/i },
    // Settings path chains: Settings > Bluetooth & devices > Printers & scanners
    { type: 'program', re: /\b(?:Windows Settings|System Settings|System Preferences|Control Panel|Settings)(?:\s*>\s*[A-Z][A-Za-z-]*(?:\s+(?:[A-Z][A-Za-z-]*|&\s*[A-Za-z][A-Za-z-]*|and\s+[A-Z][A-Za-z-]*|apps|devices|scanners|security|features|internet|sharing|accounts|users|groups|options|tools)){0,3}){1,4}/ },
    // Windows command names: devmgmt.msc, appwiz.cpl, regedit.exe ...
    { type: 'wincmd', re: /\b(?:devmgmt\.msc|diskmgmt\.msc|services\.msc|eventvwr(?:\.msc)?|compmgmt\.msc|taskschd\.msc|gpedit\.msc|secpol\.msc|lusrmgr\.msc|certmgr\.msc|wf\.msc|appwiz\.cpl|ncpa\.cpl|sysdm\.cpl|mmsys\.cpl|powercfg\.cpl|timedate\.cpl|intl\.cpl|main\.cpl|firewall\.cpl|regedit(?:\.exe)?|taskmgr(?:\.exe)?|msconfig(?:\.exe)?|msinfo32(?:\.exe)?|dxdiag(?:\.exe)?|control\.exe|explorer\.exe|cmd\.exe|powershell\.exe|pwsh(?:\.exe)?|notepad\.exe|mspaint(?:\.exe)?|charmap(?:\.exe)?|osk\.exe|magnify\.exe|netplwiz)\b/i },
    // Program / settings names (distinctive multi-word, anywhere in instructions)
    { type: 'program', re: new RegExp('\\b(?:' + programNames(PROGRAMS).join('|') + ')\\b', 'i') },
    // Generic single-word programs only with a verb: "open Notepad", "launch Finder"
    { type: 'program', re: new RegExp('\\b(?:open|launch|start|run|go to|navigate to|click|use)\\s+(?:the\\s+)?(?:' + programNames(VERB_PROGRAMS, true).join('|') + ')\\b', 'i') },
    { type: 'cve',     re: /CVE-\d{4}-\d{4,7}/i },
    { type: 'sha256',  re: /\b[0-9a-fA-F]{64}\b/ },
    { type: 'infohash', re: /\b[0-9a-fA-F]{40}\b/ },
    { type: 'winpath', re: /[A-Za-z]:\\(?:[^\s"'<>|*?]+\\)*[^\s"'<>|*?]*/ },
    // Street address: house number + street name + suffix, optional quadrant,
    // then optional ", City, Province/State Postal/ZIP". Case-sensitive on
    // purpose — lowercase "123 main street" is skipped to avoid false positives.
    { type: 'address', re: /\b(?:(?:Suite|Ste|Unit|Apt)\s+[\w-]+,\s*)?\d{1,6}(?:\s*[-/]\s*\d{1,4})?\s+(?:(?:[A-Z][A-Za-z.'-]*|\d{1,3}(?:st|nd|rd|th)?)\s+){1,4}?(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Dr|Lane|Ln|Court|Ct|Place|Pl|Way|Trail|Trl|Crescent|Cres|Circle|Cir|Parkway|Pkwy|Highway|Hwy|Square|Sq|Terrace|Ter)\b\.?(?:\s+(?:NW|NE|SW|SE|N|S|E|W)\b)?(?:\s*,\s*[A-Z][A-Za-z.'-]*(?:\s+[A-Z][A-Za-z.'-]*)*\s*,\s*(?:AB|BC|MB|NB|NL|NS|NT|NU|ON|PE|QC|SK|YT|AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY|Alberta|British Columbia|Manitoba|New Brunswick|Nova Scotia|Ontario|Quebec|Québec|Saskatchewan)(?:\s+(?:[A-Z]\d[A-Z]\s?\d[A-Z]\d|\d{5}(?:-\d{4})?))?)?/ },
    { type: 'address', re: /\bP\.?O\.?\s*Box\s+\d+(?:\s*,\s*[A-Z][A-Za-z.'-]*(?:\s+[A-Z][A-Za-z.'-]*)*\s*,\s*[A-Z]{2}(?:\s+(?:[A-Z]\d[A-Z]\s?\d[A-Z]\d|\d{5}(?:-\d{4})?))?)?/ },
    // Intersection: 100 Ave & 175 St, Edmonton / Main St and 5th Ave
    { type: 'address', re: /\b(?:\d{1,3}(?:st|nd|rd|th)?|[A-Z][A-Za-z.'-]*(?:\s+[A-Z][A-Za-z.'-]*)*)\s+(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Dr|Lane|Ln|Court|Ct|Place|Pl|Way|Trail|Crescent|Cres|Parkway|Pkwy|Highway|Hwy)(?:\s+(?:NW|NE|SW|SE))?\s*(?:&|\/|\band\b|\bat\b)\s*(?:\d{1,3}(?:st|nd|rd|th)?|[A-Z][A-Za-z.'-]*(?:\s+[A-Z][A-Za-z.'-]*)*)\s+(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Dr|Lane|Ln|Court|Ct|Place|Pl|Way|Trail|Crescent|Cres|Parkway|Pkwy|Highway|Hwy)(?:\s+(?:NW|NE|SW|SE))?(?:\s*,\s*[A-Z][A-Za-z.'-]*(?:\s+[A-Z][A-Za-z.'-]*)*(?:\s*,\s*[A-Z]{2})?)?/ },
    // Plus Code (full): 849VCWC8+R9 · short code needs a locality: CWC8+R9 Mountain View
    { type: 'address', re: /\b[23456789CFGHJMPQRVWX]{8}\+[23456789CFGHJMPQRVWX]{2,3}\b/ },
    { type: 'address', re: /\b[23456789CFGHJMPQRVWX]{4}\+[23456789CFGHJMPQRVWX]{2,3}\s+[A-Z][A-Za-z.'-]*(?:\s+[A-Z][A-Za-z.'-]*)*/ },
    // Phone (North American): +1 (780) 555-1234 · 780-555-1234 · 780.555.1234 x89
    { type: 'phone', re: /(?:\+?1[\s.-]?)?\(?[2-9]\d{2}\)?[\s.-][2-9]\d{2}[\s.-]\d{4}(?:\s*(?:x|ext\.?|extension)\s*\d{1,6})?/ },
    // Coordinates: 53.5461, -113.4938
    { type: 'coords', re: /-?\b(?:[0-8]?\d|90)\.\d{4,}\s*,\s*-?(?:1[0-7]\d|\d{1,2})\.\d{4,}\b/ }
  ];

  var CATEGORY = { magnet: 'magnets', infohash: 'magnets', url: 'urls', obfuscated: 'urls',
    applink: 'programs', program: 'programs', wincmd: 'programs', address: 'addresses',
    coords: 'addresses', phone: 'phonesEmails', email: 'phonesEmails', cve: 'hashes',
    sha256: 'hashes', winpath: 'paths' };
  var DEFAULT_CONFIG = { magnets: true, urls: true, addresses: true, phonesEmails: true,
    programs: true, hashes: true, paths: true, scripts: true, selection: true };
  var CONFIG = Object.assign({}, DEFAULT_CONFIG,
    (typeof globalThis !== 'undefined' && globalThis.ActionifyConfig) || {});

  function findActions(text, config) {
    var cfg = config || CONFIG;
    var hits = [];
    var claimed = [];
    PATTERNS.forEach(function (p) {
      if (cfg && CATEGORY[p.type] && cfg[CATEGORY[p.type]] === false) return;
      var re = new RegExp(p.re.source, 'g' + (p.re.flags.indexOf('i') >= 0 ? 'i' : ''));
      var m;
      while ((m = re.exec(text)) !== null) {
        var start = m.index, end = start + m[0].length;
        var overlaps = claimed.some(function (c) { return start < c[1] && end > c[0]; });
        if (!overlaps) { hits.push({ type: p.type, value: m[0], start: start, end: end }); claimed.push([start, end]); }
        if (m[0].length === 0) re.lastIndex++;
      }
    });
    return hits.sort(function (a, b) { return a.start - b.start; });
  }

  function repairObfuscated(s) {
    var out = s.trim()
      .replace(/^hxxp/i, 'http')                 // hxxps -> https, hxxp -> http
      .replace(/^h\*\*p/i, 'http')              // h**ps -> https
      .replace(/\s*:\s*\/\/\s*/g, '://')    // https : // example
      .replace(/\s*(?:\[at\]|\(at\)|\{at\})\s*/gi, '@')
      .replace(/\s+at\s+/gi, '@')               // name at example (email form)
      .replace(/\s*(?:\[\.\]|\(\.\)|\{\.\}|\[dot\]|\(dot\)|\{dot\})\s*/gi, '.')
      .replace(/\s+dot\s+/gi, '.')              // example dot com
      .replace(/\s+\.\s+/g, '.')               // example . com
      .replace(/\s+slash\s+/gi, '/')            // example dot com slash download
      .replace(/\s*\/\s*/g, '/')
      .replace(/\s+/g, '');
    return out;
  }

  function repairedUrl(s) {
    var r = repairObfuscated(s);
    return /^https?:\/\//i.test(r) ? r : 'https://' + r;
  }

  function phoneDigits(s) {
    var d = s.replace(/\s+(?:x|ext\.?|extension)\s*\d+.*$/i, '').replace(/\D/g, '');
    if (d.length === 10) d = '1' + d;
    return d;
  }

  function magnetForInfohash(hash) {
    return 'magnet:?xt=urn:btih:' + hash.toLowerCase();
  }

  function mapsUrlForAddress(address) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);
  }

  function directionsUrlForAddress(address) {
    return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(address);
  }

  function detectScriptLang(code, className) {
    var c = (className || '').toLowerCase();
    if (/powershell|pwsh|ps1/.test(c)) return 'powershell';
    if (/bash|shell|sh|zsh/.test(c)) return 'bash';
    if (/batch|cmd|bat/.test(c)) return 'cmd';
    if (/\b(Get|Set|New|Remove|Invoke|Start|Stop)-[A-Z]|\$\w+\s*=|Write-Host|\b(irm|iwr)\b[^|\n]*\|\s*(iex|Invoke-Expression)/.test(code)) return 'powershell';
    if (/^\s*(echo|set|rem|@echo)\b/im.test(code) && /%[A-Za-z_]+%/.test(code)) return 'cmd';
    if (/^\s*(#!\/bin\/(ba)?sh|sudo |apt |chmod |export \w+=)/m.test(code)) return 'bash';
    if (/python|py\b/.test(c)) return 'python';
    if (/^\s*(#!.*python|import \w+|from \w+ import|def \w+\(|print\()/m.test(code)) return 'python';
    if (/^\s*(winget|choco|scoop)\s+(install|upgrade|uninstall)\b/im.test(code)) return 'powershell';
    if (/^\s*(reg|sc|netsh|ipconfig|taskkill|dism|sfc)\b/im.test(code)) return 'cmd';
    return null;
  }

  function scriptRisks(code) {
    var risks = [];
    if (/\b(irm|iwr|Invoke-(RestMethod|WebRequest))\b[^|\n]*\|\s*(iex|Invoke-Expression)/i.test(code)) risks.push('downloads and executes remote code (irm | iex)');
    if (/\bcurl\b[^|\n]*\|\s*(sudo\s+)?(ba)?sh\b/.test(code)) risks.push('downloads and executes remote code (curl | sh)');
    if (/-EncodedCommand\b/i.test(code)) risks.push('contains a base64 -EncodedCommand (decode before running)');
    if (/\breg\s+(add|delete)\b|HK(LM|CU|EY_)/i.test(code)) risks.push('modifies the Windows registry');
    if (/Remove-Item[^-\n]*-Recurse|rm\s+-rf\s+\//.test(code)) risks.push('recursive delete');
    return risks;
  }


  function commandLang(text, platform) {
    var t = text.trim();
    if (/^(sudo|apt|apt-get|brew|chmod|chown|systemctl|journalctl|pacman|dnf|yum)\b/.test(t)) return 'bash';
    if (/^(npm|npx|yarn|pnpm|pip|pip3|git|docker|kubectl|curl|wget|node|deno|bun|cargo|go)\b/.test(t)) {
      return platform === 'mac' || platform === 'linux' ? 'bash' : 'cmd';
    }
    if (/^(python|python3|py)\b/.test(t)) return 'python';
    return null;
  }

  // Pure: what actions should the floating bar offer for this selection?
  function selectionActions(text, platform) {
    var t = (text || '').trim();
    if (t.length < 2) return [];
    var actions = [];
    var lang = detectScriptLang(t, '') || commandLang(t, platform);
    var scriptLike = !!lang && (t.indexOf('\n') >= 0 || !!commandLang(t, platform) ||
      /^(Get|Set|New|Remove|Invoke|Start|Stop)-[A-Z]|^#!|^(winget|choco|scoop|reg|sc|netsh|dism|sfc|irm|iwr)\b|\|\s*(iex|sh|bash)\b/.test(t));
    if (scriptLike) {
      var risks = scriptRisks(t);
      actions.push({ id: 'run-script', label: '▶ Run ' + lang, lang: lang, code: t, risks: risks });
      actions.push({ id: 'run-script-admin', label: 'Run as Admin', lang: lang, code: t, risks: risks, admin: true });
      actions.push({ id: 'download-script', label: 'Download .' + ({ powershell: 'ps1', bash: 'sh', cmd: 'bat', python: 'py' }[lang] || 'txt'), lang: lang, code: t });
    }
    var seen = {};
    findActions(t).forEach(function (hit) {
      var key = hit.type + ':' + hit.value;
      if (seen[key] || actions.length >= 10) return;
      seen[key] = 1;
      if (hit.type === 'magnet' || hit.type === 'infohash') {
        var magnet = hit.type === 'magnet' ? hit.value : magnetForInfohash(hit.value);
        actions.push({ id: 'open-magnet', label: 'Open magnet', value: magnet });
        actions.push({ id: 'copy', label: 'Copy magnet', value: magnet });
      } else if (hit.type === 'address' || hit.type === 'coords') {
        actions.push({ id: 'maps', label: 'Google Maps', value: hit.value });
        actions.push({ id: 'directions', label: 'Directions', value: hit.value });
      } else if (hit.type === 'phone') {
        actions.push({ id: 'call', label: 'Call', value: hit.value });
        actions.push({ id: 'whatsapp', label: 'WhatsApp', value: hit.value });
      } else if (hit.type === 'email') {
        actions.push({ id: 'email', label: 'Email', value: repairObfuscated(hit.value) });
      } else if (hit.type === 'obfuscated' || hit.type === 'url') {
        actions.push({ id: 'open-url', label: 'Open link', value: hit.type === 'url' ? hit.value : repairedUrl(hit.value) });
      } else if (hit.type === 'applink') {
        actions.push({ id: 'open-url', label: 'Open app link', value: hit.value });
      } else if (hit.type === 'program') {
        var entry = programFor(hit.value);
        if (entry) actions.push({ id: 'open-program', label: 'Open ' + entry.name, value: hit.value, program: entry.name });
      } else if (hit.type === 'wincmd') {
        actions.push({ id: 'run-command', label: '▶ Run ' + hit.value, value: hit.value });
        actions.push({ id: 'copy', label: 'Copy command', value: hit.value });
      } else if (hit.type === 'sha256') {
        actions.push({ id: 'open-url', label: 'VirusTotal', value: 'https://www.virustotal.com/gui/file/' + hit.value.toLowerCase() });
      } else if (hit.type === 'cve') {
        actions.push({ id: 'open-url', label: 'NVD', value: 'https://nvd.nist.gov/vuln/detail/' + hit.value.toUpperCase() });
      }
    });
    actions.push({ id: 'copy', label: 'Copy selection', value: t });
    return actions;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { findActions, selectionActions, commandLang, DEFAULT_CONFIG, programFor, PROGRAMS, ALL_PROGRAMS, repairObfuscated, repairedUrl, phoneDigits, magnetForInfohash, mapsUrlForAddress, directionsUrlForAddress, detectScriptLang, scriptRisks };
  }
  if (typeof document === 'undefined') return;

  /* ---------- browser UI ---------- */

  var style = document.createElement('style');
  style.textContent =
    '.actionify-link{color:#0b6bcb;text-decoration:underline dotted}' +
    '.actionify-btn{font:11px system-ui;margin:0 2px;padding:0 5px;border:1px solid #999;border-radius:8px;background:#f4f4f4;cursor:pointer;vertical-align:baseline}' +
    '.actionify-btn:hover{background:#e2ecfa}' +
    '.actionify-bar{display:flex;gap:4px;align-items:center;font:12px system-ui;background:#1e1e2e;color:#eee;padding:4px 8px;border-radius:6px 6px 0 0}' +
    '.actionify-bar button{cursor:pointer;border:1px solid #555;border-radius:6px;background:#2c2c40;color:#eee;padding:1px 8px}' +
    '.actionify-warn{color:#ffb454;font-weight:600}' +
    '.actionify-selbar{position:fixed;z-index:2147483647;display:flex;flex-wrap:wrap;gap:4px;max-width:min(92vw,560px);font:12px system-ui;background:#1e1e2e;color:#eee;padding:6px;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.35)}' +
    '.actionify-selbar button{cursor:pointer;border:1px solid #555;border-radius:7px;background:#2c2c40;color:#eee;padding:3px 9px;font:12px system-ui}' +
    '.actionify-selbar button:hover{background:#3d3d5c}' +
    '.actionify-toast{position:fixed;z-index:2147483647;left:50%;bottom:24px;transform:translateX(-50%);font:13px system-ui;background:#1e1e2e;color:#eee;padding:9px 14px;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.35);max-width:92vw}';
  document.head.appendChild(style);

  function copyText(t, btn) {
    var done = function () { if (btn) { var o = btn.textContent; btn.textContent = '✓'; setTimeout(function () { btn.textContent = o; }, 1200); } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, done);
    else done();
  }


  function toast(msg) {
    var old = document.querySelector('.actionify-toast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.className = 'actionify-toast'; el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 6000);
  }

  function encodePayload(obj) {
    return btoa(unescape(encodeURIComponent(JSON.stringify(obj))))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  // Route a run request to the native helper. Extension: native messaging via
  // the background worker. Userscript: actionify-run:// protocol handler.
  // The helper ALWAYS shows its own confirmation before executing.
  // onFallback(reason) is called when the helper is unreachable (extension)
  // or immediately after a protocol attempt (userscript cannot detect success).
  function nativeRun(payload, onFallback) {
    payload.source = location.href;
    payload.title = document.title;
    payload.version = '0.5.0';
    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage && chrome.runtime.id) {
      try {
        chrome.runtime.sendMessage({ type: 'actionify-run', payload: payload }, function (resp) {
          if (chrome.runtime.lastError || !resp || !resp.ok) {
            onFallback((resp && resp.error) || (chrome.runtime.lastError && chrome.runtime.lastError.message) || 'native helper not reachable');
          } else if (resp.cancelled) {
            toast('Actionify: cancelled in the runner — nothing ran.');
          } else {
            toast('Actionify: sent to the native runner.');
          }
        });
        return;
      } catch (e) { /* fall through to protocol */ }
    }
    var a = document.createElement('a');
    a.href = 'actionify-run://run?d=' + encodePayload(payload);
    document.body.appendChild(a);
    a.click();
    a.remove();
    onFallback('protocol-attempted');
  }

  function runScriptUI(code, lang, admin) {
    nativeRun({ kind: 'script', lang: lang, code: code, admin: !!admin }, function (reason) {
      if (reason === 'protocol-attempted') {
        toast('Actionify: if the runner dialog did not open, install Actionify Runner — or use ⬇ to download the script.');
      } else {
        toast('Actionify Runner not reachable (' + reason + '). Downloading the script instead — install the runner for one-click run.');
        downloadScript(code, lang);
      }
    });
  }

  function runCommandUI(command, admin) {
    nativeRun({ kind: 'command', command: command, admin: !!admin }, function (reason) {
      if (reason === 'protocol-attempted') {
        toast('Actionify: if the runner dialog did not open, install Actionify Runner — command copied instead.');
        copyText(command, null);
      } else {
        toast('Actionify Runner not reachable (' + reason + '). Command copied: ' + command);
        copyText(command, null);
      }
    });
  }

  function makeBtn(label, title, onClick) {
    var b = document.createElement('button');
    b.className = 'actionify-btn'; b.textContent = label; b.title = title;
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); onClick(b); });
    return b;
  }

  function renderHit(hit) {
    var frag = document.createDocumentFragment();
    var a = document.createElement('a');
    a.className = 'actionify-link'; a.textContent = hit.value; a.target = '_blank'; a.rel = 'noopener noreferrer';
    if (hit.type === 'magnet') {
      a.href = hit.value;
      frag.appendChild(a);
      frag.appendChild(makeBtn('Copy', 'Copy magnet link', function (b) { copyText(hit.value, b); }));
    } else if (hit.type === 'infohash') {
      var magnet = magnetForInfohash(hit.value);
      a.href = magnet; a.title = 'Open as magnet link';
      frag.appendChild(a);
      frag.appendChild(makeBtn('Magnet', 'Copy magnet link built from this infohash', function (b) { copyText(magnet, b); }));
    } else if (hit.type === 'url') {
      a.href = hit.value; frag.appendChild(a);
    } else if (hit.type === 'obfuscated') {
      a.href = repairedUrl(hit.value); a.title = 'Repaired: ' + a.href;
      frag.appendChild(a);
      frag.appendChild(makeBtn('Copy', 'Copy repaired URL', function (b) { copyText(a.href, b); }));
    } else if (hit.type === 'email') {
      var addr = repairObfuscated(hit.value);
      a.href = 'mailto:' + addr; a.title = addr;
      frag.appendChild(a);
      frag.appendChild(makeBtn('Email', 'Email ' + addr, function () { window.location.href = 'mailto:' + addr; }));
      frag.appendChild(makeBtn('Copy', 'Copy email address', function (b) { copyText(addr, b); }));
    } else if (hit.type === 'phone') {
      var digits = phoneDigits(hit.value);
      a.href = 'tel:+' + digits; a.title = 'Call +' + digits;
      frag.appendChild(a);
      frag.appendChild(makeBtn('Call', 'Call', function () { window.location.href = 'tel:+' + digits; }));
      frag.appendChild(makeBtn('WhatsApp', 'WhatsApp', function () { window.open('https://wa.me/' + digits, '_blank', 'noopener'); }));
      frag.appendChild(makeBtn('Copy', 'Copy number', function (b) { copyText(hit.value, b); }));
    } else if (hit.type === 'cve') {
      a.href = 'https://nvd.nist.gov/vuln/detail/' + hit.value.toUpperCase();
      frag.appendChild(a);
    } else if (hit.type === 'sha256') {
      a.href = 'https://www.virustotal.com/gui/file/' + hit.value.toLowerCase();
      frag.appendChild(a);
      frag.appendChild(makeBtn('Copy', 'Copy hash', function (b) { copyText(hit.value, b); }));
    } else if (hit.type === 'winpath') {
      a.removeAttribute('href'); a.title = 'Windows path';
      frag.appendChild(a);
      frag.appendChild(makeBtn('Copy', 'Copy path', function (b) { copyText(hit.value, b); }));
    } else if (hit.type === 'applink') {
      a.href = hit.value; a.title = 'Open app link';
      frag.appendChild(a);
      frag.appendChild(makeBtn('Copy', 'Copy app link', function (b) { copyText(hit.value, b); }));
    } else if (hit.type === 'wincmd') {
      a.removeAttribute('href');
      a.title = 'Windows command — Run opens it via Actionify Runner (confirms first), 📋 copies it.';
      frag.appendChild(a);
      frag.appendChild(makeBtn('▶ Run', 'Run via Actionify Runner (confirms first): ' + hit.value, function () { runCommandUI(hit.value, false); }));
      frag.appendChild(makeBtn('Copy', 'Copy command: ' + hit.value, function (b) { copyText(hit.value, b); }));
    } else if (hit.type === 'program') {
      var entry = programFor(hit.value);
      var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '');
      var uri = entry ? (isMac ? entry.mac : entry.win) : null;
      var cmd = entry ? (isMac ? entry.macCmd : entry.winCmd) : null;
      var otherCmd = entry ? (isMac ? entry.winCmd : entry.macCmd) : null;
      var otherUri = entry ? (isMac ? entry.win : entry.mac) : null;
      if (uri) {
        a.href = uri;
        a.title = 'Open ' + entry.name + ' (' + uri + ')';
      } else {
        a.removeAttribute('href');
        a.title = entry
          ? entry.name + ' has no browser-openable link on ' + (isMac ? 'Mac' : 'Windows') +
            (cmd ? ' — copy the command and run it: ' + cmd : otherCmd ? ' — command for the other OS: ' + otherCmd : '') +
            '. Run opens it via Actionify Runner (confirms first).'
          : hit.value;
        a.addEventListener('click', function (e) { e.preventDefault(); if (cmd || otherCmd) copyText(cmd || otherCmd, null); });
      }
      frag.appendChild(a);
      if (uri) frag.appendChild(makeBtn('Open', 'Open ' + entry.name, function () { window.location.href = uri; }));
      if (cmd) {
        frag.appendChild(makeBtn('▶ Open', 'Open via Actionify Runner (confirms first): ' + cmd, function () { runCommandUI(cmd, false); }));
        frag.appendChild(makeBtn('Copy', 'Copy command: ' + cmd, function (b) { copyText(cmd, b); }));
      }
      else if (otherCmd) frag.appendChild(makeBtn(isMac ? 'Copy (Win)' : 'Copy (Mac)', 'Copy ' + (isMac ? 'Windows' : 'Mac') + ' command: ' + otherCmd, function (b) { copyText(otherCmd, b); }));
      else if (!uri && otherUri) frag.appendChild(makeBtn('Copy', 'Copy ' + (isMac ? 'Windows' : 'Mac') + ' link: ' + otherUri, function (b) { copyText(otherUri, b); }));
    } else if (hit.type === 'address' || hit.type === 'coords') {
      a.href = mapsUrlForAddress(hit.value);
      a.title = 'Open in Google Maps';
      frag.appendChild(a);
      frag.appendChild(makeBtn('Maps', 'Open in Google Maps', function () { window.open(mapsUrlForAddress(hit.value), '_blank', 'noopener'); }));
      frag.appendChild(makeBtn('Directions', 'Directions in Google Maps', function () { window.open(directionsUrlForAddress(hit.value), '_blank', 'noopener'); }));
      frag.appendChild(makeBtn('Copy', 'Copy address', function (b) { copyText(hit.value, b); }));
    }
    return frag;
  }

  var SKIP = { A: 1, CODE: 1, PRE: 1, SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1 };

  function processTextNode(node) {
    var text = node.nodeValue;
    if (!text || text.length < 8) return;
    var hits = findActions(text);
    if (!hits.length) return;
    var frag = document.createDocumentFragment();
    var pos = 0;
    hits.forEach(function (hit) {
      if (hit.start > pos) frag.appendChild(document.createTextNode(text.slice(pos, hit.start)));
      frag.appendChild(renderHit(hit));
      pos = hit.end;
    });
    if (pos < text.length) frag.appendChild(document.createTextNode(text.slice(pos)));
    node.parentNode.replaceChild(frag, node);
  }

  function scanText(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        while (p) { if (SKIP[p.tagName] || p.classList.contains('actionify-bar')) return NodeFilter.FILTER_REJECT; p = p.parentElement; }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(processTextNode);
  }

  var EXT = { powershell: 'ps1', bash: 'sh', cmd: 'bat', python: 'py' };
  var LABEL = { powershell: 'PowerShell', bash: 'Bash', cmd: 'CMD', python: 'Python' };

  function downloadScript(code, lang) {
    var blob = new Blob([code], { type: 'text/plain' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'actionify-script.' + EXT[lang];
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
  }

  function decorateCodeBlocks(root) {
    if (CONFIG.scripts === false) return;
    root.querySelectorAll('pre:not([data-actionify])').forEach(function (pre) {
      var codeEl = pre.querySelector('code') || pre;
      var code = codeEl.textContent.replace(/\n$/, '');
      var lang = detectScriptLang(code, (codeEl.className || '') + ' ' + (pre.className || ''));
      if (!lang) return;
      pre.setAttribute('data-actionify', '1');
      var risks = scriptRisks(code);
      var bar = document.createElement('div');
      bar.className = 'actionify-bar';
      var name = document.createElement('span');
      name.textContent = LABEL[lang];
      bar.appendChild(name);
      if (risks.length) {
        var warn = document.createElement('span');
        warn.className = 'actionify-warn';
        warn.textContent = '⚠ ' + risks.join('; ');
        bar.appendChild(warn);
      }
      var mk = function (label, fn) {
        var b = document.createElement('button'); b.textContent = label;
        b.addEventListener('click', function () { fn(b); });
        bar.appendChild(b);
      };
      mk('Copy', function (b) { copyText(code, b); });
      mk('Download .' + EXT[lang], function () { downloadScript(code, lang); });
      mk('▶ Run', function () { runScriptUI(code, lang, false); });
      mk('Run as Admin', function () { runScriptUI(code, lang, true); });
      pre.parentNode.insertBefore(bar, pre);
    });
  }

  /* ---------- selection mode ---------- */
  var selBar = null;
  function hideSelBar() { if (selBar) { selBar.remove(); selBar = null; } }
  function platformName() {
    var p = navigator.platform || navigator.userAgent || '';
    if (/Mac|iPhone|iPad/.test(p)) return 'mac';
    if (/Win/.test(p)) return 'win';
    return 'linux';
  }
  function doSelectionAction(act) {
    hideSelBar();
    if (act.id === 'run-script') runScriptUI(act.code, act.lang, false);
    else if (act.id === 'run-script-admin') runScriptUI(act.code, act.lang, true);
    else if (act.id === 'download-script') downloadScript(act.code, act.lang);
    else if (act.id === 'open-magnet' || act.id === 'open-url') window.open(act.value, '_blank', 'noopener');
    else if (act.id === 'maps') window.open(mapsUrlForAddress(act.value), '_blank', 'noopener');
    else if (act.id === 'directions') window.open(directionsUrlForAddress(act.value), '_blank', 'noopener');
    else if (act.id === 'call') window.location.href = 'tel:+' + phoneDigits(act.value);
    else if (act.id === 'whatsapp') window.open('https://wa.me/' + phoneDigits(act.value), '_blank', 'noopener');
    else if (act.id === 'email') window.location.href = 'mailto:' + act.value;
    else if (act.id === 'run-command') runCommandUI(act.value, false);
    else if (act.id === 'open-program') {
      var entry = programFor(act.value);
      var isMac = platformName() === 'mac';
      var uri = entry ? (isMac ? entry.mac : entry.win) : null;
      var cmd = entry ? (isMac ? entry.macCmd : entry.winCmd) : null;
      if (uri) window.location.href = uri;
      else if (cmd) runCommandUI(cmd, false);
      else { copyText(act.value, null); toast('Actionify: no open command for ' + act.value + ' on this OS — copied.'); }
    }
    else if (act.id === 'copy') { copyText(act.value, null); toast('Actionify: copied.'); }
  }
  function showSelBar() {
    if (CONFIG.selection === false) return;
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) { hideSelBar(); return; }
    var text = sel.toString();
    if (!text.trim() || text.length > 20000) { hideSelBar(); return; }
    var node = sel.anchorNode;
    var el = node && (node.nodeType === 1 ? node : node.parentElement);
    if (el && (el.closest('input,textarea,[contenteditable="true"],.actionify-selbar,.actionify-bar'))) { hideSelBar(); return; }
    var actions = selectionActions(text, platformName());
    if (!actions.length) { hideSelBar(); return; }
    hideSelBar();
    selBar = document.createElement('div');
    selBar.className = 'actionify-selbar';
    actions.forEach(function (act) {
      var b = document.createElement('button');
      b.textContent = act.label;
      if (act.risks && act.risks.length) b.title = '⚠ ' + act.risks.join('; ');
      b.addEventListener('mousedown', function (e) { e.preventDefault(); e.stopPropagation(); });
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); doSelectionAction(act); });
      selBar.appendChild(b);
    });
    var close = document.createElement('button');
    close.textContent = '×'; close.title = 'Close (Esc)';
    close.addEventListener('mousedown', function (e) { e.preventDefault(); e.stopPropagation(); });
    close.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); hideSelBar(); });
    selBar.appendChild(close);
    document.body.appendChild(selBar);
    var rect = sel.getRangeAt(0).getBoundingClientRect();
    var bw = selBar.offsetWidth, bh = selBar.offsetHeight;
    var x = Math.max(8, Math.min(rect.left + rect.width / 2 - bw / 2, window.innerWidth - bw - 8));
    var y = rect.top - bh - 8;
    if (y < 8) y = Math.min(rect.bottom + 8, window.innerHeight - bh - 8);
    selBar.style.left = x + 'px';
    selBar.style.top = y + 'px';
  }
  var selTimer = null;
  document.addEventListener('mouseup', function (e) {
    if (selBar && selBar.contains(e.target)) return;
    clearTimeout(selTimer);
    selTimer = setTimeout(showSelBar, 250);
  });
  document.addEventListener('keyup', function (e) {
    if (e.key === 'Escape') { hideSelBar(); return; }
    if (e.shiftKey) { clearTimeout(selTimer); selTimer = setTimeout(showSelBar, 250); }
  });
  document.addEventListener('mousedown', function (e) {
    if (selBar && !selBar.contains(e.target)) hideSelBar();
  });
  window.addEventListener('scroll', hideSelBar, true);

  // Extension context-menu entry asks us to show the bar for the selection.
  if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener(function (msg) {
      if (msg && msg.type === 'actionify-show-selection') showSelBar();
      if (msg && msg.type === 'actionify-config') { CONFIG = Object.assign({}, DEFAULT_CONFIG, msg.config || {}); scan(); }
    });
  }

  function scan() { scanText(document.body); decorateCodeBlocks(document); }
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(DEFAULT_CONFIG, function (cfg) {
      CONFIG = Object.assign({}, DEFAULT_CONFIG, cfg || {});
      scan();
    });
  } else {
    scan();
  }

  var pending = null;
  new MutationObserver(function () {
    clearTimeout(pending);
    pending = setTimeout(scan, 600);
  }).observe(document.body, { childList: true, subtree: true });
})();
