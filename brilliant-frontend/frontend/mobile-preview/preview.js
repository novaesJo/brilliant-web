(function () {
    'use strict';

    const frame = document.getElementById('device-frame');
    const iframe = document.getElementById('sim-iframe');
    const sizeSelect = document.getElementById('sim-size');
    const rotateBtn = document.getElementById('sim-rotate');
    const themeBtn = document.getElementById('sim-theme');
    const dataBtn = document.getElementById('sim-data-toggle');
    const reloadBtn = document.getElementById('sim-reload');
    const osBtns = document.querySelectorAll('[data-os]');

    let currentOS = 'ios';
    let isLandscape = false;
    let currentTheme = 'dark';
    let demoMode = 'demo'; // 'demo' | 'empty'

    function updateFrameSize() {
        if (window.innerWidth <= 480) {
            frame.style.width = '';
            frame.style.height = '';
            frame.style.transform = '';
            return;
        }

        const [w, h] = sizeSelect.value.split('x').map(Number);
        const targetW = isLandscape ? h : w;
        const targetH = isLandscape ? w : h;
        const borderTotal = currentOS === 'android' ? 20 : 24;
        const chromeHeight = 56; // statusbar (36px) + homebar (20px)
        const frameW = targetW + borderTotal;
        const frameH = targetH + chromeHeight + borderTotal;

        frame.style.width = `${frameW}px`;
        frame.style.height = `${frameH}px`;

        const stage = document.querySelector('.sim-stage');
        const availW = (stage ? stage.clientWidth : window.innerWidth) - 24;
        const availH = (stage ? stage.clientHeight : window.innerHeight - 64) - 20;
        const scale = Math.min(1, availW / frameW, availH / frameH);
        frame.style.transform = scale < 1 ? `scale(${scale.toFixed(3)})` : '';
    }

    function postToApp(msg) {
        if (iframe.contentWindow) {
            iframe.contentWindow.postMessage(msg, '*');
        }
    }

    iframe.addEventListener('load', () => {
        postToApp({ type: 'brilliant:set-theme', theme: currentTheme });
        postToApp({ type: 'brilliant:set-demo-mode', mode: demoMode });
    });

    window.addEventListener('resize', updateFrameSize);

    osBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentOS = btn.getAttribute('data-os');
            osBtns.forEach(b => b.classList.toggle('active', b === btn));
            frame.classList.toggle('os-ios', currentOS === 'ios');
            frame.classList.toggle('os-android', currentOS === 'android');

            if (currentOS === 'ios' && sizeSelect.value === '360x800') {
                sizeSelect.value = '390x844';
            } else if (currentOS === 'android' && sizeSelect.value === '390x844') {
                sizeSelect.value = '360x800';
            }
            updateFrameSize();
        });
    });

    sizeSelect.addEventListener('change', updateFrameSize);

    rotateBtn.addEventListener('click', () => {
        isLandscape = !isLandscape;
        updateFrameSize();
    });

    themeBtn.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        frame.classList.toggle('is-light', currentTheme === 'light');
        themeBtn.textContent = currentTheme === 'dark' ? '☀️ Tema' : '🌙 Tema';
        postToApp({ type: 'brilliant:set-theme', theme: currentTheme });
    });

    dataBtn.addEventListener('click', () => {
        demoMode = demoMode === 'demo' ? 'empty' : 'demo';
        dataBtn.textContent = demoMode === 'demo' ? '📦 Dados: Exemplo' : '📭 Dados: Vazio';
        postToApp({ type: 'brilliant:set-demo-mode', mode: demoMode });
    });

    reloadBtn.addEventListener('click', () => {
        iframe.src = `../mobile/index.html?${demoMode === 'empty' ? 'empty=1' : 'demo=1'}`;
    });

    // Atualiza relógio da status bar
    function tickClock() {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const el = document.getElementById('sb-time');
        if (el) el.textContent = `${hh}:${mm}`;
    }
    tickClock();
    setInterval(tickClock, 30000);

    updateFrameSize();
})();
