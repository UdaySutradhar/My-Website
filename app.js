(() => {
    const GITHUB_USER = 'UdaySutradhar';
    // Optional: paste your free Cloudflare Worker / Edge Function URL for live LLM replies
    const ENGINEER_API_URL = '';

    const LIVERIES = {
        rbr: { name: 'RBR', label: 'Red Bull Racing', theme: '#060b19', chassis: 0x0d1a3a, primary: 0xdb0a40, secondary: 0xfcd700 },
        fer: { name: 'FER', label: 'Scuderia Ferrari', theme: '#0c0708', chassis: 0xa80000, primary: 0xdc0000, secondary: 0xfff200 },
        mer: { name: 'MER', label: 'Mercedes-AMG', theme: '#070c0e', chassis: 0x151e22, primary: 0x00d2be, secondary: 0xd7e2ea },
        mcl: { name: 'MCL', label: 'McLaren Papaya', theme: '#0a0b10', chassis: 0x1a1e2e, primary: 0xff8000, secondary: 0x47c7fc }
    };
    const LIVERY_ORDER = ['rbr', 'fer', 'mer', 'mcl'];

    const PROJECTS = [
        {
            pos: 'P1 // LIVE BUILD', cat: 'WEB APP', title: "Rubik's Cube Solver", repo: '',
            desc: "An interactive Rubik's Cube solving web app where you input your cube's face colors and compute a step-by-step solution.",
            img: 'images/RCS.png', link: 'https://rubiks-cube-solver-kappa.vercel.app/',
            stack: ['JavaScript', 'Algorithmic Search', 'Interactive UI', 'Vercel'],
            highlights: [
                'Visual 6-face color mapper with instant validation before solving.',
                'Step-by-step move sequence generator engineered for fast client-side execution.',
                'Responsive layout usable on phones and laptops while holding a physical cube.'
            ]
        },
        {
            pos: 'P2 // LIVE ML MODEL', cat: 'MACHINE LEARNING', title: 'Multiple Disease Predictor', repo: '',
            desc: 'A multi-disease ML prediction app trained on clinical datasets across three diagnostic workflows and deployed on Streamlit.',
            img: 'images/mdp.png', link: 'https://udaysutradhar-multiple-disease-predictor-app-om1y2h.streamlit.app/',
            stack: ['Python', 'Scikit-Learn', 'Streamlit', 'Pandas', 'NumPy'],
            highlights: [
                'Unified prediction dashboard covering Diabetes, Heart Disease, and Parkinson’s models.',
                'Serialized trained pipelines for instant real-time inference from user clinical inputs.',
                'Deployed publicly on Streamlit Cloud for zero-setup browser evaluation.'
            ]
        },
        {
            pos: 'P3 // GITHUB REPO', cat: 'REAL-TIME APP', title: 'Chatty : Realtime-Chat App', repo: 'Real-time_Chat',
            desc: 'A real-time messaging platform designed for low-latency 24/7 conversations with instant message delivery.',
            img: 'images/chatapp.png', link: 'https://github.com/UdaySutradhar/Real-time_Chat',
            stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Socket.IO'],
            highlights: [
                'Event-driven bidirectional WebSocket channels for instant message broadcast.',
                'Persistent chat history and user authentication backed by MongoDB.',
                'Clean responsive chat interface built on the MERN stack.'
            ]
        },
        {
            pos: 'P4 // GITHUB REPO', cat: 'E-COMMERCE', title: 'Uday Garments : E-commerce Website', repo: 'Uday-Garments',
            desc: "A full-stack e-commerce storefront covering men's, women's, and kids' apparel collections in one unified platform.",
            img: 'images/uday-garments.png', link: 'https://github.com/UdaySutradhar/Uday-Garments',
            stack: ['MERN Stack', 'REST APIs', 'Cart State', 'Responsive CSS'],
            highlights: [
                'Category-filtered apparel catalog spanning Men, Women, and Kids collections.',
                'Interactive cart management and dynamic product detail views.',
                'Modular component architecture designed for easy inventory expansion.'
            ]
        },
        {
            pos: 'P5 // GITHUB REPO', cat: 'SOCIAL PLATFORM', title: 'Twitter Clone', repo: 'Twitter-Clone-Website',
            desc: 'A full-featured Twitter clone supporting account creation, profile updates, image uploads, and publishing tweets.',
            img: 'images/twitter.png', link: 'https://github.com/UdaySutradhar/Twitter-Clone-Website',
            stack: ['Full-Stack Web', 'Auth Flows', 'Media Uploads', 'Feed Timeline'],
            highlights: [
                'End-to-end user accounts with customizable avatars and bio profiles.',
                'Text and image post composer rendered into a live social feed.',
                'Structured CRUD API endpoints for social interactions.'
            ]
        },
        {
            pos: 'P6 // LIVE DOMAIN', cat: 'PORTFOLIO', title: 'Personal F1 Telemetry Portfolio', repo: 'My-Website',
            desc: 'This live engineering website at udaysutradhar.in featuring Three.js 3D inspection, GitHub Race Control, and F1 telemetry.',
            img: 'images/portfolio2.png', link: 'https://udaysutradhar.in/',
            stack: ['HTML5', 'CSS3', 'Three.js', 'Canvas API', 'Web Audio API', 'GitHub API'],
            highlights: [
                'Multi-livery theme engine (Red Bull, Ferrari, Mercedes, McLaren) + DRS Overdrive.',
                'Real-time GitHub Race Control ticker, Three.js 3D car inspector, and Cmd+K palette.',
                'Responsive from 280px flip/foldable screens up to 4K ultrawide monitors.'
            ]
        }
    ];

    const SEASON_ROUNDS = [
        {
            round: 'RD 01 • 2022–2026', title: 'IIT Kharagpur — B.Tech Grid Entry',
            tag: 'ACADEMIC CHASSIS',
            desc: 'Enrolled at IIT Kharagpur in Metallurgical & Materials Engineering while building strong foundations in Python, Java, SQL, algorithms, and systems thinking.',
            tags: ['IIT Kharagpur', 'B.Tech', 'Python', 'Java', 'SQL']
        },
        {
            round: 'RD 02 • FULL-STACK', title: 'MERN & Real-Time Web Engineering',
            tag: 'WEB PADDOCK',
            desc: 'Architected end-to-end web apps including Chatty (real-time messaging), Uday Garments (e-commerce), Twitter Clone, and an algorithmic Rubik’s Cube Solver.',
            tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.IO']
        },
        {
            round: 'RD 03 • AI & SECURITY', title: 'Machine Learning, Cloud & CyberSecurity',
            tag: 'POWER UNIT',
            desc: 'Earned credentials from DeepLearning.AI / Stanford CPD (Supervised ML), AWS Robotics, HackerRank, and Simplilearn (AI, Deep Learning, Ethical Hacking & CyberSecurity) and shipped the Multiple Disease Predictor.',
            tags: ['Supervised ML', 'Deep Learning', 'AWS', 'Ethical Hacking', 'Streamlit']
        },
        {
            round: 'RD 04 • 2026 SEASON', title: 'Live Telemetry Portfolio & Services',
            tag: 'POLE POSITION',
            desc: 'Building interactive web experiences, Python/ML pipelines, and Google Analytics telemetry solutions while open to software & AI engineering roles.',
            tags: ['Full-Stack SWE', 'Python / ML', 'Google Analytics', 'udaysutradhar.in']
        }
    ];

    const CAR_SPECS = {
        aero: {
            title: 'FRONT WING // FRONTEND AERO', score: '94%',
            desc: 'Responsive interfaces engineered for zero-lag rendering across desktops, foldables, and mobile viewports.',
            tags: ['React.js', 'HTML5', 'CSS3', 'JavaScript ES6+', 'Three.js'],
            cam: { x: -3.2, y: 1.5, z: 2.3 }
        },
        cockpit: {
            title: 'COCKPIT // MERN FULL-STACK', score: '92%',
            desc: 'Real-time applications, REST APIs, authentication, and scalable backend architecture.',
            tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Socket.IO', 'SQL'],
            cam: { x: 0.2, y: 2.4, z: 2.8 }
        },
        power: {
            title: 'POWER UNIT // AI & MACHINE LEARNING', score: '89%',
            desc: 'Predictive classification models, supervised learning pipelines, and deep learning workflows.',
            tags: ['Python', 'Scikit-Learn', 'Deep Learning', 'Streamlit', 'Pandas'],
            cam: { x: 1.4, y: 1.7, z: 2.7 }
        },
        security: {
            title: 'HALO // CYBERSECURITY & ETHICAL HACKING', score: '86%',
            desc: 'Security-first engineering informed by ethical hacking fundamentals and vulnerability awareness.',
            tags: ['Ethical Hacking', 'CyberSecurity', 'Network Basics', 'Java', 'Auth'],
            cam: { x: -0.6, y: 2.0, z: -2.9 }
        },
        drs: {
            title: 'REAR WING // CLOUD, ANALYTICS & DEPLOY', score: '88%',
            desc: 'Production deployment pipelines, cloud robotics exploration, and user-behavior analytics.',
            tags: ['AWS', 'Google Analytics', 'Git & GitHub', 'Vercel', 'Web3Forms'],
            cam: { x: 3.4, y: 1.6, z: 2.2 }
        }
    };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isHomePage = Boolean(document.getElementById('home'));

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
        const cacheKey = 'uday_gh_telemetry_v1';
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

            items.push(`<span class="rc-item"><span class="rc-tag">GITHUB LIVE</span> <strong>${data.user.public_repos} PUBLIC REPOS</strong> • ${totalStars} STARS • TOP: ${topLangs || 'JS / PYTHON'}</span>`);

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
                '<span class="rc-item"><span class="rc-tag">TRACK GREEN</span> <strong>UDAY SUTRADHAR</strong> • IIT KHARAGPUR • MERN &amp; AI/ML ENGINEER</span>',
                '<span class="rc-item"><span class="rc-tag">FASTEST LAP</span> <strong>RUBIK\'S CUBE SOLVER</strong> • LIVE ON VERCEL</span>',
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
                <input type="text" id="cmd-input" placeholder="Type a command (livery, projects, cv, drs, engineer)..." autocomplete="off">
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
            { icon: 'bx-calendar', label: 'View Season Calendar Timeline', kbd: 'GP', run: () => goToSection('#season') },
            { icon: 'bx-certification', label: 'Jump to Expertise & Credentials', kbd: 'S3', run: () => goToSection('#expertise') },
            { icon: 'bx-wrench', label: 'Jump to Pit Crew Services', kbd: 'S4', run: () => goToSection('#services') },
            { icon: 'bx-list-ol', label: 'Jump to Projects Timing Tower', kbd: 'S5', run: () => goToSection('#portfolio') },
            { icon: 'bx-radio', label: 'Jump to Pit Wall Contact Radio', kbd: 'S6', run: () => goToSection('#contact') },
            { icon: 'bx-download', label: 'Download CV (Software Resume PDF)', kbd: 'PDF', run: () => { window.open('myresume_udaysutradhar_software.pdf', '_blank'); } },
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
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            cmdSelected = (cmdSelected + 1) % filteredCmds.length;
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            cmdSelected = (cmdSelected - 1 + filteredCmds.length) % filteredCmds.length;
        } else if (e.key === 'Enter') {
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
            <div class="eng-msg bot">Copy that, radio check loud and clear! Ask me about Uday's tech stack, IIT Kharagpur background, projects, CV, or services.</div>
        </div>
        <div class="eng-chips">
            <button type="button" class="eng-chip" data-q="What is Uday's tech stack?">Tech Stack</button>
            <button type="button" class="eng-chip" data-q="Show me top projects">Projects</button>
            <button type="button" class="eng-chip" data-q="Where does Uday study?">IIT KGP</button>
            <button type="button" class="eng-chip" data-q="How can I hire or download CV?">CV &amp; Hire</button>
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
        if (open) {
            playTone(840, 0.06);
            setTimeout(() => engInput.focus(), 50);
        }
    }

    engFab.addEventListener('click', () => toggleEngineer());
    engDrawer.querySelector('#eng-close').addEventListener('click', () => toggleEngineer(false));

    function localEngineerReply(q) {
        const t = q.toLowerCase();
        if (/(cv|resume|download|pdf)/.test(t)) {
            return 'Copy that — pulling telemetry packet now. You can <a href="myresume_udaysutradhar_software.pdf" download>download Uday\'s Software CV (PDF)</a> directly.';
        }
        if (/(project|build|cube|chat|disease|twitter|garment|github)/.test(t)) {
            return 'Checking the Timing Tower: Uday\'s pole-position builds are <strong>Rubik\'s Cube Solver</strong> (live web app), <strong>Multiple Disease Predictor</strong> (ML on Streamlit), <strong>Chatty</strong> (real-time MERN chat), <strong>Uday Garments</strong> (e-commerce), and <strong>Twitter Clone</strong>. Check them on <a href="https://github.com/UdaySutradhar" target="_blank" rel="noopener">GitHub</a> or Sector 5.';
        }
        if (/(stack|skill|tech|mern|python|ai|ml|cyber|security|java|sql|aws)/.test(t)) {
            return 'Chassis specs confirmed: <strong>MERN Stack</strong> (MongoDB, Express, React, Node.js), <strong>Python &amp; AI/ML</strong> (Supervised ML, Deep Learning, Streamlit), <strong>Java &amp; SQL</strong>, plus <strong>CyberSecurity / Ethical Hacking</strong> and <strong>AWS Robotics</strong> credentials.';
        }
        if (/(iit|kgp|kharagpur|college|study|education|degree|about)/.test(t)) {
            return 'Driver profile: Uday Sutradhar is a 4th-Year B.Tech undergraduate at <strong>IIT Kharagpur</strong> in Metallurgical &amp; Materials Engineering, combining core engineering rigor with full-stack &amp; AI software development.';
        }
        if (/(service|book|hire|contact|email|freelance|analytics|web dev)/.test(t)) {
            return 'Box, box! Uday offers <strong>Web Development</strong>, <strong>Python Projects</strong>, and <strong>Google Analytics</strong> services. Head to <a href="page.html">Service Booking</a> or drop a direct transmission in the Contact section.';
        }
        if (/(livery|color|theme|ferrari|mercedes|mclaren|red bull|drs)/.test(t)) {
            return 'You can switch live between <strong>Red Bull (RBR)</strong>, <strong>Ferrari (FER)</strong>, <strong>Mercedes (MER)</strong>, and <strong>McLaren (MCL)</strong> using the livery button in the navbar — or hit <strong>Cmd + K</strong>!';
        }
        return 'Copy that — I\'m tracking Uday\'s full-stack MERN projects, AI/ML work, IIT Kharagpur credentials, and services. Ask about his <strong>projects</strong>, <strong>tech stack</strong>, <strong>CV</strong>, or <strong>booking a service</strong>!';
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
    // 8. SUB-PAGE BOOKING AUTO-FILL & RADIO WAVEFORM (page.html)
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
    const roles = ['a Full Stack Developer', 'an AI/ML Enthusiast', 'a CyberSecurity Enthusiast', 'an Ethical Hacking Enthusiast', 'an IITian'];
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

            // Subtle telemetry grid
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
    let focus3DPart = null;

    function selectCarPart(partKey, silent = false) {
        const data = CAR_SPECS[partKey];
        if (!data) return;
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

        // Lighting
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

        // Floor Telemetry Grid
        const grid = new THREE.GridHelper(10, 20, 0x38528a, 0x162447);
        grid.position.y = -0.36;
        scene.add(grid);

        // Build Low-Poly F1 Car Group
        const carGroup = new THREE.Group();
        scene.add(carGroup);

        const liv = LIVERIES[currentLivery];
        const chassisMat = new THREE.MeshStandardMaterial({ color: liv.chassis, metalness: 0.45, roughness: 0.45 });
        const primaryMat = new THREE.MeshStandardMaterial({ color: liv.primary, metalness: 0.35, roughness: 0.38 });
        const secondaryMat = new THREE.MeshStandardMaterial({ color: liv.secondary, metalness: 0.3, roughness: 0.32 });
        const carbonMat = new THREE.MeshStandardMaterial({ color: 0x0d1018, metalness: 0.2, roughness: 0.7 });
        const tyreMat = new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.85 });

        // Monocoque & Nosecone
        const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.34, 0.72), chassisMat);
        body.position.set(0.1, 0.08, 0);
        carGroup.add(body);

        const nose = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.2, 0.36), chassisMat);
        nose.position.set(-1.6, 0.0, 0);
        carGroup.add(nose);

        const noseTip = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.32), secondaryMat);
        noseTip.position.set(-2.15, -0.02, 0);
        carGroup.add(noseTip);

        // Front Wing
        const fw = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 1.68), primaryMat);
        fw.position.set(-2.22, -0.14, 0);
        carGroup.add(fw);
        [-0.84, 0.84].forEach(z => {
            const ep = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.05), chassisMat);
            ep.position.set(-2.2, -0.06, z);
            carGroup.add(ep);
        });

        // Sidepods + Engine Cover + Halo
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

        // Rear Wing + Rain Light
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

        // 4 Wheels + Sidewall Rings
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

        // Interactive 3D Hotspot Spheres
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
                new THREE.MeshBasicMaterial({ color: part === 'aero' ? liv.primary : liv.secondary })
            );
            m.position.set(x, y, z);
            m.userData.part = part;
            carGroup.add(m);
            hotspotMeshes.push(m);
        });

        let targetRotY = 0.55;
        let currentRotY = 0.55;
        let isDragging = false;
        let lastX = 0;

        focus3DPart = partKey => {
            const angles = { aero: -0.65, cockpit: 0.35, power: 0.9, security: 2.3, drs: 2.85 };
            targetRotY = angles[partKey] ?? 0.55;
            hotspotMeshes.forEach(m => {
                const active = m.userData.part === partKey;
                m.material.color.setHex(active ? LIVERIES[currentLivery].primary : LIVERIES[currentLivery].secondary);
                m.scale.setScalar(active ? 1.35 : 0.95);
            });
        };

        onLiveryUpdate = newLiv => {
            chassisMat.color.setHex(newLiv.chassis);
            primaryMat.color.setHex(newLiv.primary);
            secondaryMat.color.setHex(newLiv.secondary);
            rimLight.color.setHex(newLiv.primary);
            accentLight.color.setHex(newLiv.secondary);
        };

        // Drag-to-Orbit + Click Raycast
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

        // Pause offscreen for 60fps battery & foldable performance
        let inViewport = true;
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(entries => {
                inViewport = entries[0].isIntersecting;
            }, { threshold: 0.05 }).observe(canvas3d);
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
    const monPos = document.getElementById('mon-pos');
    const monCat = document.getElementById('mon-cat');
    const monImg = document.getElementById('mon-img');
    const monTitle = document.getElementById('mon-title');
    const monDesc = document.getElementById('mon-desc');
    const monLink = document.getElementById('mon-link');

    towerRows.forEach(row => {
        row.addEventListener('click', () => {
            activeProjectIndex = Number(row.dataset.index);
            const p = PROJECTS[activeProjectIndex];
            if (!p) return;
            towerRows.forEach(r => { r.classList.toggle('active', r === row); r.setAttribute('aria-selected', String(r === row)); });
            monPos.textContent = p.pos;
            monCat.textContent = p.cat;
            monImg.src = p.img;
            monImg.alt = p.title + ' preview';
            monTitle.textContent = p.title;
            monDesc.textContent = p.desc;
            monLink.href = p.link;
            playTone(740, 0.05);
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

    // Setup Sheet Modal
    const setupModal = document.getElementById('setup-modal');
    function openSetupSheet(idx) {
        const p = PROJECTS[idx];
        if (!p || !setupModal) return;
        const gh = p.repo ? repoMap[p.repo.toLowerCase()] : null;
        document.getElementById('setup-pos').textContent = p.pos;
        document.getElementById('setup-title').textContent = p.title;
        document.getElementById('setup-desc').textContent = p.desc;
        document.getElementById('setup-lang').textContent = (gh && gh.language) ? gh.language : p.stack[0];
        document.getElementById('setup-stars').textContent = gh ? `${gh.stargazers_count} ★ / ${gh.forks_count} FORKS` : 'VERIFIED LIVE';
        document.getElementById('setup-updated').textContent = (gh && gh.updated_at) ? new Date(gh.updated_at).toLocaleDateString() : 'ACTIVE 2026';
        document.getElementById('setup-stack').innerHTML = p.stack.map(s => `<span>${s}</span>`).join('');
        document.getElementById('setup-highlights').innerHTML = p.highlights.map(h => `<li>${h}</li>`).join('');
        document.getElementById('setup-launch').href = p.link;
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
        home: 'S1 • GRID', about: 'S2 • 3D SPEC', season: 'GP • CALENDAR',
        expertise: 'S3 • LICENSE', services: 'S4 • PIT CREW', portfolio: 'S5 • PROJECTS', contact: 'S6 • RADIO'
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

    // Scroll Reveal
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !prefersReduced) {
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target); } });
        }, { threshold: 0.1 });
        revealEls.forEach(el => obs.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('in-view'));
    }
})();
