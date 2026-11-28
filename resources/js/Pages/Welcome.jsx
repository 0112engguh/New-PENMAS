import { Link } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import {
    ClipboardList, ArrowRight, Shield, Users, CheckCircle,
    MessageSquare, Bell, Zap, Star, ChevronRight, MapPin, Camera, FileText,
    TrendingUp, Clock, Award
} from 'lucide-react';
import ApplicationLogo from '@/Components/ApplicationLogo';

/* ─── Mock data shown when no real rows ─── */
const mockRows = [
    { kode_aduan: 'ADU-2025-001', judul: 'Jalan berlubang depan SDN 02 Merdeka', status: 'selesai',   kategori: 'Infrastruktur' },
    { kode_aduan: 'ADU-2025-002', judul: 'Lampu jalan padam di RT 07 / RW 03',    status: 'diproses', kategori: 'Penerangan'   },
    { kode_aduan: 'ADU-2025-003', judul: 'Tumpukan sampah di Jl. Bougenville',    status: 'menunggu', kategori: 'Kebersihan'   },
];

const STATUS_STYLE = {
    menunggu: { dot: 'bg-yellow-400', pill: 'text-yellow-700 bg-yellow-50 border border-yellow-200' },
    diproses: { dot: 'bg-blue-500',   pill: 'text-blue-700   bg-blue-50   border border-blue-200'   },
    selesai:  { dot: 'bg-green-500',  pill: 'text-green-700  bg-green-50  border border-green-200'  },
    ditolak:  { dot: 'bg-[#E63B2E]',  pill: 'text-[#E63B2E]  bg-[#E63B2E]/10 border border-[#E63B2E]/20' },
};

