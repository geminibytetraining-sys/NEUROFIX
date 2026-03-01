/**
 * NeuroFix – Intelligent Computer Troubleshooting System
 * Logic for 3D interactions, dynamic UI, and holographic panels.
 */

const ISSUES_DATA = [
    {
        id: 1,
        category: 'hardware',
        title: 'Computer Not Turning On',
        icon: '🔌',
        color: '#00f5ff',
        overview: 'System fails to initiate power-on sequence. No fan noise or LED indicators.',
        rootCause: 'Power supply failure, disconnected cables, or motherboard short-circuit.',
        steps: [
            'Check power cable connection at both ends.',
            'Test the power outlet with another device.',
            'Inspect the SMPS fan for movement.',
            'Remove and re-seat RAM modules.',
            'Reset CMOS battery.'
        ],
        diagram: 'motherboard'
    },
    {
        id: 2,
        category: 'hardware',
        title: 'Black Screen',
        icon: '🖥️',
        color: '#00f5ff',
        overview: 'System powers on but no image is displayed on the monitor.',
        rootCause: 'GPU failure, bad display cable, or incorrect input source.',
        steps: [
            'Check HDMI/DisplayPort cable connection.',
            'Try a different monitor or TV.',
            'Ensure GPU is properly seated in PCIe slot.',
            'Trigger BIOS recovery mode.'
        ],
        diagram: 'monitor'
    },
    {
        id: 3,
        category: 'hardware',
        title: 'Overheating',
        icon: '🔥',
        color: '#00f5ff',
        overview: 'System shuts down unexpectedly or runs extremely slow due to high temperatures.',
        rootCause: 'Dust buildup, dried thermal paste, or failing cooling fans.',
        steps: [
            'Clean dust from fans and heatsinks.',
            'Re-apply high-quality thermal paste.',
            'Check CPU fan RPM in BIOS.',
            'Improve case airflow with more fans.'
        ],
        diagram: 'cpu'
    },
    {
        id: 4,
        category: 'software',
        title: 'Windows Slow',
        icon: '⌛',
        color: '#8b5cf6',
        overview: 'Operating system takes a long time to boot or respond to commands.',
        rootCause: 'High disk usage, background processes, or fragmented storage.',
        steps: [
            'Disable startup programs in Task Manager.',
            'Run Disk Cleanup and Defragmenter.',
            'Scan for malware and viruses.',
            'Upgrade to an SSD if using an HDD.'
        ],
        diagram: 'disk'
    },
    {
        id: 5,
        category: 'software',
        title: 'Blue Screen (BSOD)',
        icon: '🟦',
        color: '#8b5cf6',
        overview: 'Critical system error forcing a restart (Blue Screen of Death).',
        rootCause: 'Driver conflicts, memory corruption, or system file damage.',
        steps: [
            'Note the error code (e.g., IRQL_NOT_LESS_OR_EQUAL).',
            'Run Windows Memory Diagnostic tool.',
            'Update all system drivers.',
            'Use "sfc /scannow" in Command Prompt.'
        ],
        diagram: 'software'
    },
    {
        id: 6,
        category: 'software',
        title: 'App Crash',
        icon: '💥',
        color: '#8b5cf6',
        overview: 'Applications close unexpectedly without warning.',
        rootCause: 'Missing DLLs, insufficient RAM, or app-specific bugs.',
        steps: [
            'Reinstall the affected application.',
            'Check for Windows Updates.',
            'Increase Virtual Memory size.',
            'Disable intrusive third-party overlays.'
        ],
        diagram: 'ram'
    },
    {
        id: 7,
        category: 'network',
        title: 'No Internet',
        icon: '🌐',
        color: '#10b981',
        overview: 'Ethernet connected but no data transfer possible.',
        rootCause: 'IP conflict, faulty router, or ISP outage.',
        steps: [
            'Restart your router and modem.',
            'Release and renew IP via "ipconfig /renew".',
            'Check Ethernet cable for physical damage.',
            'Contact ISP for service status.'
        ],
        diagram: 'router'
    },
    {
        id: 8,
        category: 'network',
        title: 'WiFi No Internet',
        icon: '📶',
        color: '#10b981',
        overview: 'Wireless signal is strong but there is no connectivity.',
        rootCause: 'Driver issues or incorrect DNS configuration.',
        steps: [
            'Forget and reconnect to the network.',
            'Update WiFi adapter drivers.',
            'Try 2.4GHz vs 5GHz bands.',
            'Reset Network Settings in Windows.'
        ],
        diagram: 'wifi'
    },
    {
        id: 9,
        category: 'network',
        title: 'DNS Error',
        icon: '🔍',
        color: '#10b981',
        overview: 'Browser cannot resolve website addresses.',
        rootCause: 'Corrupt DNS cache or unreliable DNS server.',
        steps: [
            'Flush DNS via "ipconfig /flushdns".',
            'Change DNS to Google (8.8.8.8) or Cloudflare (1.1.1.1).',
            'Check if websites load via IP address.'
        ],
        diagram: 'dns'
    },
    {
        id: 10,
        category: 'peripheral',
        title: 'Printer Not Printing',
        icon: '🖨️',
        color: '#f59e0b',
        overview: 'Jobs sent to the printer are stuck in the queue.',
        rootCause: 'Print spooler service failure or connection lost.',
        steps: [
            'Restart the Print Spooler service.',
            'Check for paper jams or low ink.',
            'Uninstall and reinstall printer drivers.',
            'Ensure printer is set as Default.'
        ],
        diagram: 'printer'
    },
    {
        id: 11,
        category: 'USB Not Detected',
        icon: '💾',
        color: '#f59e0b',
        overview: 'USB devices do not show up when plugged in.',
        rootCause: 'Port failure, driver issue, or insufficient power.',
        steps: [
            'Try a different USB port.',
            'Uninstall USB controllers in Device Manager.',
            'Disable USB selective suspend in Power Plan.',
            'Test device on another computer.'
        ],
        diagram: 'usb'
    },
    {
        id: 12,
        category: 'Keyboard Not Working',
        icon: '⌨️',
        color: '#f59e0b',
        overview: 'Key presses are not registered by the system.',
        rootCause: 'Liquid spill, driver corruption, or cable failure.',
        steps: [
            'Check for physical debris under keys.',
            'Disable "Filter Keys" in Accessibility settings.',
            'Update keyboard HID drivers.',
            'Check for BIOS-level keyboard support.'
        ],
        diagram: 'keyboard'
    }
];

