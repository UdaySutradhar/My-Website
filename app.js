(() => {
    const GITHUB_USER = 'UdaySutradhar';
    const CONTACT_EMAIL = 'sutradharuday4@gmail.com';
    // Optional: paste a Cloudflare Worker / Edge Function URL for live LLM replies
    const ENGINEER_API_URL = '';

    const LIVERIES = {
        rbr: { name: 'RBR', label: 'Red Bull Racing', theme: '#060b19', chassis: 0x0d1a3a, primary: 0xdb0a40, secondary: 0xfcd700 },
        fer: { name: 'FER', label: 'Scuderia Ferrari', theme: '#0c0708', chassis: 0xa80000, primary: 0xdc0000, secondary: 0xfff200 },
        mer: { name: 'MER', label: 'Mercedes-AMG', theme: '#070c0e', chassis: 0x151e22, primary: 0x00d2be, secondary: 0xd7e2ea },
        mcl: { name: 'MCL', label: 'McLaren Papaya', theme: '#0a0b10', chassis: 0x1a1e2e, primary: 0xff8000, secondary: 0x47c7fc }
    };
    const LIVERY_ORDER = ['rbr', 'fer', 'mer', 'mcl'];

    // Minimal dark SVG fallback if a thumbnail image hasn't been uploaded yet
    const FALLBACK_IMG = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
            <rect width="800" height="450" fill="#070e21"/>
            <path d="M0 150 H800 M0 300 H800 M200 0 V450 M400 0 V450 M600 0 V450" stroke="rgba(148,174,224,0.12)" stroke-width="1"/>
            <path d="M60 320 Q200 120 380 260 T740 140" fill="none" stroke="#db0a40" stroke-width="5"/>
            <path d="M60 350 Q240 200 420 290 T740 190" fill="none" stroke="#fcd700" stroke-width="3" stroke-dasharray="10 8"/>
            <text x="400" y="405" text-anchor="middle" fill="#9eb0d1" font-family="monospace" font-size="22" letter-spacing="4">TELEMETRY PREVIEW</text>
        </svg>`
    );

    const PROJECTS = [
        {
            pos: 'P1 // MARCH 2026', cat: 'DATA PIPELINE', title: 'F1 Telemetry Analytics Dashboard', repo: 'F1_telemetry_dashboard',
            desc: 'Lap-by-lap and sector-by-sector performance comparison across speed, throttle, brake, gear, tyre temperature, and G-force powered by a Python Pandas/NumPy pipeline and a Node.js/Express REST API.',
            img: 'images/f1-telemetry.png', link: 'https://github.com/UdaySutradhar/F1_telemetry_dashboard',
            ctaLabel: 'View Repo', ctaIcon: 'bxl-github',
            stack: ['React.js', 'Node.js', 'Express.js', 'Python', 'Pandas', 'NumPy', 'Chart.js'],
            highlights: [
                'Engineered a Python data pipeline using Pandas and NumPy to parse and clean raw Formula 1 telemetry streams.',
                'Built lap-by-lap and sector-by-sector aggregated visualizations for speed, throttle, brake, gear, tyre temperature, and G-force.',
                'Designed a Node.js and Express REST API layer for responsive on-demand delivery of large telemetry datasets across sessions.'
            ]
        },
        {
            pos: 'P2 // APRIL 2026', cat: 'REAL-TIME UDP', title: 'Live AI Driving Coach', repo: 'F1_AI_DRIVING_COACH',
            desc: 'Real-time Python telemetry engine that ingests live UDP packets from F1 game/simulator sessions and delivers instant hands-free voice coaching via text-to-speech against reference laps.',
            img: 'images/ai-coach.png', link: 'https://github.com/UdaySutradhar/F1_AI_DRIVING_COACH',
            ctaLabel: 'View Repo', ctaIcon: 'bxl-github',
            stack: ['Python', 'UDP Telemetry', 'Rules / ML Engine', 'Text-to-Speech'],
            highlights: [
                'Parses live UDP telemetry packets continuously during active sessions for speed, throttle, brake, steering, and gear values.',
                'Implements a rules-based analysis engine comparing live braking and throttle points against reference lap telemetry.',
                'Outputs hands-free instant voice cues via text-to-speech without breaking driver focus on track.'
            ]
        },
        {
            pos: 'P3 // MAY 2025', cat: 'REAL-TIME APP', title: 'Chatty : Real-Time Chat App', repo: 'Real-time_Chat',
            desc: 'Full-stack WebSocket messaging platform with typing indicators, notifications, JWT auth, MongoDB persistence, load-distribution design, Docker Compose containerization, and AWS EC2 deployment.',
            img: 'images/chatapp.png', link: 'https://github.com/UdaySutradhar/Real-time_Chat',
            ctaLabel: 'View Code', ctaIcon: 'bxl-github',
            stack: ['React.js', 'Node.js', 'Express.js', 'Socket.io', 'MongoDB', 'JWT', 'Docker', 'AWS EC2'],
            highlights: [
                'Implemented secure real-time messaging with typing indicators, notifications, and concurrent multi-user sessions on Socket.io with JWT auth.',
                'Architected a scalable Node.js and Express service applying system design principles for load distribution and persistent MongoDB chat history.',
                'Containerized frontend, backend, and MongoDB using Docker and docker-compose and deployed publicly to AWS EC2.'
            ]
        },
        {
            pos: 'P4 // LIVE BUILD', cat: 'WEB APP', title: "Rubik's Cube Solver", repo: '',
            desc: "An interactive Rubik's Cube solving web app where you input your cube's face colors and compute a step-by-step solution.",
            img: 'images/RCS.png', link: 'https://rubiks-cube-solver-kappa.vercel.app/',
            ctaLabel: 'Launch Live', ctaIcon: 'bx-link-external',
            stack: ['JavaScript', 'Algorithmic Search', 'Interactive UI', 'Vercel'],
            highlights: [
                'Visual 6-face color mapper with instant validation before solving.',
                'Step-by-step move sequence generator engineered for fast client-side execution.',
                'Responsive layout usable on phones and laptops while holding a physical cube.'
            ]
        },
        {
            pos: 'P5 // LIVE ML MODEL', cat: 'MACHINE LEARNING', title: 'Multiple Disease Predictor', repo: '',
            desc: 'A multi-disease ML prediction app trained on clinical datasets across three diagnostic workflows and deployed on Streamlit Cloud.',
            img: 'images/mdp.png', link: 'https://udaysutradhar-multiple-disease-predictor-app-om1y2h.streamlit.app/',
            ctaLabel: 'Launch Live', ctaIcon: 'bx-link-external',
            stack: ['Python', 'Scikit-Learn', 'Streamlit', 'Pandas', 'NumPy'],
            highlights: [
                'Unified prediction dashboard spanning three trained disease classification pipelines.',
                'Serialized models for fast real-time inference from user clinical inputs.',
                'Deployed publicly on Streamlit Cloud for zero-setup browser evaluation.'
            ]
        },
        {
            pos: 'P6 // GITHUB REPO', cat: 'E-COMMERCE', title: 'Uday Garments : E-commerce Website', repo: 'Uday-Garments',
            desc: "A full-stack e-commerce storefront covering men's, women's, and kids' apparel collections in one unified platform.",
            img: 'images/uday-garments.png', link: 'https://github.com/UdaySutradhar/Uday-Garments',
            ctaLabel: 'View Code', ctaIcon: 'bxl-github',
            stack: ['MERN Stack', 'REST APIs', 'Cart State', 'Responsive CSS'],
            highlights: [
                'Category-filtered apparel catalog spanning Men, Women, and Kids collections.',
                'Interactive cart management and dynamic product detail views.',
                'Modular component architecture designed for easy inventory expansion.'
            ]
        },
        {
            pos: 'P7 // LIVE DOMAIN', cat: 'PORTFOLIO', title: 'Personal F1 Telemetry Portfolio', repo: 'My-Website',
            desc: 'This live engineering site at udaysutradhar.in featuring Three.js 3D inspection, GitHub Race Control, multi-team liveries, and live F1 telemetry.',
            img: 'images/portfolio2.png', link: 'https://udaysutradhar.in/',
            ctaLabel: 'Live Site', ctaIcon: 'bx-link-external',
            stack: ['HTML5', 'CSS3', 'Three.js', 'Canvas API', 'Web Audio API', 'GitHub API'],
            highlights: [
                'Multi-livery theme engine (Red Bull, Ferrari, Mercedes, McLaren) with DRS Overdrive.',
                'Real-time GitHub Race Control ticker, Three.js 3D chassis inspector, and Cmd+K palette.',
                'Responsive from 280px flip/foldable screens up to 4K ultrawide monitors.'
            ]
        }
    ];

    const SEASON_ROUNDS = [
        {
            round: 'RD 01 • 2022–2026', title: 'Indian Institute of Technology Kharagpur — B.Tech. (Hons.)',
            tag: 'EDUCATION & AWARDS',
            desc: 'Graduated in Metallurgical and Materials Engineering. Recipient of the WBJEE 2022 Academic Excellence Award from the Government of West Bengal. Earlier completed Class XII (85.2%, 2021) at Sarada Vidya Mandir, Raiganj.',
            tags: ['IIT Kharagpur', 'B.Tech. (Hons.)', 'WBJEE 2022 Award', 'Class XII: 85.2%']
        },
        {
            round: 'RD 02 • AUG–OCT 2023', title: 'Head of Web Development — CLUMOSS (Remote)',
            tag: 'LEADERSHIP',
            desc: 'Onboarded and mentored 100+ interns through HTML, CSS, JavaScript, and GitHub Pages deployment so each independently shipped a live portfolio site. Designed a standardized 4-project curriculum adopted across future cohorts and led ongoing development of the official company website.',
            tags: ['100+ Interns Mentored', 'HTML / CSS / JS', 'Curriculum Design', 'GitHub Pages']
        },
        {
            round: 'RD 03 • APR–JUN 2025', title: 'Software Engineer Intern — ELiteTech Intern (Remote)',
            tag: 'FULL-STACK DELIVERY',
            desc: 'Delivered 4 distinct applications end-to-end from scratch: a JS quiz app, a WebSocket chat app, a portfolio site, and a multi-page React e-learning platform featuring reusable, accessible UI components with instant-feedback progress tracking.',
            tags: ['4 Apps Shipped', 'React.js', 'WebSockets', 'Accessible UI']
        },
        {
            round: 'RD 04 • SEP–NOV 2025', title: 'Software Engineer Intern (Front-End) — Tryp.com (Remote)',
            tag: 'PRODUCTION ENGINEERING',
            desc: 'Improved reliability on a live travel booking platform by debugging React and TypeScript defects. Shipped 5+ features from design specs to production with reduced bundle size and faster render-pipeline execution, maintaining a clean main branch via structured PR code reviews (screenshots & lint diffs) in CI.',
            tags: ['React.js', 'TypeScript', '5+ Features', 'Bundle Optimization', 'CI Code Reviews']
        }
    ];

    const CAR_SPECS = {
        aero: {
            title: 'FRONT WING // LANGUAGES & FRONTEND', score: '95%',
            desc: 'Production React & TypeScript interfaces tuned for bundle efficiency, smooth rendering, and zero-lag responsiveness across every screen size.',
            tags: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Chakra UI', 'Chart.js']
        },
        cockpit: {
            title: 'COCKPIT // BACKEND & REAL-TIME', score: '93%',
            desc: 'REST APIs, JWT authentication, and bidirectional WebSocket architectures engineered for concurrent multi-user sessions.',
            tags: ['Node.js', 'Express.js', 'Django', 'Socket.io', 'WebSockets', 'REST APIs', 'JWT Auth']
        },
        power: {
            title: 'POWER UNIT // PYTHON, DATA & TELEMETRY', score: '92%',
            desc: 'High-frequency UDP telemetry parsing, Pandas/NumPy cleaning pipelines, and algorithms built in Python, C, and C++.',
            tags: ['Python', 'Pandas', 'NumPy', 'UDP Telemetry', 'C', 'C++', 'DSA']
        },
        security: {
            title: 'HALO // DATABASES & SYSTEM DESIGN', score: '90%',
            desc: 'Relational and document data modeling backed by OOP, concurrency fundamentals, and load-aware system design.',
            tags: ['PostgreSQL', 'MongoDB', 'SQL', 'System Design', 'OOP', 'Concurrency & Scalability']
        },
        drs: {
            title: 'REAR WING // DEVOPS, CLOUD & HARDWARE', score: '89%',
            desc: 'Containerized multi-service deployments on AWS EC2, CI/CD workflows, version control, and hardware prototyping tools.',
            tags: ['Docker', 'AWS (EC2)', 'GitHub Actions (CI/CD)', 'Git', 'GitHub Pages', 'Figma', 'Fusion360', 'Arduino']
        }
    };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isHomePage = Boolean(document.getElementById('home'));

    // Measure live header height so scroll-padding & hero top offset stay exact at any viewport
    const siteHeader = document.getElementById('site-header') || document.querySelector('.header');
    function syncHeaderHeight() {
        if (!siteHeader) return;
        const h = Math.ceil(siteHeader.getBoundingClientRect().height);
        if (h > 40) document.documentElement.style.setProperty('--header-h', `${h}px`);
    }
    syncHeaderHeight();
    window.addEventListener('resize', syncHeaderHeight);
    if ('ResizeObserver' in window && siteHeader) new ResizeObserver(syncHeaderHeight).observe(siteHeader);

    // Attach image fallback to all project preview images
    document.querySelectorAll('.monitor-img-wrap img, .project-thumb img').forEach(img => {
        img.addEventListener('error', () => {
            if (img.src !== FALLBACK_IMG) img.src = FALLBACK_IMG;
        });
    });

    // =========================================================
    // 1. WEB AUDIO SYNTH (GEAR SHIFTS, REV SWEEPS & UI TICKS)
    // =========================================================
    let audioEnabled = false;
    let audioCtx = null;

    function getAudioCtx() {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        return audioCtx;
    }

    function playTone(freq = 540, duration = 0.07, type = 'sine', gainVal = 0.055) {
        if (!audioEnabled) return;
        try {
            const ctx = getAudioCtx();
            if (!ctx) return;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            gain.gain.setValueAtTime(gainVal, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + duration);
        } catch (_) {}
    }

    function playGearShift(gearNum, isUpshift = true) {
        if (!audioEnabled) return;
        try {
            const ctx = getAudioCtx();
            if (!ctx) return;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const base = 150 + gearNum * 42;
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(isUpshift ? base * 0.85 : base * 1.15, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(isUpshift ? base * 1.35 : base * 0.78, ctx.currentTime + 0.09);
            gain.gain.setValueAtTime(0.032, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.11);
        } catch (_) {}
    }

    const audioBtn = document.getElementById('audio-btn');
    const audioIcon = document.getElementById('audio-icon');
    function toggleAudio() {
        audioEnabled = !audioEnabled;
        if (audioBtn) {
            audioBtn.setAttribute('aria-pressed', String(audioEnabled));
            audioBtn.classList.toggle('active', audioEnabled);
        }
        if (audioIcon) audioIcon.className = audioEnabled ? 'bx bx-volume-full' : 'bx bx-volume-mute';
        if (audioEnabled) playTone(880, 0.1, 'triangle', 0.07);
    }
    if (audioBtn) audioBtn.addEventListener('click', toggleAudio);

    // =========================================================
    // 2. MULTI-TEAM LIVERY SWITCHER (PERSISTED ACROSS ALL PAGES)
    // =========================================================
    let currentLivery = localStorage.getItem('uday_f1_livery') || 'rbr';
    if (!LIVERIES[currentLivery]) currentLivery = 'rbr';
    let onLiveryUpdate = null;

    function applyLivery(key, silent = false) {
        if (!LIVERIES[key]) return;
        currentLivery = key;
        document.documentElement.setAttribute('data-livery', key);
        localStorage.setItem('uday_f1_livery', key);
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) metaTheme.setAttribute('content', LIVERIES[key].theme);
        const label = document.getElementById('livery-label');
        if (label) label.textContent = LIVERIES[key].name;
        if (typeof onLiveryUpdate === 'function') onLiveryUpdate(LIVERIES[key]);
        if (!silent) playTone(760, 0.07, 'triangle', 0.05);
    }
    applyLivery(currentLivery, true);

    const liveryBtn = document.getElementById('livery-btn');
    if (liveryBtn) {
        liveryBtn.addEventListener('click', () => {
            const next = LIVERY_ORDER[(LIVERY_ORDER.indexOf(currentLivery) + 1) % LIVERY_ORDER.length];
            applyLivery(next);
        });
    }

    // =========================================================
    // 3. DRS OVERDRIVE & MOBILE DRAWER
    // =========================================================
    const drsBtn = document.getElementById('drs-btn');
    function toggleDRS() {
        const active = document.body.classList.toggle('drs-active');
        if (drsBtn) {
            drsBtn.classList.toggle('active', active);
            drsBtn.setAttribute('aria-pressed', String(active));
        }
        playTone(active ? 1040 : 420, 0.11, 'sawtooth', 0.05);
    }
    if (drsBtn) drsBtn.addEventListener('click', toggleDRS);

    const menuBtn = document.getElementById('menu-icon');
    const navbar = document.getElementById('navbar');
    if (menuBtn && navbar) {
        const menuIconI = menuBtn.querySelector('i');
        const closeMenu = () => {
            navbar.classList.remove('open');
            menuBtn.setAttribute('aria-expanded', 'false');
            if (menuIconI) menuIconI.className = 'bx bx-menu';
        };
        menuBtn.addEventListener('click', () => {
            const open = navbar.classList.toggle('open');
            menuBtn.setAttribute('aria-expanded', String(open));
            if (menuIconI) menuIconI.className = open ? 'bx bx-x' : 'bx bx-menu';
            playTone(620, 0.05);
        });
        navbar.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
    }

    // Copy Email Helper
    function copyEmail(triggerEl) {
        const done = () => {
            playTone(880, 0.08, 'triangle', 0.05);
            if (triggerEl) {
                const span = triggerEl.querySelector('span');
                const old = span ? span.textContent : '';
                if (span) span.textContent = 'Copied!';
                setTimeout(() => { if (span) span.textContent = old; }, 1800);
            }
        };
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(CONTACT_EMAIL).then(done).catch(() => {});
        } else {
            const ta = document.createElement('textarea');
            ta.value = CONTACT_EMAIL;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); done(); } catch (_) {}
            document.body.removeChild(ta);
        }
    }
    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) copyEmailBtn.addEventListener('click', () => copyEmail(copyEmailBtn));

    // =========================================================
    // 4. DYNAMIC BROWSER TAB STATUS
    // =========================================================
    const baseTitle = document.title;
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            document.title = '🟡 SAFETY CAR | Come back to Uday.F1';
        } else {
            document.title = '🟢 TRACK LIVE | Uday Sutradhar';
            setTimeout(() => { if (!document.hidden) document.title = baseTitle; }, 2400);
        }
    });

    // =========================================================
    // 5. LIVE GITHUB "RACE CONTROL" TICKER + REPO METRICS
    // =========================================================
    const repoMap = {};
    async function loadGitHubTelemetry() {
        const cacheKey = 'uday_gh_telemetry_v3';
        let data = null;
        try {
            const cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
            if (cached && Date.now() - cached.ts < 600000) data = cached;
        } catch (_) {}

        if (!data) {
            try {
                const [uRes, rRes, eRes] = await Promise.all([
                    fetch(`https://api.github.com/users/${GITHUB_USER}`),
                    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`),
                    fetch(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=10`)
                ]);
                if (uRes.ok && rRes.ok) {
                    data = {
                        ts: Date.now(),
                        user: await uRes.json(),
                        repos: await rRes.json(),
                        events: eRes.ok ? await eRes.json() : []
                    };
                    sessionStorage.setItem(cacheKey, JSON.stringify(data));
                }
            } catch (_) {}
        }

        const items = [];
        if (data && Array.isArray(data.repos)) {
            let totalStars = 0;
            const langs = {};
            data.repos.forEach(r => {
                totalStars += r.stargazers_count || 0;
                if (r.language) langs[r.language] = (langs[r.language] || 0) + 1;
                repoMap[r.name.toLowerCase()] = r;
            });
            const topLangs = Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]).join(' / ');
            const ghStat = document.getElementById('gh-repo-stat');
            if (ghStat) ghStat.textContent = `${data.user.public_repos} REPOS • ${totalStars}★`;

            items.push(`<span class="rc-item"><span class="rc-tag">GITHUB LIVE</span> <strong>${data.user.public_repos} PUBLIC REPOS</strong> • ${totalStars} STARS • TOP: ${topLangs || 'PYTHON / TS'}</span>`);

            (data.events || []).slice(0, 5).forEach(ev => {
                const repoShort = (ev.repo && ev.repo.name) ? ev.repo.name.replace(`${GITHUB_USER}/`, '') : 'repo';
                if (ev.type === 'PushEvent') {
                    const count = (ev.payload && ev.payload.commits) ? ev.payload.commits.length : 1;
                    items.push(`<span class="rc-item"><span class="rc-tag">PUSH</span> <strong>${repoShort}</strong> • ${count} commit${count > 1 ? 's' : ''} pushed</span>`);
                } else if (ev.type === 'CreateEvent') {
                    items.push(`<span class="rc-item"><span class="rc-tag">DEPLOY</span> New branch/repo on <strong>${repoShort}</strong></span>`);
                }
            });
        }

        if (items.length < 3) {
            items.push(
                '<span class="rc-item"><span class="rc-tag">TRACK GREEN</span> <strong>UDAY SUTRADHAR</strong> • IIT KHARAGPUR \'26 • SOFTWARE ENGINEER</span>',
                '<span class="rc-item"><span class="rc-tag">NEW BUILDS</span> <strong>F1_TELEMETRY_DASHBOARD</strong> &amp; <strong>F1_AI_DRIVING_COACH</strong></span>',
                '<span class="rc-item"><span class="rc-tag">PIT WALL</span> PRESS <strong>CMD + K</strong> FOR COMMAND PALETTE OR SWITCH LIVERY</span>'
            );
        }

        const rcTrack = document.getElementById('rc-track');
        if (rcTrack) rcTrack.innerHTML = items.join('') + items.join('');
    }
    loadGitHubTelemetry();

    // =========================================================
    // 6. GLOBAL PIT WALL COMMAND PALETTE (CMD+K / CTRL+K)
    // =========================================================
    function goToSection(hash) {
        if (isHomePage) {
            const el = document.querySelector(hash);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.location.href = `index.html${hash}`;
        }
    }

    const cmdModal = document.createElement('div');
    cmdModal.className = 'modal-backdrop';
    cmdModal.id = 'cmd-modal';
    cmdModal.innerHTML = `
        <div class="modal-card cmd-card rbr-stripe" role="dialog" aria-label="Pit Wall Command Palette">
            <div class="cmd-input-wrap">
                <i class="bx bx-terminal"></i>
                <input type="text" id="cmd-input" placeholder="Type a command (experience, f1, cv, email, drs, livery)..." autocomplete="off">
                <button type="button" class="modal-close" id="cmd-close" aria-label="Close">&times;</button>
            </div>
            <div class="cmd-list" id="cmd-list"></div>
        </div>
    `;
    document.body.appendChild(cmdModal);

    const cmdInput = cmdModal.querySelector('#cmd-input');
    const cmdList = cmdModal.querySelector('#cmd-list');
    let cmdSelected = 0;
    let filteredCmds = [];

    function getCommands() {
        return [
            { icon: 'bx-flag', label: 'Jump to Starting Grid (Home)', kbd: 'S1', run: () => goToSection('#home') },
            { icon: 'bx-car', label: 'Inspect 3D F1 Chassis & About', kbd: 'S2', run: () => goToSection('#about') },
            { icon: 'bx-briefcase', label: 'View Experience & Education (Tryp, ELiteTech, CLUMOSS)', kbd: 'GP', run: () => goToSection('#season') },
            { icon: 'bx-certification', label: 'Jump to Skills Matrix & Certifications', kbd: 'S3', run: () => goToSection('#expertise') },
            { icon: 'bx-wrench', label: 'Jump to Pit Crew Services', kbd: 'S4', run: () => goToSection('#services') },
            { icon: 'bx-list-ol', label: 'Jump to Projects Timing Tower (P1–P7)', kbd: 'S5', run: () => goToSection('#portfolio') },
            { icon: 'bxl-github', label: 'Open F1 Telemetry Dashboard Repo', kbd: 'P1', run: () => window.open('https://github.com/UdaySutradhar/F1_telemetry_dashboard', '_blank') },
            { icon: 'bxl-github', label: 'Open Live AI Driving Coach Repo', kbd: 'P2', run: () => window.open('https://github.com/UdaySutradhar/F1_AI_DRIVING_COACH', '_blank') },
            { icon: 'bx-radio', label: 'Jump to Contact Pit Wall Radio', kbd: 'S6', run: () => goToSection('#contact') },
            { icon: 'bx-copy', label: `Copy Direct Email (${CONTACT_EMAIL})`, kbd: 'MAIL', run: () => copyEmail(copyEmailBtn) },
            { icon: 'bx-download', label: 'Download CV (Software Resume PDF)', kbd: 'PDF', run: () => window.open('myresume_udaysutradhar_software.pdf', '_blank') },
            { icon: 'bx-bot', label: 'Open AI Race Engineer Radio', kbd: 'BOT', run: () => toggleEngineer(true) },
            { icon: 'bx-stopwatch', label: 'Play F1 Lights-Out Start Test', kbd: 'GAME', run: () => { goToSection('#home'); const tab = document.querySelector('[data-tab="reaction"]'); if (tab) tab.click(); } },
            { icon: 'bx-tachometer', label: 'Toggle DRS Overdrive Mode', kbd: 'DRS', run: toggleDRS },
            { icon: 'bx-volume-full', label: 'Toggle Telemetry & Gear-Shift Audio', kbd: 'SFX', run: toggleAudio },
            { icon: 'bx-palette', label: 'Switch Livery: Oracle Red Bull Racing', kbd: 'RBR', run: () => applyLivery('rbr') },
            { icon: 'bx-palette', label: 'Switch Livery: Scuderia Ferrari', kbd: 'FER', run: () => applyLivery('fer') },
            { icon: 'bx-palette', label: 'Switch Livery: Mercedes-AMG Petronas', kbd: 'MER', run: () => applyLivery('mer') },
            { icon: 'bx-palette', label: 'Switch Livery: McLaren Papaya', kbd: 'MCL', run: () => applyLivery('mcl') },
            { icon: 'bxl-github', label: 'Open GitHub (@UdaySutradhar)', kbd: 'EXT', run: () => window.open('https://github.com/UdaySutradhar', '_blank') },
            { icon: 'bxl-linkedin', label: 'Open LinkedIn Profile', kbd: 'EXT', run: () => window.open('https://www.linkedin.com/in/uday-sutradhar-61199321b/', '_blank') }
        ];
    }

    function renderCommands(q = '') {
        const query = q.trim().toLowerCase();
        filteredCmds = getCommands().filter(c => c.label.toLowerCase().includes(query) || c.kbd.toLowerCase().includes(query));
        cmdSelected = 0;
        cmdList.innerHTML = filteredCmds.length
            ? filteredCmds.map((c, i) => `
                <button type="button" class="cmd-item ${i === 0 ? 'selected' : ''}" data-idx="${i}">
                    <span class="cmd-item-left"><i class="bx ${c.icon}"></i><span>${c.label}</span></span>
                    <span class="cmd-kbd">${c.kbd}</span>
                </button>`).join('')
            : '<div style="padding:1rem;text-align:center;color:var(--text-muted);font-family:var(--font-mono);font-size:0.78rem;">NO TELEMETRY COMMAND FOUND</div>';

        cmdList.querySelectorAll('.cmd-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = filteredCmds[Number(btn.dataset.idx)];
                closeCmd();
                if (item) item.run();
            });
        });
    }

    function openCmd() {
        cmdModal.classList.add('open');
        cmdInput.value = '';
        renderCommands('');
        setTimeout(() => cmdInput.focus(), 40);
        playTone(720, 0.05);
    }
    function closeCmd() { cmdModal.classList.remove('open'); }

    const cmdOpenBtn = document.getElementById('cmd-btn');
    if (cmdOpenBtn) cmdOpenBtn.addEventListener('click', openCmd);
    cmdModal.querySelector('#cmd-close').addEventListener('click', closeCmd);
    cmdModal.addEventListener('click', e => { if (e.target === cmdModal) closeCmd(); });
    cmdInput.addEventListener('input', () => renderCommands(cmdInput.value));

    cmdInput.addEventListener('keydown', e => {
        if (!filteredCmds.length) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); cmdSelected = (cmdSelected + 1) % filteredCmds.length; }
        else if (e.key === 'ArrowUp') { e.preventDefault(); cmdSelected = (cmdSelected - 1 + filteredCmds.length) % filteredCmds.length; }
        else if (e.key === 'Enter') {
            e.preventDefault();
            const item = filteredCmds[cmdSelected];
            closeCmd();
            if (item) item.run();
            return;
        }
        cmdList.querySelectorAll('.cmd-item').forEach((el, idx) => el.classList.toggle('selected', idx === cmdSelected));
    });

    document.addEventListener('keydown', e => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            cmdModal.classList.contains('open') ? closeCmd() : openCmd();
        } else if (e.key === 'Escape') {
            closeCmd();
            const setupModal = document.getElementById('setup-modal');
            if (setupModal) setupModal.classList.remove('open');
            toggleEngineer(false);
        }
    });

    // =========================================================
    // 7. GLOBAL FLOATING AI RACE ENGINEER PIT-WALL BOT
    // =========================================================
    const engFab = document.createElement('button');
    engFab.type = 'button';
    engFab.className = 'engineer-fab';
    engFab.setAttribute('aria-label', 'Open AI Race Engineer Pit Wall Radio');
    engFab.innerHTML = '<i class="bx bx-headphone" style="font-size:1.25rem;"></i><span>RACE ENGINEER</span>';

    const engDrawer = document.createElement('aside');
    engDrawer.className = 'engineer-drawer rbr-stripe';
    engDrawer.setAttribute('aria-label', 'AI Race Engineer Radio');
    engDrawer.innerHTML = `
        <div class="eng-head">
            <div class="eng-head-title"><span class="live-dot"></span><span>PIT WALL // RACE ENGINEER</span></div>
            <button type="button" class="modal-close" id="eng-close" aria-label="Close">&times;</button>
        </div>
        <div class="eng-messages" id="eng-messages">
            <div class="eng-msg bot">Copy that, radio check loud and clear! Ask me about Uday's experience (Tryp.com, ELiteTech, CLUMOSS), F1 telemetry builds, stack, IIT Kharagpur degree, or CV.</div>
        </div>
        <div class="eng-chips">
            <button type="button" class="eng-chip" data-q="What is Uday's work experience?">Experience</button>
            <button type="button" class="eng-chip" data-q="Show me top projects">F1 Projects</button>
            <button type="button" class="eng-chip" data-q="What is Uday's tech stack?">Tech Stack</button>
            <button type="button" class="eng-chip" data-q="How can I contact or download CV?">CV &amp; Contact</button>
        </div>
        <form class="eng-form" id="eng-form">
            <input type="text" id="eng-input" placeholder="Radio pit wall..." autocomplete="off" required>
            <button type="submit" aria-label="Send"><i class="bx bx-send"></i></button>
        </form>
    `;
    document.body.appendChild(engFab);
    document.body.appendChild(engDrawer);

    const engMessages = engDrawer.querySelector('#eng-messages');
    const engInput = engDrawer.querySelector('#eng-input');

    function toggleEngineer(force) {
        const open = typeof force === 'boolean' ? force : !engDrawer.classList.contains('open');
        engDrawer.classList.toggle('open', open);
        if (open) { playTone(840, 0.06); setTimeout(() => engInput.focus(), 50); }
    }
    engFab.addEventListener('click', () => toggleEngineer());
    engDrawer.querySelector('#eng-close').addEventListener('click', () => toggleEngineer(false));

    function localEngineerReply(q) {
        const t = q.toLowerCase();
        if (/(cv|resume|download|pdf)/.test(t)) {
            return `Copy that — pulling telemetry packet now. <a href="myresume_udaysutradhar_software.pdf" download>Download Uday's Software Resume (PDF)</a> or email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.`;
        }
        if (/(experience|intern|work|job|tryp|elitetech|clumoss|company|mentor)/.test(t)) {
            return 'Career telemetry: <strong>Tryp.com</strong> (Front-End SWE Intern, Sep–Nov 2025 — React/TypeScript, 5+ features, bundle optimization &amp; CI PR reviews), <strong>ELiteTech Intern</strong> (SWE Intern, Apr–Jun 2025 — shipped 4 apps end-to-end), and <strong>CLUMOSS</strong> (Head of Web Development, Aug–Oct 2023 — mentored 100+ interns &amp; standardized curriculum).';
        }
        if (/(project|build|f1|telemetry|coach|udp|chat|cube|disease|garment|github)/.test(t)) {
            return 'Checking Timing Tower (P1–P7): <a href="https://github.com/UdaySutradhar/F1_telemetry_dashboard" target="_blank" rel="noopener">F1 Telemetry Analytics Dashboard</a> (React/Express/Python/Pandas/NumPy/Chart.js), <a href="https://github.com/UdaySutradhar/F1_AI_DRIVING_COACH" target="_blank" rel="noopener">Live AI Driving Coach</a> (Python/UDP Telemetry/TTS), <a href="https://github.com/UdaySutradhar/Real-time_Chat" target="_blank" rel="noopener">Chatty</a> (Socket.io/JWT/Docker/AWS EC2), <strong>Rubik\'s Cube Solver</strong>, <strong>Multiple Disease Predictor</strong>, and <strong>Uday Garments</strong>.';
        }
        if (/(stack|skill|tech|react|typescript|python|node|django|docker|aws|postgres|mongo|sql|c\+\+)/.test(t)) {
            return 'Full chassis spec: <strong>C, C++, Python, JS (ES6+), TypeScript</strong>; <strong>React, Node.js, Express, Django, Socket.io, Pandas, NumPy</strong>; <strong>PostgreSQL, MongoDB, SQL</strong>; and <strong>Docker, AWS EC2, GitHub Actions CI/CD, JWT, WebSockets, UDP Telemetry Parsing</strong>.';
        }
        if (/(iit|kgp|kharagpur|college|study|education|degree|award|wbjee|graduat)/.test(t)) {
            return 'Driver profile: Uday Sutradhar graduated from <strong>IIT Kharagpur</strong> (2022–2026) with a <strong>B.Tech. (Hons.) in Metallurgical &amp; Materials Engineering</strong>. Awarded the <strong>WBJEE 2022 Academic Excellence Award</strong> by the Government of West Bengal.';
        }
        if (/(contact|email|phone|call|hire|service|book|analytics)/.test(t)) {
            return `Direct radio line: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> • <strong>+91 8348404779</strong>. Uday is open to <strong>Software Development Engineer (SDE)</strong> roles, or you can request Web/Python/Analytics work via <a href="page.html">Service Booking</a>.`;
        }
        if (/(livery|color|theme|ferrari|mercedes|mclaren|red bull|drs)/.test(t)) {
            return 'Switch live between <strong>Red Bull (RBR)</strong>, <strong>Ferrari (FER)</strong>, <strong>Mercedes (MER)</strong>, and <strong>McLaren (MCL)</strong> in the navbar — or press <strong>Cmd + K</strong>!';
        }
        return 'Copy that — ask me about Uday\'s <strong>work experience</strong> (Tryp.com, ELiteTech, CLUMOSS), <strong>F1 telemetry projects</strong>, <strong>tech stack</strong>, <strong>IIT Kharagpur degree</strong>, or <strong>CV &amp; contact</strong>!';
    }

    async function handleEngineerQuery(text) {
        const clean = text.trim();
        if (!clean) return;
        engMessages.insertAdjacentHTML('beforeend', `<div class="eng-msg user"></div>`);
        engMessages.lastElementChild.textContent = clean;
        engMessages.scrollTop = engMessages.scrollHeight;
        playTone(620, 0.05);

        let replyHtml = localEngineerReply(clean);
        if (ENGINEER_API_URL) {
            try {
                const res = await fetch(ENGINEER_API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message: clean })
                });
                if (res.ok) {
                    const data = await res.json();
                    if (data && data.reply) replyHtml = data.reply;
                }
            } catch (_) {}
        }

        setTimeout(() => {
            engMessages.insertAdjacentHTML('beforeend', `<div class="eng-msg bot">${replyHtml}</div>`);
            engMessages.scrollTop = engMessages.scrollHeight;
            playTone(780, 0.06);
        }, 220);
    }

    engDrawer.querySelector('#eng-form').addEventListener('submit', e => {
        e.preventDefault();
        const val = engInput.value;
        engInput.value = '';
        handleEngineerQuery(val);
    });
    engDrawer.querySelectorAll('.eng-chip').forEach(chip => {
        chip.addEventListener('click', () => handleEngineerQuery(chip.dataset.q));
    });

    // =========================================================
    // 8. SUB-PAGE BOOKING AUTO-FILL & RADIO WAVEFORM
    // =========================================================
    const serviceInput = document.getElementById('service');
    if (serviceInput) {
        const quickPicks = document.querySelectorAll('.quick-pick');
        const prefill = new URLSearchParams(window.location.search).get('service');
        const syncQuickPicks = val => {
            quickPicks.forEach(b => b.classList.toggle('active', b.dataset.val.toLowerCase() === (val || '').trim().toLowerCase()));
        };
        if (prefill) { serviceInput.value = prefill; syncQuickPicks(prefill); }
        quickPicks.forEach(b => b.addEventListener('click', () => { serviceInput.value = b.dataset.val; syncQuickPicks(b.dataset.val); }));
        serviceInput.addEventListener('input', () => syncQuickPicks(serviceInput.value));
    }

    const radioWave = document.getElementById('radio-wave');
    const activeForm = document.getElementById('contact-form') || document.getElementById('service-form');
    if (activeForm && radioWave) {
        let waveTimer = null;
        activeForm.addEventListener('input', () => {
            radioWave.classList.add('active');
            clearTimeout(waveTimer);
            waveTimer = setTimeout(() => radioWave.classList.remove('active'), 900);
        });
    }

    if (!isHomePage) return;

    // =========================================================
    // 9. HOME-ONLY: 5-LIGHTS LAUNCH SEQUENCE
    // =========================================================
    const launchOverlay = document.getElementById('launch-overlay');
    const gantryPods = document.querySelectorAll('#gantry-lights .light-pod');
    const gantryStatus = document.getElementById('gantry-status');
    let launchTimers = [];

    function clearLaunchTimers() { launchTimers.forEach(clearTimeout); launchTimers = []; }
    function dismissLaunch() {
        clearLaunchTimers();
        if (launchOverlay) launchOverlay.classList.add('done');
        sessionStorage.setItem('uday_f1_launched', '1');
    }
    function runLaunchSequence() {
        if (!launchOverlay) return;
        clearLaunchTimers();
        launchOverlay.classList.remove('done');
        gantryPods.forEach(p => p.classList.remove('lit', 'go'));
        if (gantryStatus) gantryStatus.textContent = 'LIGHTS SEQUENCE';
        gantryPods.forEach((p, idx) => {
            launchTimers.push(setTimeout(() => { p.classList.add('lit'); playTone(440, 0.08, 'square', 0.05); }, 220 * (idx + 1)));
        });
        launchTimers.push(setTimeout(() => {
            gantryPods.forEach(p => { p.classList.remove('lit'); p.classList.add('go'); });
            if (gantryStatus) gantryStatus.textContent = 'LIGHTS OUT AND AWAY WE GO!';
            playTone(980, 0.24, 'triangle', 0.08);
        }, 1420));
        launchTimers.push(setTimeout(dismissLaunch, 1920));
    }

    if (prefersReduced || sessionStorage.getItem('uday_f1_launched')) {
        if (launchOverlay) launchOverlay.classList.add('done');
    } else {
        runLaunchSequence();
    }
    const skipLaunchBtn = document.getElementById('skip-launch');
    const replayLaunchBtn = document.getElementById('replay-launch-btn');
    if (skipLaunchBtn) skipLaunchBtn.addEventListener('click', dismissLaunch);
    if (replayLaunchBtn) replayLaunchBtn.addEventListener('click', runLaunchSequence);

    // =========================================================
    // 10. TYPEWRITER, HERO POD TABS & START REACTION GAME
    // =========================================================
    const roles = [
        'a Software Engineer',
        'a Full-Stack Developer',
        'a Telemetry & AI Engineer',
        'an IIT Kharagpur Graduate',
        'a Python & React Builder'
    ];
    const typedEl = document.getElementById('typed-role');
    let rIdx = 0, cIdx = 0, del = false;
    function tickTypewriter() {
        if (!typedEl) return;
        const curr = roles[rIdx];
        if (!del) {
            typedEl.textContent = curr.slice(0, ++cIdx);
            if (cIdx === curr.length) { del = true; return setTimeout(tickTypewriter, 1300); }
            setTimeout(tickTypewriter, 72);
        } else {
            typedEl.textContent = curr.slice(0, --cIdx);
            if (cIdx === 0) { del = false; rIdx = (rIdx + 1) % roles.length; return setTimeout(tickTypewriter, 250); }
            setTimeout(tickTypewriter, 44);
        }
    }
    tickTypewriter();

    const podTabs = document.querySelectorAll('.pod-tab');
    const podPanels = {
        driver: document.getElementById('panel-driver'),
        trace: document.getElementById('panel-trace'),
        reaction: document.getElementById('panel-reaction')
    };
    podTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;
            podTabs.forEach(t => { t.classList.toggle('active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
            Object.keys(podPanels).forEach(k => { if (podPanels[k]) podPanels[k].classList.toggle('active', k === target); });
            playTone(680, 0.05);
        });
    });

    const miniLights = document.querySelectorAll('#mini-lights span');
    const reactionBtn = document.getElementById('reaction-btn');
    const reactionMsg = document.getElementById('reaction-msg');
    const reactionReadout = document.getElementById('reaction-readout');
    const heroBestTime = document.getElementById('hero-best-time');
    let rState = 'idle', rTimers = [], goTimestamp = 0;
    let bestMs = Number(localStorage.getItem('uday_f1_best_ms')) || null;
    if (bestMs && heroBestTime) heroBestTime.textContent = (bestMs / 1000).toFixed(3) + 's';

    function resetMiniLights() { rTimers.forEach(clearTimeout); rTimers = []; miniLights.forEach(l => l.classList.remove('lit')); }
    if (reactionBtn) {
        reactionBtn.addEventListener('click', () => {
            if (rState === 'idle') {
                rState = 'arming';
                resetMiniLights();
                reactionReadout.textContent = 'WAIT...';
                reactionMsg.textContent = 'Hold steady! Tap immediately when the lights go out.';
                reactionBtn.textContent = 'HOLD...';
                miniLights.forEach((l, i) => rTimers.push(setTimeout(() => { l.classList.add('lit'); playTone(440, 0.07, 'square', 0.05); }, 340 * (i + 1))));
                rTimers.push(setTimeout(() => {
                    miniLights.forEach(l => l.classList.remove('lit'));
                    rState = 'go';
                    goTimestamp = performance.now();
                    reactionReadout.textContent = 'GO!';
                    reactionBtn.textContent = 'TAP NOW!';
                    playTone(980, 0.14, 'triangle', 0.07);
                }, 2050 + Math.random() * 1700));
            } else if (rState === 'arming') {
                resetMiniLights();
                rState = 'idle';
                reactionReadout.textContent = 'JUMP START!';
                reactionMsg.textContent = '5-second penalty! Reacted before lights out.';
                reactionBtn.textContent = 'RETRY START';
                playTone(180, 0.2, 'sawtooth', 0.06);
            } else if (rState === 'go') {
                const diff = Math.round(performance.now() - goTimestamp);
                rState = 'idle';
                reactionReadout.textContent = (diff / 1000).toFixed(3) + 's';
                const rank = diff < 220 ? 'F1 POLE REACTION!' : diff < 320 ? 'FRONT ROW PACE!' : 'SOLID LAUNCH!';
                reactionMsg.textContent = `${rank} (${diff} ms)`;
                reactionBtn.textContent = 'RUN AGAIN';
                playTone(760, 0.1);
                if (!bestMs || diff < bestMs) {
                    bestMs = diff;
                    localStorage.setItem('uday_f1_best_ms', String(bestMs));
                    if (heroBestTime) heroBestTime.textContent = (bestMs / 1000).toFixed(3) + 's';
                }
            }
        });
    }

    // =========================================================
    // 11. LIVE SCROLL-REACTIVE TELEMETRY TRACE CANVAS
    // =========================================================
    const traceCanvas = document.getElementById('telemetry-canvas');
    const speedHistory = new Array(64).fill(0);
    const throttleHistory = new Array(64).fill(18);
    let currentSpeed = 0;
    let currentThrottle = 20;

    function drawTelemetryTrace() {
        if (!traceCanvas) return;
        const rect = traceCanvas.parentElement.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            if (traceCanvas.width !== Math.round(rect.width * dpr)) {
                traceCanvas.width = Math.round(rect.width * dpr);
                traceCanvas.height = Math.round(rect.height * dpr);
            }
            const ctx = traceCanvas.getContext('2d');
            const w = traceCanvas.width, h = traceCanvas.height;
            ctx.clearRect(0, 0, w, h);

            ctx.strokeStyle = 'rgba(255,255,255,0.07)';
            ctx.lineWidth = 1;
            for (let i = 1; i < 4; i++) {
                ctx.beginPath(); ctx.moveTo(0, (h / 4) * i); ctx.lineTo(w, (h / 4) * i); ctx.stroke();
            }

            const cs = getComputedStyle(document.documentElement);
            const primaryColor = cs.getPropertyValue('--f1-primary').trim() || '#db0a40';
            const secondaryColor = cs.getPropertyValue('--f1-secondary').trim() || '#fcd700';

            const drawLine = (arr, maxVal, color) => {
                ctx.beginPath();
                ctx.strokeStyle = color;
                ctx.lineWidth = 2.4 * dpr;
                arr.forEach((v, idx) => {
                    const x = (idx / (arr.length - 1)) * w;
                    const y = h - 14 * dpr - (Math.min(maxVal, v) / maxVal) * (h - 28 * dpr);
                    idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
                });
                ctx.stroke();
            };

            drawLine(throttleHistory, 100, secondaryColor);
            drawLine(speedHistory, 350, primaryColor);
        }
    }

    setInterval(() => {
        currentSpeed = Math.max(0, Math.round(currentSpeed * 0.92));
        currentThrottle = Math.max(12, Math.round(currentThrottle * 0.9 + Math.sin(Date.now() / 400) * 3));
        speedHistory.push(currentSpeed); speedHistory.shift();
        throttleHistory.push(currentThrottle); throttleHistory.shift();
        if (podPanels.trace && podPanels.trace.classList.contains('active')) drawTelemetryTrace();
    }, 90);

    // =========================================================
    // 12. INTERACTIVE 3D THREE.JS F1 CHASSIS INSPECTOR
    // =========================================================
    const canvas3d = document.getElementById('f1-3d-canvas');
    const partPills = document.querySelectorAll('.part-pill');
    const specTitle = document.getElementById('spec-title');
    const specScore = document.getElementById('spec-score');
    const specDesc = document.getElementById('spec-desc');
    const specTags = document.getElementById('spec-tags');
    let activePart = 'aero';
    let focus3DPart = null;

    function selectCarPart(partKey, silent = false) {
        const data = CAR_SPECS[partKey];
        if (!data) return;
        activePart = partKey;
        partPills.forEach(p => p.classList.toggle('active', p.dataset.part === partKey));
        if (specTitle) specTitle.textContent = data.title;
        if (specScore) specScore.textContent = data.score;
        if (specDesc) specDesc.textContent = data.desc;
        if (specTags) specTags.innerHTML = data.tags.map(t => `<span>${t}</span>`).join('');
        if (typeof focus3DPart === 'function') focus3DPart(partKey);
        if (!silent) playTone(720, 0.06);
    }
    partPills.forEach(pill => pill.addEventListener('click', () => selectCarPart(pill.dataset.part)));

    function init3DChassis() {
        if (!canvas3d || typeof THREE === 'undefined') return;
        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ canvas: canvas3d, antialias: true, alpha: true });
        } catch (_) { return; }

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 100);
        camera.position.set(-3.1, 1.85, 2.7);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

        scene.add(new THREE.AmbientLight(0xffffff, 0.72));
        const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
        keyLight.position.set(4, 7, 5);
        scene.add(keyLight);
        const rimLight = new THREE.PointLight(LIVERIES[currentLivery].primary, 2.4, 12);
        rimLight.position.set(-3, 2, -2);
        scene.add(rimLight);
        const accentLight = new THREE.PointLight(LIVERIES[currentLivery].secondary, 1.8, 12);
        accentLight.position.set(3, 1.5, 2.5);
        scene.add(accentLight);

        const grid = new THREE.GridHelper(10, 20, 0x38528a, 0x162447);
        grid.position.y = -0.36;
        scene.add(grid);

        const carGroup = new THREE.Group();
        scene.add(carGroup);

        const liv = LIVERIES[currentLivery];
        const chassisMat = new THREE.MeshStandardMaterial({ color: liv.chassis, metalness: 0.45, roughness: 0.45 });
        const primaryMat = new THREE.MeshStandardMaterial({ color: liv.primary, metalness: 0.35, roughness: 0.38 });
        const secondaryMat = new THREE.MeshStandardMaterial({ color: liv.secondary, metalness: 0.3, roughness: 0.32 });
        const carbonMat = new THREE.MeshStandardMaterial({ color: 0x0d1018, metalness: 0.2, roughness: 0.7 });
        const tyreMat = new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.85 });

        const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.34, 0.72), chassisMat);
        body.position.set(0.1, 0.08, 0);
        carGroup.add(body);

        const nose = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.2, 0.36), chassisMat);
        nose.position.set(-1.6, 0.0, 0);
        carGroup.add(nose);

        const noseTip = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.32), secondaryMat);
        noseTip.position.set(-2.15, -0.02, 0);
        carGroup.add(noseTip);

        const fw = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 1.68), primaryMat);
        fw.position.set(-2.22, -0.14, 0);
        carGroup.add(fw);
        [-0.84, 0.84].forEach(z => {
            const ep = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.05), chassisMat);
            ep.position.set(-2.2, -0.06, z);
            carGroup.add(ep);
        });

        [-0.56, 0.56].forEach(z => {
            const pod = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.32, 0.44), chassisMat);
            pod.position.set(0.25, 0.04, z);
            carGroup.add(pod);
            const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 0.46), primaryMat);
            stripe.position.set(0.25, 0.1, z);
            carGroup.add(stripe);
        });

        const engineCover = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.36, 0.42), primaryMat);
        engineCover.position.set(0.68, 0.32, 0);
        carGroup.add(engineCover);

        const halo = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.035, 8, 20, Math.PI), carbonMat);
        halo.rotation.x = Math.PI / 2;
        halo.rotation.z = -Math.PI / 2;
        halo.position.set(-0.22, 0.32, 0);
        carGroup.add(halo);

        const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), secondaryMat);
        helmet.position.set(-0.1, 0.34, 0);
        carGroup.add(helmet);

        const rwMain = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 1.15), primaryMat);
        rwMain.position.set(1.85, 0.52, 0);
        carGroup.add(rwMain);
        const rwFlap = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 1.15), secondaryMat);
        rwFlap.position.set(1.94, 0.64, 0);
        rwFlap.rotation.z = 0.24;
        carGroup.add(rwFlap);
        [-0.58, 0.58].forEach(z => {
            const rep = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.56, 0.05), chassisMat);
            rep.position.set(1.86, 0.4, z);
            carGroup.add(rep);
        });

        const wheelPositions = [[-1.45, -0.08, -0.82], [-1.45, -0.08, 0.82], [1.35, -0.06, -0.86], [1.35, -0.06, 0.86]];
        wheelPositions.forEach(([x, y, z], i) => {
            const rad = i >= 2 ? 0.3 : 0.28;
            const wMesh = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, 0.34, 20), tyreMat);
            wMesh.rotation.x = Math.PI / 2;
            wMesh.position.set(x, y, z);
            carGroup.add(wMesh);
            const ring = new THREE.Mesh(new THREE.TorusGeometry(rad * 0.68, 0.025, 8, 20), primaryMat);
            ring.position.set(x, y, z + (z > 0 ? 0.175 : -0.175));
            carGroup.add(ring);
        });

        const hotspotCoords = {
            aero: [-2.2, 0.08, 0],
            cockpit: [-0.1, 0.55, 0],
            power: [0.75, 0.6, 0],
            security: [0.25, 0.25, -0.78],
            drs: [1.9, 0.78, 0]
        };
        const hotspotMeshes = [];
        Object.entries(hotspotCoords).forEach(([part, [x, y, z]]) => {
            const m = new THREE.Mesh(
                new THREE.SphereGeometry(0.11, 14, 14),
                new THREE.MeshBasicMaterial({ color: part === activePart ? liv.primary : liv.secondary })
            );
            m.position.set(x, y, z);
            m.userData.part = part;
            m.scale.setScalar(part === activePart ? 1.35 : 0.95);
            carGroup.add(m);
            hotspotMeshes.push(m);
        });

        function paintHotspots(partKey) {
            const cur = LIVERIES[currentLivery];
            hotspotMeshes.forEach(m => {
                const isAct = m.userData.part === partKey;
                m.material.color.setHex(isAct ? cur.primary : cur.secondary);
                m.scale.setScalar(isAct ? 1.35 : 0.95);
            });
        }

        let targetRotY = 0.55;
        let currentRotY = 0.55;
        let isDragging = false;
        let lastX = 0;

        focus3DPart = partKey => {
            const angles = { aero: -0.65, cockpit: 0.35, power: 0.9, security: 2.3, drs: 2.85 };
            targetRotY = angles[partKey] ?? 0.55;
            paintHotspots(partKey);
        };

        onLiveryUpdate = newLiv => {
            chassisMat.color.setHex(newLiv.chassis);
            primaryMat.color.setHex(newLiv.primary);
            secondaryMat.color.setHex(newLiv.secondary);
            rimLight.color.setHex(newLiv.primary);
            accentLight.color.setHex(newLiv.secondary);
            paintHotspots(activePart);
        };

        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2();
        let downX = 0;

        canvas3d.addEventListener('pointerdown', e => {
            isDragging = true;
            lastX = downX = e.clientX;
            canvas3d.setPointerCapture(e.pointerId);
        });
        canvas3d.addEventListener('pointermove', e => {
            if (!isDragging) return;
            targetRotY += (e.clientX - lastX) * 0.012;
            lastX = e.clientX;
        });
        canvas3d.addEventListener('pointerup', e => {
            isDragging = false;
            if (Math.abs(e.clientX - downX) < 6) {
                const rect = canvas3d.getBoundingClientRect();
                pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
                pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
                raycaster.setFromCamera(pointer, camera);
                const hits = raycaster.intersectObjects(hotspotMeshes);
                if (hits.length) selectCarPart(hits[0].object.userData.part);
            }
        });

        function resize3D() {
            const parent = canvas3d.parentElement;
            if (!parent) return;
            const w = parent.clientWidth, h = parent.clientHeight;
            if (w === 0 || h === 0) return;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
        }
        window.addEventListener('resize', resize3D);
        resize3D();

        let inViewport = true;
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(entries => { inViewport = entries[0].isIntersecting; }, { threshold: 0.05 }).observe(canvas3d);
        }

        function animate3D() {
            requestAnimationFrame(animate3D);
            if (!inViewport) return;
            if (!isDragging && !prefersReduced) targetRotY += 0.0035;
            currentRotY += (targetRotY - currentRotY) * 0.08;
            carGroup.rotation.y = currentRotY;
            camera.lookAt(0, 0.12, 0);
            renderer.render(scene, camera);
        }
        animate3D();
    }
    init3DChassis();

    // =========================================================
    // 13. SEASON CALENDAR TIMELINE INTERACTION
    // =========================================================
    const gpCards = document.querySelectorAll('.gp-card');
    const debRound = document.getElementById('debrief-round');
    const debTag = document.getElementById('debrief-tag');
    const debTitle = document.getElementById('debrief-title');
    const debDesc = document.getElementById('debrief-desc');
    const debTags = document.getElementById('debrief-tags');

    gpCards.forEach(card => {
        card.addEventListener('click', () => {
            const d = SEASON_ROUNDS[Number(card.dataset.round)];
            if (!d) return;
            gpCards.forEach(c => c.classList.toggle('active', c === card));
            if (debRound) debRound.textContent = d.round;
            if (debTag) debTag.textContent = d.tag;
            if (debTitle) debTitle.textContent = d.title;
            if (debDesc) debDesc.textContent = d.desc;
            if (debTags) debTags.innerHTML = d.tags.map(t => `<span>${t}</span>`).join('');
            playTone(690, 0.05);
        });
    });

    // =========================================================
    // 14. CERTIFICATIONS FILTER, TIMING TOWER & SETUP SHEET MODAL
    // =========================================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const certCards = document.querySelectorAll('.expertise-box');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.dataset.filter;
            filterBtns.forEach(b => b.classList.toggle('active', b === btn));
            certCards.forEach(card => card.classList.toggle('hidden', cat !== 'all' && card.dataset.cat !== cat));
            playTone(640, 0.05);
        });
    });

    let activeProjectIndex = 0;
    const towerRows = document.querySelectorAll('.tower-row');
    const towerItems = [];
    const monPos = document.getElementById('mon-pos');
    const monCat = document.getElementById('mon-cat');
    const monImg = document.getElementById('mon-img');
    const monTitle = document.getElementById('mon-title');
    const monDesc = document.getElementById('mon-desc');
    const monLink = document.getElementById('mon-link');
    const mobileTowerMq = window.matchMedia('(max-width: 1024px)');

    // Wrap each row + its inline mobile expand panel so clicking enlarges it in place
    towerRows.forEach(row => {
        const idx = Number(row.dataset.index);
        const p = PROJECTS[idx];
        if (!p) return;

        const item = document.createElement('div');
        item.className = 'tower-item' + (idx === activeProjectIndex ? ' active' : '');
        item.dataset.index = String(idx);
        item.setAttribute('role', 'none');
        row.parentNode.insertBefore(item, row);
        item.appendChild(row);

        const expand = document.createElement('div');
        expand.className = 'tower-expand';
        expand.innerHTML = `
            <div class="tower-expand-clip">
                <div class="tower-expand-inner">
                    <div class="tower-expand-meta">
                        <span class="mono-tag">${p.pos}</span>
                        <span class="live-pill">${p.cat}</span>
                    </div>
                    <div class="monitor-img-wrap">
                        <img src="${p.img}" alt="${p.title} preview" loading="lazy">
                    </div>
                    <p class="tower-expand-desc">${p.desc}</p>
                    <div class="tower-expand-actions">
                        <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                            <i class="bx ${p.ctaIcon}"></i> ${p.ctaLabel}
                        </a>
                        <button type="button" class="btn btn-outline expand-setup-btn" data-index="${idx}">
                            <i class="bx bx-spreadsheet"></i> Setup Sheet
                        </button>
                    </div>
                </div>
            </div>
        `;
        item.appendChild(expand);
        towerItems.push(item);

        const expandImg = expand.querySelector('img');
        if (expandImg) {
            expandImg.addEventListener('error', () => {
                if (expandImg.src !== FALLBACK_IMG) expandImg.src = FALLBACK_IMG;
            });
        }
        expand.querySelector('.expand-setup-btn').addEventListener('click', e => {
            e.stopPropagation();
            openSetupSheet(idx);
        });

        row.addEventListener('click', () => {
            const alreadyOpen = item.classList.contains('active');

            // On mobile, tapping the already-open project collapses it back down
            if (mobileTowerMq.matches && alreadyOpen) {
                item.classList.remove('active');
                row.classList.remove('active');
                row.setAttribute('aria-selected', 'false');
                playTone(540, 0.04);
                return;
            }

            activeProjectIndex = idx;
            towerItems.forEach(it => {
                const isAct = it === item;
                it.classList.toggle('active', isAct);
                const btn = it.querySelector('.tower-row');
                if (btn) {
                    btn.classList.toggle('active', isAct);
                    btn.setAttribute('aria-selected', String(isAct));
                }
            });

            // Keep desktop right-hand monitor synced (and ready if resized)
            if (monPos) monPos.textContent = p.pos;
            if (monCat) monCat.textContent = p.cat;
            if (monImg) { monImg.src = p.img; monImg.alt = p.title + ' preview'; }
            if (monTitle) monTitle.textContent = p.title;
            if (monDesc) monDesc.textContent = p.desc;
            if (monLink) {
                monLink.href = p.link;
                monLink.innerHTML = `<i class="bx ${p.ctaIcon}"></i> ${p.ctaLabel}`;
            }
            playTone(740, 0.05);

            // Prevent the tapped card from jumping behind the header after the previous card closes
            if (mobileTowerMq.matches) {
                setTimeout(() => {
                    const headerH = siteHeader ? siteHeader.getBoundingClientRect().height : 132;
                    const rect = item.getBoundingClientRect();
                    if (rect.top < headerH + 8 || rect.bottom > window.innerHeight - 16) {
                        item.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }, 340);
            }
        });
    });

    const viewBtns = document.querySelectorAll('.view-btn');
    const towerView = document.getElementById('projects-tower-view');
    const gridView = document.getElementById('projects-grid-view');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.dataset.view;
            viewBtns.forEach(b => b.classList.toggle('active', b === btn));
            towerView.classList.toggle('hidden', mode !== 'tower');
            gridView.classList.toggle('hidden', mode !== 'grid');
            playTone(620, 0.05);
        });
    });

    const setupModal = document.getElementById('setup-modal');
    function openSetupSheet(idx) {
        const p = PROJECTS[idx];
        if (!p || !setupModal) return;
        const gh = p.repo ? repoMap[p.repo.toLowerCase()] : null;
        document.getElementById('setup-pos').textContent = p.pos;
        document.getElementById('setup-title').textContent = p.title;
        document.getElementById('setup-desc').textContent = p.desc;
        document.getElementById('setup-lang').textContent = (gh && gh.language) ? gh.language : p.stack[0];
        document.getElementById('setup-stars').textContent = gh ? `${gh.stargazers_count} ★ / ${gh.forks_count} FORKS` : (p.link.includes('github.com') ? 'GITHUB REPO' : 'VERIFIED LIVE');
        document.getElementById('setup-updated').textContent = (gh && gh.updated_at) ? new Date(gh.updated_at).toLocaleDateString() : '2026 BUILD';
        document.getElementById('setup-stack').innerHTML = p.stack.map(s => `<span>${s}</span>`).join('');
        document.getElementById('setup-highlights').innerHTML = p.highlights.map(h => `<li>${h}</li>`).join('');
        const launchEl = document.getElementById('setup-launch');
        launchEl.href = p.link;
        launchEl.innerHTML = `<i class="bx ${p.ctaIcon}"></i> ${p.ctaLabel}`;
        setupModal.classList.add('open');
        playTone(800, 0.06);
    }

    const monSetupBtn = document.getElementById('mon-setup-btn');
    if (monSetupBtn) monSetupBtn.addEventListener('click', () => openSetupSheet(activeProjectIndex));
    document.querySelectorAll('.open-setup-btn').forEach(btn => {
        btn.addEventListener('click', () => openSetupSheet(Number(btn.dataset.index)));
    });
    if (setupModal) {
        setupModal.querySelector('#setup-close').addEventListener('click', () => setupModal.classList.remove('open'));
        setupModal.addEventListener('click', e => { if (e.target === setupModal) setupModal.classList.remove('open'); });
    }

    // =========================================================
    // 15. SCROLL TELEMETRY HUD, GEAR-SHIFT AUDIO & MINIMAP
    // =========================================================
    const hudSpeed = document.getElementById('hud-speed');
    const hudGear = document.getElementById('hud-gear');
    const hudSector = document.getElementById('hud-sector');
    const hudProgress = document.getElementById('hud-progress');
    const rpmLeds = document.querySelectorAll('#rpm-bar span');
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('#navbar a');
    const minimapLinks = document.querySelectorAll('.minimap-links a');
    const trackPath = document.getElementById('track-path');
    const trackProgress = document.getElementById('track-progress');
    const trackCar = document.getElementById('track-car');

    let pathLength = 0;
    if (trackPath) {
        pathLength = trackPath.getTotalLength();
        trackProgress.style.strokeDasharray = pathLength;
        trackProgress.style.strokeDashoffset = pathLength;
    }

    const sectorLabels = {
        home: 'S1 • GRID', about: 'S2 • 3D SPEC', season: 'GP • EXPERIENCE',
        expertise: 'S3 • SKILLS', services: 'S4 • PIT CREW', portfolio: 'S5 • PROJECTS', contact: 'S6 • RADIO'
    };

    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let prevGear = 0;
    let lastShiftSound = 0;

    function updateTelemetry() {
        const now = performance.now();
        const dt = Math.max(16, now - lastTime);
        const scrollY = window.scrollY;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

        const rawVel = Math.abs(scrollY - lastScrollY) / dt;
        const boost = document.body.classList.contains('drs-active') ? 1.25 : 1;
        const targetSpeed = Math.min(345, Math.round(rawVel * 195 * boost + progress * 95));
        currentSpeed = Math.round(currentSpeed * 0.65 + targetSpeed * 0.35);
        currentThrottle = Math.min(100, Math.round(18 + rawVel * 120));

        if (hudSpeed) hudSpeed.textContent = String(currentSpeed).padStart(3, '0');
        if (hudProgress) hudProgress.textContent = Math.round(progress * 100) + '%';

        const gearNum = currentSpeed < 15 ? 0 : Math.min(8, Math.ceil(currentSpeed / 42));
        if (hudGear) hudGear.textContent = gearNum === 0 ? 'N' : String(gearNum);

        if (gearNum !== prevGear && gearNum > 0 && now - lastShiftSound > 240) {
            playGearShift(gearNum, gearNum > prevGear);
            lastShiftSound = now;
        }
        prevGear = gearNum;

        const litCount = Math.min(rpmLeds.length, Math.round((currentSpeed / 335) * rpmLeds.length));
        rpmLeds.forEach((led, idx) => led.classList.toggle('on', idx < litCount));

        if (trackPath && pathLength > 0) {
            const dist = progress * pathLength;
            trackProgress.style.strokeDashoffset = pathLength - dist;
            const pt = trackPath.getPointAtLength(dist);
            trackCar.setAttribute('cx', pt.x.toFixed(1));
            trackCar.setAttribute('cy', pt.y.toFixed(1));
        }

        let activeId = 'home';
        const checkY = scrollY + 220;
        sections.forEach(sec => { if (checkY >= sec.offsetTop) activeId = sec.id; });

        if (hudSector) hudSector.textContent = sectorLabels[activeId] || 'S1 • GRID';
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + activeId));
        minimapLinks.forEach(a => a.classList.toggle('active', a.dataset.sec === activeId));

        lastScrollY = scrollY;
        lastTime = now;
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => { updateTelemetry(); ticking = false; });
            ticking = true;
        }
    }, { passive: true });
    updateTelemetry();

    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !prefersReduced) {
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target); } });
        }, { threshold: 0.08 });
        revealEls.forEach(el => obs.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('in-view'));
    }
})();
