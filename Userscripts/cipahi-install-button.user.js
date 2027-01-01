// ==UserScript==
// @name         Cipahi Installer Button for GitHub Raw
// @namespace    https://github.com/KawOat9/Scripts
// @version      1.0
// @description  เพิ่มปุ่มเปิด/ติดตั้ง UserScript ด้วย Cipahi เมื่อเปิดไฟล์ .user.js บน raw.githubusercontent.com
// @icon         https://raw.githubusercontent.com/KawOat9/icons/main/Cipahi.png
// @match        *://raw.githubusercontent.com/*.user.js*
// @updateURL    https://raw.githubusercontent.com/KawOat9/Scripts/main/Userscripts/cipahi-install-button.user.js
// @downloadURL  https://raw.githubusercontent.com/KawOat9/Scripts/main/Userscripts/cipahi-install-button.user.js
// @author       𝗞𝗮𝘄𝗢𝗮𝘁✨
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // ป้องกันการสร้างปุ่มซ้ำ
    if (document.getElementById('cipahi-install-btn')) return;

    const rawUrl = window.location.href;

    // สร้างปุ่มลอยมุมขวาล่าง
    const btn = document.createElement('a');
    btn.id = 'cipahi-install-btn';
    btn.textContent = 'Install in Cipahi';
    btn.href = rawUrl;

    // สไตล์ปุ่มให้เห็นชัดและเข้ากับ Dark Mode
    Object.assign(btn.style, {
        position: 'fixed',
        bottom: '24px',
        right: '20px',
        zIndex: '999999',
        padding: '12px 18px',
        backgroundColor: '#1E971E',
        color: '#FFFFFF',
        fontSize: '14px',
        fontWeight: '600',
        fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif',
        textDecoration: 'none',
        borderRadius: '12px',
        border: '1px solid rgba(255,255,255,0.2)',
        boxShadow: '0 4px 12px rgba(0,0,0,0.35)'
    });

    // เมื่อกดปุ่ม: คัดลอก URL Raw ไว้เผื่อใช้ และลองเปิดผ่านลิงก์หรือแจ้งผู้ใช้
    btn.addEventListener('click', (e) => {
        e.preventDefault();

        // คัดลอกลิงก์ Raw ลงคลิปบอร์ดอัตโนมัติ (เผื่อใช้ Import from clipboard ใน Cipahi)
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(rawUrl).then(() => {
                btn.textContent = 'Copied! Open Cipahi';
                setTimeout(() => {
                    btn.textContent = 'Install in Cipahi';
                }, 2000);
            });
        }

        // หากมี URL Scheme เฉพาะของ Cipahi สามารถเปิดแทนได้ เช่น:
        // window.location.href = 'cipahi://install?url=' + encodeURIComponent(rawUrl);
    });

    document.body.appendChild(btn);
})();