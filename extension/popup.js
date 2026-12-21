'use strict';
var CATS = [
  ['magnets', '🧲 Magnets & infohashes'],
  ['urls', '🔗 URLs incl. obfuscated (hxxps, dot com)'],
  ['addresses', '📍 Addresses → Google Maps'],
  ['phonesEmails', '📞 Phones & emails'],
  ['programs', '🪟 Windows/Mac programs & settings'],
  ['hashes', '🔎 Hashes & CVEs'],
  ['paths', '📁 Windows paths'],
  ['scripts', '▶ Script code-block toolbar'],
  ['selection', '✨ Selection action bar']
];
var DEFAULTS = {};
CATS.forEach(function (c) { DEFAULTS[c[0]] = true; });
var box = document.getElementById('toggles');
chrome.storage.sync.get(DEFAULTS, function (cfg) {
  CATS.forEach(function (c) {
    var label = document.createElement('label');
    var input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = cfg[c[0]] !== false;
    input.addEventListener('change', function () {
      var update = {};
      update[c[0]] = input.checked;
      chrome.storage.sync.set(update, function () {
        chrome.storage.sync.get(DEFAULTS, function (all) {
          chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
            if (tabs[0] && tabs[0].id != null) {
              chrome.tabs.sendMessage(tabs[0].id, { type: 'actionify-config', config: all }, function () {
                void chrome.runtime.lastError;
              });
            }
          });
        });
      });
    });
    label.appendChild(input);
    label.appendChild(document.createTextNode(c[1]));
    box.appendChild(label);
  });
});
chrome.runtime.sendMessage({ type: 'actionify-ping' }, function (resp) {
  var el = document.getElementById('runner');
  if (chrome.runtime.lastError || !resp || !resp.ok) {
    el.innerHTML = 'Native runner: <b>not installed</b> — ▶ will download scripts / copy commands instead. Install Actionify Runner for one-click run.';
  } else {
    el.innerHTML = 'Native runner: <b>connected</b> (v' + (resp.version || '?') + ') — ▶ confirms in the runner before executing.';
  }
});
