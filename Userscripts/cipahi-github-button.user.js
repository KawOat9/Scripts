// ==UserScript==
// @name         Cipahi Installer Button for GitHub JS
// @namespace    https://github.com/KawOat9/Scripts
// @version      1.1
// @description  เพิ่มปุ่มติดตั้ง Cipahi หรือคัดลอกลิงก์ Raw บนหน้าดูไฟล์ .js และ .user.js ของ GitHub / Raw
// @icon         https://raw.githubusercontent.com/KawOat9/icons/main/Cipahi2.png
// @match        *://github.com/*/*/blob/*.js*
// @match        *://github.com/*/*/blob/*.user.js*
// @match        *://raw.githubusercontent.com/*.js*
// @match        *://raw.githubusercontent.com/*.user.js*
// @author       𝗞𝗮𝘄𝗢𝗮𝘁✨
// @license      MIT
// @updateURL    https://raw.githubusercontent.com/KawOat9/Scripts/main/Userscripts/cipahi-github-button.user.js
// @downloadURL  https://raw.githubusercontent.com/KawOat9/Scripts/main/Userscripts/cipahi-github-button.user.js
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const BTN_ID = 'cipahi-github-action-btn';
    let lastUrl = '';

    function isTargetJsUrl(urlStr) {
        try {
            const url = new URL(urlStr);
            const path = url.pathname;
            if (url.hostname === 'raw.githubusercontent.com') {
                return /\.(user\.js|js)$/i.test(path);
            }
            if (url.hostname === 'github.com') {
                return /\/[^/]+\/[^/]+\/blob\/[^/]+\/.+\.(user\.js|js)$/i.test(path);
            }
            return false;
        } catch {
            return false;
        }
    }

    function getRawUrl(urlStr) {
        const url = new URL(urlStr);
        if (url.hostname === 'raw.githubusercontent.com') {
            return url.origin + url.pathname;
        }

        // รองรับกรณี branch มี / ได้ดีกว่าการหั่น index แบบตายตัว
        const rawPath = url.pathname.replace('/blob/', '/');
        const parts = rawPath.split('/').filter(Boolean);
        if (parts.length < 4) return null;

        const [user, repo, ...rest] = parts;
        return `https://raw.githubusercontent.com/${user}/${repo}/${rest.join('/')}`;
    }

    function isUserScriptPage() {
        if (/\.user\.js$/i.test(window.location.pathname)) return true;
        const text = (document.body && document.body.innerText) || '';
        return text.slice(0, 4000).includes('==UserScript==');
    }

    function removeButton() {
        const existing = document.getElementById(BTN_ID);
        if (existing) existing.remove();
    }

    async function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch {}
        }
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
    }

    function renderButton() {
        const currentUrl = window.location.href;
        if (!isTargetJsUrl(currentUrl)) {
            removeButton();
            return;
        }

        const rawUrl = getRawUrl(currentUrl);
        if (!rawUrl) {
            removeButton();
            return;
        }

        const isScript = isUserScriptPage();
        let btn = document.getElementById(BTN_ID);

        if (!btn) {
            btn = document.createElement('button');
            btn.id = BTN_ID;
            btn.type = 'button';

            Object.assign(btn.style, {
                position: 'fixed',
                bottom: '84px',
                right: '16px',
                zIndex: '999999',
                padding: '11px 16px',
                color: '#FFFFFF',
                fontSize: '13px',
                fontWeight: '600',
                fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.18)',
                boxShadow: '0 6px 18px rgba(0,0,0,0.4)',
                backdropFilter: 'blur(8px)',
                cursor: 'pointer'
            });

            btn.addEventListener('click', async () => {
                const latestRawUrl = btn.dataset.rawUrl;
                const latestIsScript = btn.dataset.isScript === 'true';
                if (!latestRawUrl) return;

                const copied = await copyText(latestRawUrl);

                if (latestIsScript) {
                    btn.textContent = copied ? 'Copied! Opening Raw...' : 'Opening Raw...';
                    // ถ้ามี URL Scheme ของ Cipahi ในเครื่องสามารถเปิดแทนได้
                    window.location.href = latestRawUrl;
                } else {
                    btn.textContent = copied ? 'Copied Raw URL!' : 'Copy Failed';
                }

                setTimeout(() => {
                    updateButtonLabel(btn);
                }, 2000);
            });

            document.body.appendChild(btn);
        }

        btn.dataset.rawUrl = rawUrl;
        btn.dataset.isScript = String(isScript);
        updateButtonLabel(btn);
    }

    function updateButtonLabel(btn) {
        const isScript = btn.dataset.isScript === 'true';
        btn.textContent = isScript ? 'Install in Cipahi' : 'Copy Raw URL';
        btn.style.backgroundColor = isScript ? '#1E971E' : '#1e2530';
    }

    function checkRouteChange() {
        if (window.location.href !== lastUrl) {
            lastUrl = window.location.href;
            renderButton();
        }
    }

    renderButton();
    lastUrl = window.location.href;

    window.addEventListener('popstate', checkRouteChange);
    document.addEventListener('turbo:load', renderButton);
    setInterval(checkRouteChange, 1000);
})();