; Actionify Runner installer (Inno Setup 6)
; Build: ISCC.exe ActionifyRunner.iss   (expects ActionifyRunner.exe + ActionifyRunner-x86.exe beside this file)
#define AppName "Actionify Runner"
#define AppVersion "0.5.0"
#define AppPublisher "Shternware by Merkosoft"

[Setup]
AppId={{8F3A2C41-6B7D-4E1A-9C52-Actionify050}
AppName={#AppName}
AppVersion={#AppVersion}
AppPublisher={#AppPublisher}
AppPublisherURL=https://gitlab.com/ibay770/actionify
DefaultDirName={localappdata}\Actionify
DefaultGroupName=Actionify
DisableProgramGroupPage=yes
PrivilegesRequired=lowest
OutputDir=.
OutputBaseFilename=ActionifyRunner-Setup-0.5.0
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
ArchitecturesAllowed=x64compatible x86
ArchitecturesInstallIn64BitMode=x64compatible

[Files]
Source: "ActionifyRunner.exe"; DestDir: "{app}"; Flags: ignoreversion; Check: Is64BitInstallMode
Source: "ActionifyRunner-x86.exe"; DestName: "ActionifyRunner.exe"; DestDir: "{app}"; Flags: ignoreversion; Check: not Is64BitInstallMode
Source: "actionify.ico"; DestDir: "{app}"; Flags: ignoreversion skipifsourcedoesntexist

[Icons]
Name: "{group}\Actionify Runner"; Filename: "{app}\ActionifyRunner.exe"
Name: "{group}\Unregister Actionify Runner"; Filename: "{app}\ActionifyRunner.exe"; Parameters: "--unregister"

[Run]
Filename: "{app}\ActionifyRunner.exe"; Parameters: "--register-quiet"; Flags: runhidden waituntilterminated; StatusMsg: "Registering native messaging + actionify-run:// protocol..."
Filename: "{app}\ActionifyRunner.exe"; Description: "Show Actionify Runner info"; Flags: nowait postinstall skipifsilent unchecked

[UninstallRun]
Filename: "{app}\ActionifyRunner.exe"; Parameters: "--unregister"; Flags: runhidden waituntilterminated; RunOnceId: "ActionifyUnregister"