const DIAGRAMS = {
    motherboard: `
        <svg viewBox="0 0 400 300" class="component-svg">
            <rect x="50" y="50" width="300" height="200" fill="none" stroke="currentColor" stroke-width="2" />
            <rect class="hoverable" data-tip="CPU Socket" x="180" y="100" width="40" height="40" fill="var(--glass)" stroke="currentColor" />
            <rect class="hoverable" data-tip="RAM Slots" x="240" y="80" width="10" height="80" fill="var(--glass)" stroke="currentColor" />
            <rect class="hoverable" data-tip="RAM Slots" x="260" y="80" width="10" height="80" fill="var(--glass)" stroke="currentColor" />
            <rect class="hoverable" data-tip="PCIe Slot" x="80" y="180" width="150" height="15" fill="var(--glass)" stroke="currentColor" />
            <circle class="hoverable" data-tip="CMOS Battery" cx="300" cy="200" r="15" fill="var(--glass)" stroke="currentColor" />
        </svg>
    `,
    monitor: `
        <svg viewBox="0 0 400 300" class="component-svg">
            <rect x="50" y="50" width="300" height="180" rx="10" fill="none" stroke="currentColor" stroke-width="2" />
            <rect class="hoverable" data-tip="LCD/OLED Panel" x="65" y="65" width="270" height="150" fill="var(--glass)" stroke="currentColor" />
            <rect class="hoverable" data-tip="HDMI/DP Port" x="180" y="230" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2" />
            <rect class="hoverable" data-tip="Monitor Stand" x="140" y="270" width="120" height="10" fill="none" stroke="currentColor" stroke-width="2" />
        </svg>
    `,
    cpu: `
        <svg viewBox="0 0 400 300" class="component-svg">
            <rect x="150" y="100" width="100" height="100" fill="none" stroke="currentColor" stroke-width="4" />
            <path d="M120 120 L150 120 M120 150 L150 150 M120 180 L150 180" stroke="currentColor" stroke-width="2" />
            <path d="M250 120 L280 120 M250 150 L280 150 M250 180 L280 180" stroke="currentColor" stroke-width="2" />
            <text x="200" y="155" text-anchor="middle" font-family="Orbitron" font-size="12" fill="currentColor">INTEL/AMD</text>
            <circle class="hoverable pulse-svg" data-tip="Heat Spreader (High Temp)" cx="200" cy="150" r="40" fill="rgba(255,0,0,0.1)" stroke="red" />
        </svg>
    `,
    disk: `
        <svg viewBox="0 0 400 300" class="component-svg">
            <rect x="100" y="50" width="200" height="200" rx="10" fill="none" stroke="currentColor" stroke-width="2" />
            <circle class="hoverable" data-tip="Platter (Data Storage)" cx="200" cy="150" r="80" fill="var(--glass)" stroke="currentColor" />
            <path class="hoverable" data-tip="Read/Write Head" d="M200 150 L280 150 L280 170" fill="none" stroke="currentColor" stroke-width="3" />
            <rect class="hoverable" data-tip="SATA/Power Controller" x="150" y="220" width="100" height="20" fill="var(--glass)" stroke="currentColor" />
        </svg>
    `,
    software: `
        <svg viewBox="0 0 400 300" class="component-svg">
            <rect x="50" y="50" width="300" height="200" fill="none" stroke="currentColor" stroke-width="2" />
            <rect x="50" y="50" width="300" height="30" fill="var(--glass)" stroke="currentColor" />
            <circle cx="70" cy="65" r="5" fill="red" />
            <circle cx="85" cy="65" r="5" fill="yellow" />
            <circle cx="100" cy="65" r="5" fill="green" />
            <text class="hoverable" data-tip="System Registry" x="70" y="110" font-family="monospace" font-size="12" fill="currentColor">REGEDIT://LOCAL_MACHINE</text>
            <text class="hoverable" data-tip="Memory Overflow" x="70" y="140" font-family="monospace" font-size="12" fill="#8b5cf6">0x000F4 ERROR_FATAL</text>
            <rect class="hoverable" data-tip="Kernel Process" x="70" y="170" width="260" height="60" fill="rgba(139, 92, 246, 0.1)" stroke="var(--electric-violet)" />
        </svg>
    `,
    ram: `
        <svg viewBox="0 0 400 300" class="component-svg">
            <rect x="50" y="120" width="300" height="60" fill="none" stroke="currentColor" stroke-width="2" />
            <rect class="hoverable" data-tip="DDR4 Memory Chip" x="70" y="130" width="40" height="30" fill="var(--glass)" stroke="currentColor" />
            <rect class="hoverable" data-tip="DDR4 Memory Chip" x="130" y="130" width="40" height="30" fill="var(--glass)" stroke="currentColor" />
            <rect class="hoverable" data-tip="DDR4 Memory Chip" x="190" y="130" width="40" height="30" fill="var(--glass)" stroke="currentColor" />
            <rect class="hoverable" data-tip="DDR4 Memory Chip" x="250" y="130" width="40" height="30" fill="var(--glass)" stroke="currentColor" />
            <path class="hoverable" data-tip="Gold Contacts" d="M50 180 L350 180" stroke="#f59e0b" stroke-width="5" stroke-dasharray="5,2" />
        </svg>
    `,
    router: `
        <svg viewBox="0 0 400 300" class="component-svg">
            <rect x="100" y="180" width="200" height="40" rx="5" fill="none" stroke="currentColor" stroke-width="2" />
            <rect class="hoverable" data-tip="Antenna 1" x="120" y="80" width="5" height="100" fill="currentColor" />
            <rect class="hoverable" data-tip="Antenna 2" x="275" y="80" width="5" height="100" fill="currentColor" />
            <circle class="hoverable" data-tip="Status: NO INTERNET" cx="130" cy="200" r="4" fill="red" />
            <circle cx="150" cy="200" r="4" fill="green" />
            <rect class="hoverable" data-tip="WAN Port" x="180" y="200" width="15" height="10" fill="var(--glass)" stroke="currentColor" />
        </svg>
    `,
    wifi: `
        <svg viewBox="0 0 400 300" class="component-svg">
            <path class="hoverable" data-tip="Signal Band 3" d="M100 150 Q200 50 300 150" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" />
            <path class="hoverable" data-tip="Signal Band 2" d="M130 180 Q200 110 270 180" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
            <path class="hoverable" data-tip="Signal Band 1" d="M160 210 Q200 170 240 210" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" />
            <circle class="hoverable pulse-svg" data-tip="Access Point" cx="200" cy="250" r="10" fill="var(--neon-cyan)" />
        </svg>
    `,
    dns: `
        <svg viewBox="0 0 400 300" class="component-svg">
            <circle cx="200" cy="150" r="100" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="5,5" />
            <rect class="hoverable" data-tip="Local Client" x="175" y="240" width="50" height="30" fill="var(--glass)" stroke="currentColor" />
            <path d="M200 240 L200 200" stroke="currentColor" stroke-dasharray="2,2" />
            <circle class="hoverable" data-tip="NS1.GOOGLE.COM" cx="200" cy="150" r="30" fill="none" stroke="currentColor" stroke-width="2" />
            <path d="M200 120 L200 80" stroke="red" stroke-width="3" />
            <text x="200" y="155" text-anchor="middle" font-size="10" fill="currentColor">DNS</text>
        </svg>
    `,
    printer: `
        <svg viewBox="0 0 400 300" class="component-svg">
            <rect x="100" y="100" width="200" height="120" fill="none" stroke="currentColor" stroke-width="2" />
            <rect class="hoverable" data-tip="Paper Input Tray" x="120" y="70" width="160" height="30" fill="var(--glass)" stroke="currentColor" />
            <rect class="hoverable pulse-svg" data-tip="Error: Paper Jam" x="120" y="180" width="160" height="20" fill="rgba(255,0,0,0.2)" stroke="red" />
            <rect x="250" y="120" width="30" height="10" fill="currentColor" />
        </svg>
    `,
    usb: `
        <svg viewBox="0 0 400 300" class="component-svg">
            <rect x="100" y="120" width="150" height="60" rx="5" fill="none" stroke="currentColor" stroke-width="2" />
            <rect class="hoverable" data-tip="USB Type-A Connector" x="250" y="130" width="50" height="40" fill="var(--glass)" stroke="currentColor" />
            <path d="M250 140 L280 140 M250 160 L280 160" stroke="currentColor" />
            <path class="hoverable" data-tip="Data Circuit" d="M100 150 H150" stroke="#8b5cf6" stroke-width="2" />
            <circle cx="120" cy="150" r="3" fill="currentColor" />
        </svg>
    `,
    keyboard: `
        <svg viewBox="0 0 400 300" class="component-svg">
            <rect x="50" y="100" width="300" height="100" rx="5" fill="none" stroke="currentColor" stroke-width="2" />
            <rect class="hoverable" data-tip="Key: 'W'" x="80" y="120" width="20" height="20" fill="var(--glass)" stroke="currentColor" />
            <rect class="hoverable" data-tip="Key: 'A'" x="70" y="150" width="20" height="20" fill="var(--glass)" stroke="currentColor" />
            <rect class="hoverable" data-tip="Key: 'S'" x="100" y="150" width="20" height="20" fill="var(--glass)" stroke="currentColor" />
            <rect class="hoverable" data-tip="Key: 'D'" x="130" y="150" width="20" height="20" fill="var(--glass)" stroke="currentColor" />
            <rect class="hoverable" data-tip="Spacebar (Stuck?)" x="130" y="180" width="140" height="15" fill="var(--glass)" stroke="currentColor" />
        </svg>
    `
};

