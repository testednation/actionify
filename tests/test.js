// Actionify detector + selection tests. Run: node tests/test.js
const a = require('../actionify.user.js');
let pass = 0, fail = 0;
function eq(name, got, want) {
  const g = JSON.stringify(got), w = JSON.stringify(want);
  if (g === w) { pass++; } else { fail++; console.log('FAIL', name, '\n  got ', g, '\n  want', w); }
}
function hits(text) { return a.findActions(text).map(h => h.type + ':' + h.value); }
function ids(text, platform) { return a.selectionActions(text, platform || 'win').map(x => x.id); }

// --- v0.4 regression cases ---
eq('magnet', hits('x magnet:?xt=urn:btih:0123456789abcdef0123456789abcdef01234567&dn=X y'),
  ['magnet:magnet:?xt=urn:btih:0123456789abcdef0123456789abcdef01234567&dn=X']);
eq('infohash', hits('hash 89abcdef0123456789abcdef0123456789abcdef end'),
  ['infohash:89abcdef0123456789abcdef0123456789abcdef']);
eq('hxxps', a.findActions('go hxxps://example[.]com/download now').map(h => a.repairedUrl(h.value)),
  ['https://example.com/download']);
eq('dot com', a.findActions('mirror at example dot com').map(h => h.type + ':' + a.repairedUrl(h.value)),
  ['obfuscated:https://example.com']);
eq('www dot slash', a.findActions('www dot example dot com slash files').map(h => a.repairedUrl(h.value)),
  ['https://www.example.com/files']);
eq('bracket dot', hits('example[dot]com/path and example (dot) org and example . net').length, 3);
eq('spaced scheme', a.findActions('https : // example . com / page').map(h => a.repairedUrl(h.value)),
  ['https://example.com/page']);
eq('defanged ip', a.findActions('192[.]168[.]1[.]1/admin').map(h => a.repairedUrl(h.value)),
  ['https://192.168.1.1/admin']);
eq('dot com bubble no FP', hits('the dot com bubble burst, visit the site dot com era'), []);
eq('address CA', hits('Meet at 8882 170 St NW, Edmonton, AB T5T 4J2 tomorrow.'),
  ['address:8882 170 St NW, Edmonton, AB T5T 4J2']);
eq('address suite', hits('Suite 200, 123 Main Street, Toronto, ON M4B 1B3'),
  ['address:Suite 200, 123 Main Street, Toronto, ON M4B 1B3']);
eq('address US', hits('1600 Amphitheatre Parkway, Mountain View, CA 94043'),
  ['address:1600 Amphitheatre Parkway, Mountain View, CA 94043']);
eq('numeric street', hits('17504 100 Ave NW, Edmonton, AB'), ['address:17504 100 Ave NW, Edmonton, AB']);
eq('intersection', hits('meet at 100 Ave & 175 St, Edmonton'), ['address:100 Ave & 175 St, Edmonton']);
eq('plus code', hits('plus 849VCWC8+R9 end'), ['address:849VCWC8+R9']);
eq('coords', hits('at 53.5461, -113.4938 end'), ['coords:53.5461, -113.4938']);
eq('phone ext digits', a.phoneDigits('780.555.1234 x89'), '17805551234');
eq('email obfuscated', a.findActions('noson [at] example [dot] com').map(h => a.repairObfuscated(h.value)),
  ['noson@example.com']);
eq('control panel', hits('Open Control Panel now'), ['program:Control Panel']);
eq('control panel cmd', a.programFor('Control Panel').winCmd, 'control');
eq('device manager cmd', a.programFor('Device Manager').winCmd, 'devmgmt.msc');
eq('settings chain', a.programFor('Settings > Bluetooth & devices > Printers & scanners').name, 'Printers & Scanners');
eq('settings chain uri', a.programFor('Settings > Windows Update').win, 'ms-settings:windowsupdate');
eq('system settings mac', a.programFor('System Settings').mac, 'x-apple.systempreferences:');
eq('verb program', hits('open Notepad and paste'), ['program:open Notepad']);
eq('generic no FP', hits('my finder is broken and I use a terminal'), []);
eq('wincmd', hits('Run devmgmt.msc or appwiz.cpl'), ['wincmd:devmgmt.msc', 'wincmd:appwiz.cpl']);
eq('applink', hits('type ms-settings:windowsupdate'), ['applink:ms-settings:windowsupdate']);
eq('sha not infohash', hits('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'),
  ['sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855']);
eq('cve', hits('Advisory CVE-2026-12345'), ['cve:CVE-2026-12345']);
eq('winpath', hits(String.raw`path C:\Users\Noson\Downloads\setup.exe end`),
  [String.raw`winpath:C:\Users\Noson\Downloads\setup.exe`]);
eq('risk irm iex', a.scriptRisks('irm https://example.com/i.ps1 | iex').length, 1);
eq('lang ps', a.detectScriptLang('Get-Date\nWrite-Host hi', ''), 'powershell');
eq('lang bash', a.detectScriptLang('#!/bin/bash\necho hi', ''), 'bash');
eq('config toggle', a.findActions('Open Control Panel', Object.assign({}, a.DEFAULT_CONFIG, { programs: false })), []);

// --- v0.5 selection mode ---
eq('sel ps script', ids('Get-Date\nWrite-Host "hi"').slice(0, 3),
  ['run-script', 'run-script-admin', 'download-script']);
eq('sel bash script', a.selectionActions('#!/bin/bash\necho hi', 'win')[0].lang, 'bash');
eq('sel winget', a.selectionActions('winget install Microsoft.PowerToys', 'win')[0].lang, 'powershell');
eq('sel npm win cmd', a.selectionActions('npm install -g typescript', 'win')[0].lang, 'cmd');
eq('sel npm mac bash', a.selectionActions('npm install -g typescript', 'mac')[0].lang, 'bash');
eq('sel address', ids('8882 170 St NW, Edmonton, AB T5T 4J2'), ['maps', 'directions', 'copy']);
eq('sel magnet', ids('magnet:?xt=urn:btih:0123456789abcdef0123456789abcdef01234567'),
  ['open-magnet', 'copy', 'copy']);
eq('sel phone', ids('call +1 (780) 555-1234'), ['call', 'whatsapp', 'copy']);
eq('sel email', ids('noson [at] example [dot] com'), ['email', 'copy']);
eq('sel obfuscated', a.selectionActions('example dot com', 'win')[0],
  { id: 'open-url', label: 'Open link', value: 'https://example.com' });
eq('sel program', ids('Open Control Panel'), ['open-program', 'copy']);
eq('sel wincmd', ids('devmgmt.msc'), ['run-command', 'copy', 'copy']);
eq('sel plain text copy only', ids('just some ordinary words here'), ['copy']);
eq('sel empty', ids('  '), []);
eq('sel risky flagged', a.selectionActions('irm https://example.com/i.ps1 | iex', 'win')[0].risks.length, 1);

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
