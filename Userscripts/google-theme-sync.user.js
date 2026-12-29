// ==UserScript==
// @name         Google Auto Dark/Light Theme Sync
// @namespace    https://github.com/KawOat9/Scripts
// @version      1.1
// @description  สลับโหมดมืด/สว่างบน Google อัตโนมัติตามธีมของระบบ (iOS/Safari)
// @icon         https://www.google.com/s2/favicons?domain=google.com&sz=64
// @match        *://www.google.com/*
// @match        *://www.google.co.th/*
// @author       𝗞𝗮𝘄𝗢𝗮𝘁✨
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

    function isPageDark() {
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta && meta.content) {
            return meta.content.includes('dark');
        }
        // เช็กทั้ง html และ body เผื่อ Google ใส่สีไว้ที่ body
        const bg = window.getComputedStyle(document.body || document.documentElement).backgroundColor;
        const match = bg.match(/\d+/g);
        if (!match || match.length < 3) return false;
        // คำนวณความสว่างคร่าว ๆ (ต่ำกว่า 128 ถือว่าเป็นโหมดมืด)
        const [r, g, b] = match.map(Number);
        const brightness = (r * 299 + g * 587 + b * 114) / 1000;
        return brightness < 128;
    }

    function trySwitchTheme(targetDark) {
        if (targetDark === isPageDark()) return;

        // หาลิงก์หรือปุ่มสลับธีมของ Google โดยไม่ต้องไปทับ Cookie PREF
        const candidates = document.querySelectorAll('a[href*="setprefs"], div[role="menuitem"], g-menu-item');
        for (const el of candidates) {
            const text = (el.textContent || '').trim();
            const isDarkBtn = text.includes('ธีมสีเข้ม') || text.includes('Dark theme');
            if (isDarkBtn) {
                el.click();
                return;
            }
        }
    }

    trySwitchTheme(darkQuery.matches);

    darkQuery.addEventListener('change', (e) => {
        trySwitchTheme(e.matches);
    });
})();