document.addEventListener('DOMContentLoaded', () => {
    initCursorGlow();
    renderCards(ISSUES_DATA);
    initFilters();
    initSearch();
    initPanel();
    initParticles();
    initScrollReveal();
    initButtonRipples();
    initMobileNav();
});

// Mobile Navigation
function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            menu.classList.toggle('active');
        });

        links.forEach(link => {
            link.addEventListener('click', () => {
                toggle.classList.remove('active');
                menu.classList.remove('active');
            });
        });
    }
}

// Scroll Reveal
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.issue-card, .section-title, .hero-content').forEach(el => {
        el.classList.add('reveal-hidden');
        observer.observe(el);
    });
}

// Button Ripples
function initButtonRipples() {
    document.querySelectorAll('.btn-neon, .wizard-opt-btn').forEach(btn => {
        if (btn.dataset.hasRipple === 'true') return;
        btn.dataset.hasRipple = 'true';

        btn.addEventListener('click', function (e) {
            const circle = document.createElement('span');
            const diameter = Math.max(this.clientWidth, this.clientHeight);
            const radius = diameter / 2;

            const rect = this.getBoundingClientRect();

            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${e.clientX - rect.left - radius}px`;
            circle.style.top = `${e.clientY - rect.top - radius}px`;
            circle.classList.add('ripple');

            const ripple = this.getElementsByClassName('ripple')[0];
            if (ripple) ripple.remove();

            this.appendChild(circle);
        });
    });
}

// Particles System
function initParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 50; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.top = Math.random() * 100 + 'vh';
        p.style.animationDuration = (Math.random() * 10 + 5) + 's';
        p.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(p);
    }
}

// Cursor Glow Effect
function initCursorGlow() {
    const glow = document.getElementById('cursor-glow');
    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });
}

// Render Issue Cards
function renderCards(data) {
    const grid = document.getElementById('issue-grid');
    grid.innerHTML = '';

    data.forEach(issue => {
        const card = document.createElement('div');
        card.className = 'issue-card';
        card.dataset.category = issue.category;
        card.style.setProperty('--accent-color', issue.color);

        card.innerHTML = `
            <div class="card-icon" style="color: ${issue.color}">${issue.icon}</div>
            <h3 class="card-title">${issue.title}</h3>
            <p class="card-category">${issue.category}</p>
            <div class="card-glow" style="background: radial-gradient(circle, ${issue.color}33 0%, transparent 70%)"></div>
        `;

        card.addEventListener('mousemove', (e) => handleCardTilt(e, card));
        card.addEventListener('mouseleave', () => resetCardTilt(card));
        card.addEventListener('click', () => openDetailPanel(issue));

        grid.appendChild(card);
    });
}

// 3D Card Tilt Effect
function handleCardTilt(e, card) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
}

function resetCardTilt(card) {
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
}

// Filters & Search
function initFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            const filtered = filter === 'all' ? ISSUES_DATA : ISSUES_DATA.filter(i => i.category === filter);
            renderCards(filtered);
        });
    });
}

function initSearch() {
    const input = document.getElementById('issue-search');
    input.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = ISSUES_DATA.filter(i =>
            i.title.toLowerCase().includes(query) ||
            i.category.toLowerCase().includes(query)
        );
        renderCards(filtered);
    });
}

// Holographic Panel Logic
function initPanel() {
    const panel = document.getElementById('detail-panel');
    const closeBtn = document.querySelector('.close-panel');

    closeBtn.addEventListener('click', () => {
        panel.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close on outside click (optional but good for UX)
    window.addEventListener('click', (e) => {
        if (panel.classList.contains('active') && !panel.contains(e.target) && !e.target.closest('.issue-card')) {
            panel.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

function openDetailPanel(issue) {
    const panel = document.getElementById('detail-panel');
    const content = panel.querySelector('.panel-content');

    panel.style.borderLeftColor = issue.color;

    content.innerHTML = `
        <div class="panel-header">
            <div class="issue-badge" style="background: ${issue.color}">${issue.category}</div>
            <h2 style="color: ${issue.color}">${issue.title}</h2>
        </div>
        
        <div class="panel-section">
            <h3><span class="pulse"></span> ISSUE OVERVIEW</h3>
            <p>${issue.overview}</p>
        </div>

        <div class="panel-section">
            <h3><span class="pulse"></span> ROOT CAUSE ANALYSIS</h3>
            <p>${issue.rootCause}</p>
        </div>

        <div class="panel-section">
            <h3><span class="pulse"></span> REPAIR PROTOCOL</h3>
            <ul class="repair-list">
                ${issue.steps.map(step => `<li>${step}</li>`).join('')}
            </ul>
        </div>

        <div class="panel-section diagram-box">
            <h3><span class="pulse"></span> SYSTEM VISUALIZER</h3>
            <div id="svg-diagram-container">
                ${DIAGRAMS[issue.diagram] || DIAGRAMS.motherboard}
                <div class="tooltip" id="svg-tooltip">COMPONENT INFO</div>
            </div>
        </div>

        <div class="panel-actions">
            <button class="btn-neon" onclick="alert('Diagnostic checklist initialized...')">RUN QUICK CHECKLIST</button>
        </div>
    `;

    panel.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Tooltip logic for SVGs
    const hoverables = panel.querySelectorAll('.hoverable');
    const tooltip = panel.querySelector('#svg-tooltip');

    hoverables.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            tooltip.style.opacity = '1';
            tooltip.style.left = (e.clientX - panel.getBoundingClientRect().left + 10) + 'px';
            tooltip.style.top = (e.clientY - 20) + 'px';
            tooltip.innerText = el.dataset.tip;
        });
        el.addEventListener('mouseleave', () => {
            tooltip.style.opacity = '0';
        });
    });
}
