// ==UserScript==
// @name         Redirect Magnet Links to Webtor.io
// @namespace    http://tampermonkey.net/
// @version      2.0
// @description  Smart Magnet Link Redirector for Webtor.io
// @author       𝗞𝗮𝘄𝗢𝗮𝘁✨
// @match        :///*
// @icon         https://raw.githubusercontent.com/KawOat9/icons/main/Webtor.ico
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
'use strict';

const CONFIG = {
    enabled: true,
    target: 'https://webtor.io/',
    openInNewTab: false
};

function extractInfoHash(magnet) {
    try {
        const url = new URL(magnet);

        if (url.protocol !== 'magnet:') return null;

        const xt = url.searchParams.getAll('xt');

        for (const value of xt) {
            const match = value.match(
                /^urn:btih:([a-fA-F0-9]{40}|[A-Z2-7]{32})$/i
            );

            if (match) {
                return match[1].toLowerCase();
            }
        }
    } catch (error) {
        return null;
    }

    return null;
}

function handleClick(event) {
    if (!CONFIG.enabled) return;

    const link = event.target.closest('a[href^="magnet:"]');

    if (!link) return;

    const hash = extractInfoHash(link.href);

    if (!hash) return;

    event.preventDefault();
    event.stopPropagation();

    const destination = CONFIG.target + hash;

    if (CONFIG.openInNewTab) {
        window.open(destination, '_blank', 'noopener');
    } else {
        window.location.assign(destination);
    }
}

document.addEventListener('click', handleClick, true);

})();