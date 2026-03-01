// ==UserScript==
// @name         Enable Right Click, Selection and Copy (Ctrl+C)
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  右クリック、テキスト選択、Ctrl+Cコピーの制限を解除します
// @author       chokotia
// @match        https://cloud-license.com/lms/
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // 監視するイベントリスト（キーボード入力を追加）
    const events = ['contextmenu', 'copy', 'cut', 'paste', 'selectstart', 'mousedown', 'mouseup', 'keydown', 'keyup'];

    events.forEach(eventType => {
        // キャプチャフェーズ（true）でイベントを横取りし、サイト側の実行を阻止
        window.addEventListener(eventType, function(e) {
            e.stopPropagation();
            // Ctrl+C などのキー操作をサイトが preventDefault() していても無効化
            if (eventType === 'keydown' && (e.ctrlKey || e.metaKey) && e.key === 'c') {
                return;
            }
        }, true);
    });

    // CSSによる選択禁止を強制的に解除
    const style = document.createElement('style');
    style.innerHTML = `
        * {
            -webkit-user-select: text !important;
            -moz-user-select: text !important;
            -ms-user-select: text !important;
            user-select: text !important;
        }
    `;
    document.head.appendChild(style);
})();