/* ─── Animated counter hook ─── */
function useCounter(target, duration = 1200, started = false) {
    const [val, setVal] = useState(0);
    useEffect(() => {
        if (!started || target === 0) { setVal(target); return; }
        let start = null;
        const step = (ts) => {
            if (!start) start = ts;
            const p = Math.min((ts - start) / duration, 1);
            setVal(Math.floor(p * target));
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }, [target, started]);
    return val;
}

/* ─── Hero SVG scene ─── */
function HeroScene({ phase }) {
    return (
        <svg
            className="w-full h-full"
            viewBox="0 0 1400 700"
            preserveAspectRatio="xMidYMax slice"
            aria-label="Ilustrasi kampung dengan kantor kelurahan, pos pengaduan, dan warga"
        >
            <defs>
                <pattern id="tiles" width="8" height="9" patternUnits="userSpaceOnUse">
                    <path d="M4 0V9M0 9H8" style={{ stroke: 'var(--ink)', strokeWidth: '.9', fill: 'none' }} />
                </pattern>
                <pattern id="brick" width="14" height="22" patternUnits="userSpaceOnUse">
                    <path d="M0 11H14M7 0V11M0 11V22" style={{ stroke: 'var(--ink)', strokeWidth: '.8', fill: 'none', opacity: '.7' }} />
                </pattern>
                <pattern id="stripeRed" width="20" height="30" patternUnits="userSpaceOnUse">
                    <rect width="10" height="30" style={{ fill: 'var(--red)' }} />
                </pattern>
                <radialGradient id="glowG">
                    <stop offset="0" style={{ stopColor: 'var(--glow)' }} />
                    <stop offset="1" style={{ stopColor: 'var(--glow)', stopOpacity: 0 }} />
                </radialGradient>
                <g id="person">
                    <path className="scene-l" d="M-4 -17 L-5 0 M4 -17 L5 0" />
                    <path d="M-8 -17 Q-10 -33 -5 -38 H5 Q10 -33 8 -17 Z" style={{ fill: 'currentColor', stroke: 'var(--ink)', strokeWidth: '1.4', strokeLinejoin: 'round' }} />
                    <path className="scene-l" d="M-7 -36 L-9 -24" />
                    <circle className="scene-f" cx="0" cy="-43" r="5" />
                    <path d="M-5.2 -43.5 Q-5 -50 0 -50 Q5 -50 5.2 -43.5 Q0 -46.5 -5.2 -43.5Z" style={{ fill: 'var(--ink)' }} />
                </g>
            </defs>

            <g>
                {/* Sky */}
                <g>
                    <g className="scene-sun">
                        <circle className="scene-glow" cx="1210" cy="118" r="95" fill="url(#glowG)" />
                        <circle className="scene-f" cx="1210" cy="118" r="30" />
                    </g>
                    <g className="scene-moon">
                        <path className="scene-f" d="M1210 88 a30 30 0 1 0 0 60 a22 22 0 1 1 0 -60z" />
                    </g>
                </g>

                {/* Clouds */}
                <g transform="translate(0 80)"><g className="scene-cloud" style={{ '--dur': '130s', '--delay': '-20s' }}><g className="scene-lt"><path d="M22 0H210" /><path d="M60 12H150" /><path d="M22 0C6 0 6 -15 20 -15C27 -15 29 -8 25 -6" /></g></g></g>
                <g transform="translate(0 150)"><g className="scene-cloud" style={{ '--dur': '170s', '--delay': '-95s' }}><g className="scene-lt"><path d="M22 0H150" /><path d="M50 11H190" /><path d="M22 0C8 0 8 -13 20 -13C26 -13 28 -7 24 -5" /></g></g></g>
                <g transform="translate(0 46)"><g className="scene-cloud" style={{ '--dur': '190s', '--delay': '-140s' }}><g className="scene-lt"><path d="M22 0H120" /><path d="M40 10H190" /><path d="M22 0C8 0 8 -13 20 -13C26 -13 28 -7 24 -5" /></g></g></g>

                {/* Background hills */}
                <path className="scene-lt" style={{ opacity: '.55' }} d="M-10 340 Q80 270 170 320 T330 300 T500 320 T640 290 T800 330 T960 290 T1120 320 T1260 285 T1410 320" />

                {/* Power cables */}
                <path className="scene-lt" d="M668 246 Q330 336 -10 238" />
                <path className="scene-lt" d="M668 262 Q330 352 -10 258" />
                <path className="scene-lt" d="M703 246 Q1050 336 1410 238" />
                <path className="scene-lt" d="M703 262 Q1050 352 1410 258" />

                {/* Tree */}
                <path className="scene-f" d="M672 336 L670 500 H692 L688 336Z" />
                <g className="scene-canopy">
                    <path className="scene-f" d="M610 332 C590 312 598 280 626 280 C626 252 668 244 684 262 C700 236 744 248 740 280 C762 286 760 322 736 332 Z" />
                    <path className="scene-lt" d="M630 300 q8 -8 16 0 M660 270 q8 -8 16 0 M700 290 q8 -8 16 0 M640 320 q8 -8 16 0 M706 318 q8 -8 16 0 M668 300 q8 -8 16 0" />
                </g>

                {/* Building A: TOKO */}
                <g>
                    <polygon className="scene-f" points="22,332 348,332 304,284 66,284" />
                    <polygon style={{ fill: 'none', stroke: 'none' }} fill="url(#tiles)" points="22,332 348,332 304,284 66,284" />
                    <rect className="scene-f" x="62" y="277" width="246" height="7" rx="2" />
                    <rect className="scene-f" x="50" y="332" width="270" height="62" />
                    <rect className="scene-f scene-win" x="76" y="344" width="72" height="38" />
                    <rect className="scene-f scene-win" x="222" y="344" width="72" height="38" />
                    <rect className="scene-f" x="158" y="347" width="54" height="32" />
                    <text className="scene-sign" x="185" y="361">TOKO</text>
                    <text className="scene-sign" x="185" y="373">MAKMUR</text>
                    <polygon className="scene-f" points="38,394 332,394 324,412 46,412" />
                    <rect className="scene-f" x="50" y="412" width="270" height="88" />
                    <rect className="scene-f" x="76" y="424" width="104" height="76" />
                    <rect className="scene-f scene-win" x="206" y="436" width="92" height="64" />
                    <path className="scene-lt" d="M206 457H298M206 479H298" />
                </g>

                {/* Building B: KELURAHAN */}
                <g>
                    <polygon className="scene-f" points="346,346 652,346 604,300 394,300" />
                    <polygon className="scene-f" points="430,300 568,300 536,262 462,262" />
                    <rect className="scene-f" x="456" y="255" width="86" height="7" rx="2" />
                    <path className="scene-l" d="M499 255 V199" />
                    <g className="scene-flag">
                        <path style={{ fill: 'var(--red)', stroke: 'var(--ink)', strokeWidth: '1.2', strokeLinejoin: 'round' }} d="M499 201 h46 v10 h-46z" />
                        <path className="scene-f" d="M499 211 h46 v10 h-46z" />
                    </g>
                    <rect className="scene-f" x="360" y="346" width="284" height="6" />
                    <rect className="scene-f" x="370" y="352" width="262" height="148" />
                    <rect className="scene-f" x="452" y="357" width="96" height="22" />
                    <text className="scene-sign" x="500" y="372" style={{ fontSize: '11px' }}>KELURAHAN</text>
                    <circle className="scene-f" cx="500" cy="393" r="8" />
                    <rect className="scene-f scene-win" x="400" y="418" width="30" height="52" />
                    <rect className="scene-f scene-win" x="560" y="418" width="30" height="52" />
                    <rect className="scene-f" x="470" y="414" width="60" height="86" />
                    <path className="scene-lt" d="M500 414V500M476 424h18v30h-18z M506 424h18v30h-18z" />
                    <rect className="scene-f" x="376" y="490" width="256" height="10" />
                </g>

                {/* Building C: POS PENGADUAN */}
                <g>
                    <polygon className="scene-f" points="708,342 1042,342 996,294 754,294" />
                    <rect className="scene-f" x="750" y="287" width="250" height="7" rx="2" />
                    <path className="scene-l" d="M1000 294 V258" />
                    <path style={{ fill: 'var(--red)', stroke: 'var(--ink)', strokeWidth: '1.2', strokeLinejoin: 'round' }} d="M1000 259 h26 v6 h-26z" />
                    <path className="scene-f" d="M1000 265 h26 v6 h-26z" />
                    <rect className="scene-f" x="716" y="342" width="318" height="6" />
                    <rect className="scene-f" x="728" y="348" width="298" height="152" />
                    <rect className="scene-f" x="770" y="356" width="214" height="28" />
                    <text className="scene-sign" x="896" y="374" style={{ fontSize: '12px' }}>POS PENGADUAN WARGA</text>
                    <polygon className="scene-f" points="718,392 1036,392 1026,412 728,412" />
                    <polygon style={{ fill: 'url(#stripeRed)', stroke: 'none', opacity: '.9' }} points="718,392 1036,392 1026,412 728,412" />
                    <rect className="scene-f" x="748" y="420" width="150" height="50" />
                    <rect className="scene-f scene-win" x="944" y="418" width="64" height="82" />
                    <path className="scene-lt" d="M976 418V500M950 428h20v30h-20z M982 428h20v30h-20z" />
                </g>

                {/* Building D: WARKOP */}
                <g>
                    <polygon className="scene-f" points="1046,352 1396,352 1350,312 1092,312" />
                    <rect className="scene-f" x="1088" y="305" width="266" height="7" rx="2" />
                    <rect className="scene-f" x="1054" y="352" width="334" height="6" />
                    <rect className="scene-f" x="1066" y="358" width="312" height="142" />
                    <rect className="scene-f" x="1096" y="366" width="128" height="24" />
                    <text className="scene-sign" x="1160" y="382" style={{ fontSize: '10px' }}>WARKOP PAK EKO</text>
                    <rect className="scene-f scene-win" x="1090" y="404" width="150" height="58" />
                    <path className="scene-lt" d="M1090 428H1240" />
                    <rect className="scene-f" x="1262" y="410" width="60" height="90" />
                    <path className="scene-lt" d="M1292 410V500M1268 420h18v30h-18z M1298 420h18v30h-18z" />
                    <rect className="scene-f scene-win" x="1334" y="414" width="36" height="44" />
                </g>

                {/* Street */}
                <path className="scene-l" d="M0 500H1400" />
                <path className="scene-lt" d="M0 524H1400" />

                {/* Bench + cat */}
                <g>
                    <rect className="scene-f" x="766" y="506" width="84" height="6" />
                    <path className="scene-l" d="M772 512v8M844 512v8" />
                    <rect style={{ fill: 'var(--red)', stroke: 'var(--ink)', strokeWidth: '1.2', strokeLinejoin: 'round' }} x="770" y="501" width="76" height="5" />
                    <g className="scene-cat">
                        <ellipse className="scene-f" cx="808" cy="494" rx="13" ry="7" />
                    </g>
                    <circle className="scene-f" cx="823" cy="490" r="5.5" />
                    <path className="scene-f" d="M819 486 l1.5 -6 l4 4z M825 485 l3 -5 l2 6z" />
                </g>

                {/* Kotak aduan */}
                <g>
                    <rect className="scene-f" x="899" y="486" width="9" height="34" />
                    <rect className="scene-f" x="891" y="517" width="25" height="5" />
                    <rect className="scene-f" x="884" y="456" width="40" height="30" rx="2" />
                    <path style={{ fill: 'none', stroke: 'var(--red)', strokeWidth: '1.8', strokeLinecap: 'round' }} d="M893 464H915" />
                    <text className="scene-sign" x="904" y="480" style={{ fontSize: '8px', fill: 'var(--red)' }}>ADUAN</text>
                </g>

                {/* Walking people */}
                <g transform="translate(0 521)"><g className="scene-walk" style={{ '--dur': '46s', '--delay': '-14s' }}><g className="scene-bob"><use href="#person" style={{ color: '#3f6ea8' }} /></g></g></g>
                <g transform="translate(0 516)"><g className="scene-walk scene-left" style={{ '--dur': '54s', '--delay': '-31s' }}><g className="scene-bob" style={{ animationDelay: '-.3s' }}><g transform="scale(-1 1)"><use href="#person" style={{ color: '#8a4f7d' }} /></g></g></g></g>
                <g transform="translate(0 520)"><g className="scene-walk" style={{ '--dur': '62s', '--delay': '-48s' }}><g className="scene-bob" style={{ animationDelay: '-.5s' }}><use href="#person" style={{ color: '#3d8b6e' }} /></g></g></g>

                {/* Canal */}
                <rect className="scene-f" x="-5" y="560" width="1410" height="22" />
                <rect style={{ fill: 'url(#brick)', stroke: 'none' }} x="-5" y="560" width="1410" height="22" />
                <rect style={{ fill: 'var(--water)', stroke: 'none' }} x="0" y="582" width="1400" height="118" />

                {/* Ripples */}
                <g className="scene-lt">
                    <path className="scene-ripple" style={{ '--d': '0s' }} d="M60 604h46" />
                    <path className="scene-ripple" style={{ '--d': '1s' }} d="M210 626h60" />
                    <path className="scene-ripple" style={{ '--d': '.5s' }} d="M560 640h70" />
                    <path className="scene-ripple" style={{ '--d': '1.6s' }} d="M900 650h60" />
                    <path className="scene-ripple" style={{ '--d': '1.2s' }} d="M1080 606h44" />
                </g>

                {/* Boat */}
                <g transform="translate(0 642)"><g className="scene-boat"><g className="scene-boatin">
                    <path className="scene-l" d="M8 -36 L-14 26" />
                    <path className="scene-f" d="M0 -6 H116 Q108 10 84 10 H28 Q8 10 0 -6Z" />
                    <path className="scene-lt" d="M6 0H110" />
                    <g transform="translate(20 -6) scale(.85)"><use href="#person" style={{ color: '#7a5c3a' }} /></g>
                </g></g></g>
            </g>
        </svg>
    );
}

export default function Welcome({ auth, stats = {}, recent = [] }) {
    const s = {
        total:          stats?.total          ?? 0,
        selesai:        stats?.selesai        ?? 0,
        total_pengguna: stats?.total_pengguna ?? 0,
        respons:        stats?.respons        ?? '<24 Jam',
    };
    const rate = s.total > 0 ? Math.round((s.selesai / s.total) * 100) : 0;
    const safeRecent  = Array.isArray(recent) ? recent : [];
    const displayRows = safeRecent.length > 0 ? safeRecent : mockRows;

    const [scrolled, setScrolled]           = useState(false);
    const [phase, setPhase]                 = useState('day');
    const [phaseOverride, setPhaseOverride] = useState(null);
    const [statsVisible, setStatsVisible]   = useState(false);
    const statsRef = useRef(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const getPhase = () => {
            const h = new Date().getHours();
            if (h >= 5 && h < 15) return 'day';
            if (h >= 15 && h < 18) return 'dusk';
            return 'night';
        };
        setPhase(phaseOverride ?? getPhase());
        const t = setInterval(() => {
            if (!phaseOverride) setPhase(getPhase());
        }, 60000);
        return () => clearInterval(t);
    }, [phaseOverride]);

    useEffect(() => {
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) setStatsVisible(true); },
            { threshold: 0.3 }
        );
        if (statsRef.current) obs.observe(statsRef.current);
        return () => obs.disconnect();
    }, []);

    const cyclePhase = () => {
        const cycles = [null, 'day', 'dusk', 'night'];
        const idx = cycles.indexOf(phaseOverride);
        setPhaseOverride(cycles[(idx + 1) % cycles.length]);
    };

    const cTotal = useCounter(s.total, 1400, statsVisible);
    const cUser  = useCounter(s.total_pengguna, 1400, statsVisible);
    const cRate  = useCounter(rate, 1400, statsVisible);

    const phaseLabel = { day: '🌤 Siang', dusk: '🌅 Sore', night: '🌙 Malam' };
    const clockTime  = `${String(new Date().getHours()).padStart(2, '0')}:${String(new Date().getMinutes()).padStart(2, '0')}`;

    const cssVars = {
        day:   { '--bg': '#F8F4EA', '--paper': '#FDFBF5', '--ink': '#16213E', '--water': '#C8DFE0', '--red': '#E63B2E', '--glow': 'rgba(255,214,140,.65)', '--winfill': '#FDFBF5' },
        dusk:  { '--bg': '#F6E3CD', '--paper': '#FCEFDC', '--ink': '#16213E', '--water': '#C8BFB5', '--red': '#E63B2E', '--glow': 'rgba(255,140,80,.6)',  '--winfill': '#FBE0AE' },
        night: { '--bg': '#16213E', '--paper': '#1E2C4F', '--ink': '#F8F4EA', '--water': '#121B33', '--red': '#FF5B4B', '--glow': 'rgba(170,195,255,.28)', '--winfill': '#F3D37A' },
    };

    const isNightHero = phase === 'night' && !scrolled;

    return (
        <div className="min-h-screen bg-white text-[#16213E] overflow-x-hidden">
            <style>{`
                .nav-glass {
                    background: rgba(255,255,255,0.86);
                    backdrop-filter: blur(20px) saturate(1.8);
                    -webkit-backdrop-filter: blur(20px) saturate(1.8);
                    border-bottom: 1px solid rgba(22,33,62,0.08);
                }
                .nav-link { font-size: .875rem; font-weight: 600; color: #16213E; opacity: .7; transition: color .2s, opacity .2s; }
                .nav-link:hover { color: #E63B2E; opacity: 1; }

                .hero-wrap {
                    background: var(--bg);
                    color: var(--ink);
                    transition: background .9s ease, color .9s ease;
                    position: relative;
                    overflow: hidden;
                }
                .scene-f  { fill: var(--paper); stroke: var(--ink); stroke-width: 1.6; stroke-linejoin: round; stroke-linecap: round; }
                .scene-l  { fill: none; stroke: var(--ink); stroke-width: 1.6; stroke-linejoin: round; stroke-linecap: round; }
                .scene-lt { fill: none; stroke: var(--ink); stroke-width: 1; stroke-linejoin: round; stroke-linecap: round; }
                .scene-win{ fill: var(--winfill); }
                .scene-sign { font: 700 9px/1 'DM Sans', system-ui, sans-serif; fill: var(--ink); stroke: none; letter-spacing: .05em; text-anchor: middle; }

                .scene-cloud { animation: cloud-drift var(--dur) linear infinite; animation-delay: var(--delay); }
                @keyframes cloud-drift { from { transform: translateX(-340px); } to { transform: translateX(1500px); } }
                .scene-sun { transition: opacity 1s, transform 1.4s ease; }
                .scene-moon { opacity: 0; transition: opacity 1.2s; }
                .scene-glow { animation: glow-pulse 5s ease-in-out infinite; transform-origin: center; }
                @keyframes glow-pulse { 0%,100%{transform:scale(1);opacity:.9} 50%{transform:scale(1.1);opacity:1} }
                .scene-flag { transform-origin: 499px 211px; animation: flag-wave 2.4s ease-in-out infinite alternate; }
                @keyframes flag-wave { from{transform:scaleX(1) skewY(0)} to{transform:scaleX(.9) skewY(3deg)} }
                .scene-canopy { transform-box: fill-box; transform-origin: 50% 100%; animation: tree-sway 7s ease-in-out infinite alternate; }
                @keyframes tree-sway { from{transform:rotate(-.9deg)} to{transform:rotate(.9deg)} }
                .scene-cat { transform-box: fill-box; transform-origin: 50% 100%; animation: cat-breathe 3.6s ease-in-out infinite; }
                @keyframes cat-breathe { 0%,100%{transform:scaleY(1)} 50%{transform:scaleY(1.08)} }
                .scene-walk { animation: walk-r var(--dur) linear infinite; animation-delay: var(--delay); }
                .scene-left { animation-name: walk-l !important; }
                @keyframes walk-r { from{transform:translateX(-120px)} to{transform:translateX(1520px)} }
                @keyframes walk-l { from{transform:translateX(1520px)} to{transform:translateX(-120px)} }
                .scene-bob { animation: bob .7s ease-in-out infinite; }
                @keyframes bob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-1.8px)} }
                .scene-ripple { animation: ripple 4s ease-in-out infinite alternate; animation-delay: var(--d, 0s); }
                @keyframes ripple { from{transform:translateX(-12px)} to{transform:translateX(12px)} }
                .scene-boat { animation: boat-move 110s linear infinite; animation-delay: -36s; }
                @keyframes boat-move { from{transform:translateX(-260px)} to{transform:translateX(1500px)} }
                .scene-boatin { animation: boat-bob 3.6s ease-in-out infinite; transform-box: fill-box; transform-origin: 50% 100%; }
                @keyframes boat-bob { 0%,100%{transform:translateY(0) rotate(-.8deg)} 50%{transform:translateY(2.5px) rotate(.8deg)} }

                .phase-dusk  .scene-sun { transform: translateY(78px); }
                .phase-night .scene-sun { opacity: 0; }
                .phase-night .scene-moon { opacity: 1; }

                .section-label {
                    display: inline-flex; align-items: center; gap: 8px;
                    border: 1px solid rgba(230,59,46,.22); background: rgba(230,59,46,.07);
                    color: #E63B2E; padding: 5px 14px; border-radius: 99px;
                    font-size: .75rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase;
                }
                .feature-card {
                    background: #fff;
                    border: 1px solid rgba(22,33,62,0.08);
                    border-radius: 20px;
                    transition: box-shadow .25s, transform .25s;
                    box-shadow: 0 1px 4px rgba(22,33,62,.04);
                }
                .feature-card:hover {
                    box-shadow: 0 10px 32px rgba(22,33,62,.08);
                    transform: translateY(-3px);
                }
                .step-num {
                    font-size: 4rem; font-weight: 900; line-height: 1;
                    color: rgba(230,59,46,.14); display: block; margin-bottom: .25rem;
                }
                .stat-card {
                    background: #fff;
                    border: 1.5px solid rgba(22,33,62,.08);
                    border-radius: 20px;
                    text-align: center;
                    padding: 32px 20px;
                    box-shadow: 0 2px 12px rgba(22,33,62,.04);
                }
                .btn-red {
                    display: inline-flex; align-items: center; gap: 8px;
                    background: #E63B2E; color: #fff;
                    padding: 14px 30px; border-radius: 99px;
                    font-size: .9rem; font-weight: 700; transition: all .2s;
                    box-shadow: 0 4px 16px rgba(230,59,46,.28);
                }
                .btn-red:hover { background: #cf3024; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(230,59,46,.35); }
                .btn-ghost {
                    display: inline-flex; align-items: center; gap: 8px;
                    background: transparent; color: var(--ink, #16213E);
                    border: 1.5px solid currentColor;
                    opacity: .85;
                    padding: 14px 30px; border-radius: 99px;
                    font-size: .9rem; font-weight: 700; transition: all .2s;
                }
                .btn-ghost:hover { border-color: #E63B2E; color: #E63B2E; opacity: 1; }
                .marquee-track { display: flex; gap: 10px; animation: marquee 30s linear infinite; width: max-content; }
                @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
                .pill-tag {
                    display: inline-flex; align-items: center; gap: 6px;
                    border: 1px solid rgba(22,33,62,.08); background: #fff;
                    padding: 6px 14px; border-radius: 99px;
                    font-size: .8rem; font-weight: 600; color: #16213E; white-space: nowrap;
                }
                .cta-gradient {
                    background: linear-gradient(135deg, #16213E 0%, #1e2d52 65%, #2a1824 100%);
                }
                @media (prefers-reduced-motion: reduce) {
                    *, *::before, *::after { animation: none !important; transition: none !important; }
                }
            `}</style>

            {/* ═══ NAVBAR ═══ */}
            <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'nav-glass shadow-sm' : 'bg-transparent'}`}>
                <div className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 h-16">
                    <Link href="/" className="py-1 focus:outline-none">
                        <ApplicationLogo
                            variant={isNightHero ? 'horizontal-reversed' : 'horizontal'}
                            className="h-8 w-auto"
                        />
                    </Link>

                    <div className="hidden md:flex items-center gap-7">
                        {[['Fitur', '#fitur'], ['Cara Kerja', '#cara-kerja'], ['Statistik', '#statistik']].map(([label, href]) => (
                            <a key={label} href={href} className={`nav-link ${isNightHero ? '!text-[#F8F4EA]/80 hover:!text-[#FF5B4B]' : ''}`}>{label}</a>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        {auth?.user ? (
                            <Link href="/dashboard" className="btn-red" style={{ padding: '9px 20px', fontSize: 13 }}>
                                Dashboard <ArrowRight style={{ width: 14, height: 14 }} />
                            </Link>
                        ) : (
                            <>
                                <Link href="/login" className={`hidden sm:block nav-link ${isNightHero ? '!text-[#F8F4EA]/80 hover:!text-[#FF5B4B]' : ''}`}>Masuk</Link>
                                <Link href="/register" className="btn-red" style={{ padding: '9px 20px', fontSize: 13 }}>
                                    Daftar Gratis
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            {/* ═══ HERO ═══ */}
            <section
                className={`hero-wrap phase-${phase}`}
                style={{ ...cssVars[phase], minHeight: '100svh' }}
            >
                {/* Clock toggle */}
                <button
                    onClick={cyclePhase}
                    className="absolute top-20 right-5 z-10 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all"
                    style={{
                        borderColor: phase === 'night' ? 'rgba(248,244,234,.2)' : 'rgba(22,33,62,.14)',
                        background: phase === 'night' ? 'rgba(22,33,62,.6)' : 'rgba(255,255,255,.6)',
                        backdropFilter: 'blur(8px)',
                        color: 'var(--ink)',
                    }}
                    title="Ganti suasana waktu"
                >
                    {clockTime} · {phaseLabel[phase]}
                </button>

                {/* Content */}
                <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 pt-32 sm:pt-24 pb-4 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
                        style={{
                            border: phase === 'night' ? '1px solid rgba(255,91,75,.35)' : '1px solid rgba(230,59,46,.25)',
                            background: phase === 'night' ? 'rgba(255,91,75,.12)' : 'rgba(230,59,46,.08)',
                            color: phase === 'night' ? '#FF5B4B' : '#E63B2E',
                        }}>
                        <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: phase === 'night' ? '#FF5B4B' : '#E63B2E' }} />
                        <span className="text-xs tracking-wide uppercase font-bold">Layanan Pengaduan Masyarakat</span>
                    </div>

                    <h1 className="font-black leading-tight mb-5"
                        style={{
                            fontSize: 'clamp(2.4rem, 6vw, 4.5rem)',
                            color: 'var(--ink)',
                            letterSpacing: '-.02em',
                            lineHeight: 1.05,
                        }}>
                        Suara Warga,<br />
                        <span style={{ color: phase === 'night' ? '#FF5B4B' : '#E63B2E' }}>Aksi Nyata.</span>
                    </h1>

                    <p className="text-base sm:text-lg leading-relaxed mb-8 mx-auto max-w-xl"
                        style={{ color: 'var(--ink)', opacity: .72 }}>
                        Laporkan jalan rusak, sampah menumpuk, atau lampu jalan padam — langsung ke kelurahan.
                        Pantau penanganannya secara real-time dari laporan masuk hingga selesai.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
                        <Link href="/register" className="btn-red">
                            Buat Pengaduan Sekarang <ArrowRight style={{ width: 16, height: 16 }} />
                        </Link>
                        <Link href="/login" className="btn-ghost">
                            Lacak Laporan Saya
                        </Link>
                    </div>

                    {/* Mini stats strip */}
                    <div className="flex flex-wrap items-center justify-center gap-6 pb-4"
                        style={{ color: 'var(--ink)', opacity: .7 }}>
                        {[
                            [s.total + '+', 'Pengaduan'],
                            [rate + '%', 'Ditindaklanjuti'],
                            [s.total_pengguna + '+', 'Warga Aktif'],
                            [s.respons, 'Waktu Respons'],
                        ].map(([v, l]) => (
                            <div key={l} className="text-center">
                                <p className="text-xl font-black" style={{ color: 'var(--ink)' }}>{v}</p>
                                <p className="text-xs font-semibold opacity-70">{l}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* SVG Scene */}
                <div style={{ position: 'relative', height: 'clamp(300px,45vw,680px)', marginTop: '-14rem' }}>
                    <HeroScene phase={phase} />
                </div>
            </section>

            {/* ═══ MARQUEE ═══ */}
            <div className="py-5 overflow-hidden border-y border-[#16213E]/10 bg-[#F8F4EA]">
                <div className="marquee-track">
                    {[...Array(2)].map((_, gi) =>
                        [
                            `${s.total}+ Pengaduan Masuk`,
                            `${rate}% Ditindaklanjuti`,
                            `${s.total_pengguna}+ Warga Aktif`,
                            `Respons ${s.respons}`,
                            '3 Level Akses',
                            'Pantau Real-time',
                            'Foto & Lampiran',
                            'Gratis untuk Semua Warga',
                        ].map((t, i) => (
                            <div key={`${gi}-${i}`} className="flex items-center gap-3 flex-shrink-0">
                                <Star className="w-3 h-3 text-[#E63B2E]/50" />
                                <span className="pill-tag">{t}</span>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* ═══ FITUR ═══ */}
            <section id="fitur" className="py-24 px-5 sm:px-8 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-14">
                        <div className="section-label mb-4 mx-auto">Fitur Unggulan</div>
                        <h2 className="text-4xl sm:text-5xl font-black text-[#16213E] mb-4 tracking-tight">Kenapa Pakai Lapor Warga?</h2>
                        <p className="text-[#16213E]/60 max-w-lg mx-auto text-base leading-relaxed">
                            Dirancang agar warga bisa melapor dengan mudah dan petugas bisa merespons secara cepat &amp; transparan.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-5 gap-5 mb-5">
                        <div className="feature-card lg:col-span-3 p-8">
                            <div className="w-12 h-12 bg-[#E63B2E]/10 rounded-2xl flex items-center justify-center mb-6 border border-[#E63B2E]/15">
                                <FileText className="w-6 h-6 text-[#E63B2E]" />
                            </div>
                            <h3 className="text-2xl font-black text-[#16213E] mb-3">Laporan Mudah &amp; Cepat</h3>
                            <p className="text-[#16213E]/60 text-sm leading-relaxed mb-6">
                                Buat laporan pengaduan dalam hitungan menit. Lengkap dengan upload foto, pilih kategori, dan cantumkan lokasi kejadian. Tidak perlu antre ke kantor.
                            </p>
                            <div className="space-y-2.5">
                                {[
                                    { label: 'Judul Pengaduan', val: 'Jalan berlubang di RT 05 Merdeka…' },
                                    { label: 'Kategori',        val: '🏗 Infrastruktur'                  },
                                    { label: 'Lokasi',          val: '📍 Jl. Merdeka No. 12, Kel. Sukamaju' },
                                ].map(f => (
                                    <div key={f.label} className="bg-[#F8F4EA]/70 border border-[#16213E]/10 rounded-xl px-4 py-3 flex items-center justify-between gap-4">
                                        <span className="text-xs text-[#16213E]/50 font-medium shrink-0">{f.label}</span>
                                        <span className="text-xs text-[#16213E] font-semibold truncate">{f.val}</span>
                                    </div>
                                ))}
                                <div className="bg-[#16213E] rounded-xl px-4 py-3 flex items-center justify-center gap-2 cursor-default">
                                    <span className="text-sm font-bold text-white">Kirim Laporan</span>
                                    <ArrowRight className="w-4 h-4 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-2 grid gap-5">
                            <div className="feature-card p-6">
                                <div className="w-11 h-11 bg-[#16213E]/10 rounded-2xl flex items-center justify-center mb-4 border border-[#16213E]/10">
                                    <Bell className="w-5 h-5 text-[#16213E]" />
                                </div>
                                <h3 className="text-lg font-black text-[#16213E] mb-2">Notifikasi Real-time</h3>
                                <p className="text-[#16213E]/60 text-sm leading-relaxed">Dapatkan pembaruan status langsung saat pengaduan Anda diproses, diverifikasi, atau selesai ditangani.</p>
                            </div>
                            <div className="feature-card p-6">
                                <div className="w-11 h-11 bg-[#E63B2E]/10 rounded-2xl flex items-center justify-center mb-4 border border-[#E63B2E]/15">
                                    <MessageSquare className="w-5 h-5 text-[#E63B2E]" />
                                </div>
                                <h3 className="text-lg font-black text-[#16213E] mb-2">Dialog Dua Arah</h3>
                                <p className="text-[#16213E]/60 text-sm leading-relaxed">Berkomunikasi langsung dengan petugas yang menangani laporan Anda melalui fitur tanggapan.</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-5">
                        {[
                            { icon: Camera,     color: 'text-[#E63B2E]', bg: 'bg-[#E63B2E]/10', border: 'border-[#E63B2E]/15', title: 'Lampiran Foto',       desc: 'Sertakan bukti foto langsung dari kamera atau galeri untuk memperkuat laporan Anda.' },
                            { icon: MapPin,     color: 'text-[#16213E]', bg: 'bg-[#16213E]/10',  border: 'border-[#16213E]/10', title: 'Lokasi Kejadian',    desc: 'Cantumkan lokasi spesifik agar petugas dapat langsung menindaklanjuti di lapangan.' },
                            { icon: TrendingUp, color: 'text-[#E63B2E]', bg: 'bg-[#E63B2E]/10', border: 'border-[#E63B2E]/15', title: 'Pantau Progres',     desc: 'Lacak perkembangan pengaduan dari status menunggu, diproses, hingga selesai.' },
                            { icon: Shield,     color: 'text-[#16213E]', bg: 'bg-[#16213E]/10',  border: 'border-[#16213E]/10', title: 'Terverifikasi Admin',desc: 'Setiap pengaduan divalidasi admin sebelum ditugaskan ke petugas yang tepat.' },
                            { icon: Users,      color: 'text-[#E63B2E]', bg: 'bg-[#E63B2E]/10', border: 'border-[#E63B2E]/15', title: 'Multi Peran',        desc: 'Sistem tiga level akses: Administrator, Petugas Lapangan, dan Masyarakat.' },
                            { icon: Award,      color: 'text-[#16213E]', bg: 'bg-[#16213E]/10',  border: 'border-[#16213E]/10', title: 'Transparansi Penuh', desc: 'Laporan publik bisa dilihat semua warga. Proses penanganan terbuka dan akuntabel.' },
                        ].map(f => (
                            <div key={f.title} className="feature-card p-6">
                                <div className={`w-10 h-10 ${f.bg} rounded-xl flex items-center justify-center mb-4 border ${f.border}`}>
                                    <f.icon className={`w-5 h-5 ${f.color}`} />
                                </div>
                                <h3 className="text-base font-black text-[#16213E] mb-2">{f.title}</h3>
                                <p className="text-[#16213E]/60 text-sm leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ CARA KERJA ═══ */}
            <section id="cara-kerja" className="py-24 px-5 sm:px-8 bg-[#F8F4EA]/60">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-14">
                        <div className="section-label mb-4 mx-auto">Proses Sederhana</div>
                        <h2 className="text-4xl sm:text-5xl font-black text-[#16213E] mb-4 tracking-tight">Cara Kerjanya</h2>
                        <p className="text-[#16213E]/60 max-w-md mx-auto text-base">Hanya 4 langkah mudah untuk menyampaikan pengaduan dan mendapat tindak lanjut</p>
                    </div>

                    <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {[
                            { n: '01', title: 'Daftar Akun',      desc: 'Buat akun gratis dengan data diri Anda. Verifikasi email dan akun siap digunakan.',               icon: Users,       color: 'text-[#16213E]', bg: 'bg-[#16213E]/10',  border: 'border-[#16213E]/10' },
                            { n: '02', title: 'Buat Laporan',     desc: 'Isi form pengaduan lengkap dengan judul, deskripsi, foto bukti, kategori, dan lokasi kejadian.',  icon: FileText,    color: 'text-[#E63B2E]', bg: 'bg-[#E63B2E]/10', border: 'border-[#E63B2E]/15' },
                            { n: '03', title: 'Admin Verifikasi', desc: 'Admin memverifikasi laporan dan menugaskan petugas lapangan yang tepat untuk menindaklanjuti.',   icon: Shield,      color: 'text-[#16213E]', bg: 'bg-[#16213E]/10',  border: 'border-[#16213E]/10' },
                            { n: '04', title: 'Selesai!',         desc: 'Terima notifikasi penyelesaian dan tanggapan resmi. Pantau semua laporan Anda dari satu dasbor.', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50',     border: 'border-green-200'    },
                        ].map((step, i) => (
                            <div key={step.n} className="feature-card p-6 relative bg-white">
                                <span className="step-num">{step.n}</span>
                                <div className={`w-10 h-10 ${step.bg} rounded-xl flex items-center justify-center mb-4 border ${step.border}`}>
                                    <step.icon className={`w-5 h-5 ${step.color}`} />
                                </div>
                                <h3 className="text-lg font-black text-[#16213E] mb-2">{step.title}</h3>
                                <p className="text-[#16213E]/60 text-sm leading-relaxed">{step.desc}</p>
                                {i < 3 && (
                                    <ChevronRight className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 text-[#16213E]/30 z-10 bg-white rounded-full border border-[#16213E]/10 p-0.5 shadow-sm" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ LAPORAN TERBARU ═══ */}
            <section className="py-20 px-5 sm:px-8 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
                        <div>
                            <div className="section-label mb-3">Pengaduan Terbaru</div>
                            <h2 className="text-3xl font-black text-[#16213E]">Laporan Warga Terkini</h2>
                        </div>
                        <Link href="/pengaduan/publik" className="btn-ghost text-sm" style={{ padding: '10px 22px', fontSize: 13 }}>
                            Lihat Semua <ArrowRight style={{ width: 14, height: 14 }} />
                        </Link>
                    </div>

                    <div className="space-y-3">
                        {displayRows.slice(0, 3).map((row, i) => {
                            const st = STATUS_STYLE[row.status] ?? STATUS_STYLE.menunggu;
                            return (
                                <div key={row.kode_aduan ?? i}
                                    className="feature-card flex items-center gap-4 px-5 py-4 cursor-default">
                                    <div className="w-10 h-10 bg-[#F8F4EA] rounded-xl flex items-center justify-center shrink-0 border border-[#16213E]/10">
                                        <ClipboardList className="text-[#16213E]/60" style={{ width: 18, height: 18 }} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-bold text-[#16213E] truncate">{row.judul}</p>
                                        <p className="text-xs text-[#16213E]/45 font-mono mt-0.5">{row.kode_aduan}</p>
                                    </div>
                                    {row.kategori && (
                                        <span className="hidden sm:block text-xs font-semibold text-[#16213E]/70 bg-[#F8F4EA] px-3 py-1 rounded-full shrink-0 capitalize">
                                            {row.kategori}
                                        </span>
                                    )}
                                    <span className={`text-xs font-bold px-3 py-1 rounded-full shrink-0 capitalize ${st.pill}`}>
                                        <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1.5 ${st.dot}`} />
                                        {row.status}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══ STATISTIK ═══ */}
            <section id="statistik" ref={statsRef} className="py-24 px-5 sm:px-8 bg-[#F8F4EA]/60">
                <div className="max-w-6xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-14 items-center">
                        <div>
                            <div className="section-label mb-5">Data Real dari Sistem</div>
                            <h2 className="text-4xl sm:text-5xl font-black text-[#16213E] mb-5 tracking-tight leading-tight">
                                Dipercaya<br />Masyarakat
                            </h2>
                            <p className="text-[#16213E]/65 text-base leading-relaxed mb-8">
                                Data berikut diambil langsung dari sistem kami secara real-time, mencerminkan kinerja nyata penanganan pengaduan warga.
                            </p>
                            <Link href="/register" className="btn-red" style={{ width: 'fit-content' }}>
                                Bergabung Sekarang <ArrowRight style={{ width: 16, height: 16 }} />
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { value: cTotal,    suffix: '+', label: 'Pengaduan Masuk', color: 'text-[#E63B2E]' },
                                { value: cRate,     suffix: '%', label: 'Ditindaklanjuti', color: 'text-green-600' },
                                { value: s.respons, suffix: '',  label: 'Waktu Respons',   color: 'text-[#16213E]' },
                                { value: cUser,     suffix: '+', label: 'Warga Terdaftar', color: 'text-[#16213E]' },
                            ].map((st) => (
                                <div key={st.label} className="stat-card">
                                    <p className={`text-4xl font-black mb-2 ${st.color}`}>
                                        {typeof st.value === 'number' ? st.value.toLocaleString('id-ID') : st.value}{st.suffix}
                                    </p>
                                    <p className="text-[#16213E]/55 text-sm font-semibold">{st.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══ CTA ═══ */}
            <section className="py-12 px-5 sm:px-8 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="cta-gradient rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden">
                        <div className="absolute -top-16 -right-16 w-64 h-64 bg-[#FF5B4B]/15 rounded-full blur-2xl" />
                        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/5 rounded-full" />
                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full mb-6 text-xs font-bold text-white/90 uppercase tracking-wide">
                                <Zap style={{ width: 12, height: 12, color: '#FF5B4B' }} /> Mulai Sekarang
                            </div>
                            <h2 className="text-4xl sm:text-5xl font-black text-white mb-5 tracking-tight leading-tight">
                                Siap Menyampaikan<br />Pengaduan?
                            </h2>
                            <p className="text-white/70 text-base mb-10 max-w-md mx-auto leading-relaxed">
                                Bergabung bersama {s.total_pengguna > 0 ? s.total_pengguna.toLocaleString('id-ID') + ' ' : ''}warga yang telah mempercayakan aspirasinya kepada Lapor Warga.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                                <Link href="/register"
                                    className="inline-flex items-center gap-2 bg-[#E63B2E] hover:bg-[#cf3024] text-white font-bold px-8 py-4 rounded-full text-sm shadow-lg hover:-translate-y-1 transition-all">
                                    Daftar Sekarang — Gratis <ArrowRight style={{ width: 16, height: 16 }} />
                                </Link>
                                <Link href="/login"
                                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-8 py-4 rounded-full text-sm transition-all">
                                    Masuk ke Akun
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══ FOOTER ═══ */}
            <footer className="py-12 px-5 sm:px-8 bg-[#F8F4EA] border-t border-[#16213E]/10">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
                        <div className="flex items-center gap-3">
                            <ApplicationLogo variant="horizontal" className="h-8 w-auto" />
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-6">
                            {[['Fitur', '#fitur'], ['Cara Kerja', '#cara-kerja'], ['Statistik', '#statistik'], ['Masuk', '/login'], ['Daftar', '/register']].map(([l, h]) => (
                                <a key={l} href={h} className="text-xs text-[#16213E]/65 hover:text-[#E63B2E] transition-colors font-semibold">
                                    {l}
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="border-t border-[#16213E]/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <p className="text-xs text-[#16213E]/50 font-medium">© {new Date().getFullYear()} Lapor Warga. Semua hak dilindungi.</p>
                        <div className="flex items-center gap-1.5 text-xs text-[#16213E]/50 font-medium">
                            <Clock style={{ width: 12, height: 12 }} />
                            <span>Respons rata-rata {s.respons}</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
