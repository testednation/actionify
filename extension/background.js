// Actionify background worker: context menu + native-messaging bridge.
// The native helper (ActionifyRunner.exe) shows its own confirmation dialog
// before executing anything; this worker only relays the request.
'use strict';
var HOST = 'org.shternware.actionify';

function nativeSend(payload, callback) {
  try {
    chrome.runtime.sendNativeMessage(HOST, payload, function (resp) {
      if (chrome.runtime.lastError) {
        callback({ ok: false, error: chrome.runtime.lastError.message || 'native helper not installed' });
      } else {
        callback(resp || { ok: false, error: 'empty response from native helper' });
      }
    });
  } catch (e) {
    callback({ ok: false, error: String(e && e.message || e) });
  }
}

chrome.runtime.onInstalled.addListener(function () {
  chrome.contextMenus.create({
    id: 'actionify-selection',
    title: 'Actionify: actions for selection',
    contexts: ['selection']
  });
  chrome.contextMenus.create({
    id: 'actionify-page',
    title: 'Actionify settings',
    contexts: ['page']
  });
});

chrome.contextMenus.onClicked.addListener(function (info, tab) {
  if (info.menuItemId === 'actionify-selection' && tab && tab.id != null) {
    chrome.tabs.sendMessage(tab.id, { type: 'actionify-show-selection' }, function () {
      void chrome.runtime.lastError;
    });
  } else if (info.menuItemId === 'actionify-page') {
    chrome.runtime.openOptionsPage();
  }
});

chrome.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
  if (!msg) return;
  if (msg.type === 'actionify-run') {
    nativeSend(msg.payload || {}, sendResponse);
    return true; // async response
  }
  if (msg.type === 'actionify-ping') {
    nativeSend({ kind: 'ping', version: '0.5.0' }, sendResponse);
    return true;
  }
});
