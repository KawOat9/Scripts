// ==UserScript==
// @name         Google Disable SafeSearch
// @namespace    https://github.com/KawOat9/Scripts
// @version      1.0
// @description  บังคับปิด SafeSearch ในหน้าค้นหา Google โดยเพิ่มพารามิเตอร์ safe=off อัตโนมัติ
// @icon         https://www.google.com/s2/favicons?domain=google.com&sz=64
// @match        *://*.google.com/search*
// @match        *://*.google.co.th/search*
// @author       𝗞𝗮𝘄𝗢𝗮𝘁✨
// @license      MIT
// @updateURL    https://raw.githubusercontent.com/KawOat9/Scripts/main/Userscripts/google-disable-safesearch.user.js
// @downloadURL  https://raw.githubusercontent.com/KawOat9/Scripts/main/Userscripts/google-disable-safesearch.user.js
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const url = new URL(window.location.href);

    if (url.searchParams.get('safe') !== 'off') {
        url.searchParams.set('safe', 'off');
        window.location.replace(url.toString());
    }
})();