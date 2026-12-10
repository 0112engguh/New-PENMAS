import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import {
    Menu, X, Plus, Minus, ArrowRight, CheckCircle2,
    ShieldCheck, Clock, MessageSquareText, Eye, Sparkles,
    MapPin, Send, Instagram, Youtube, Globe
} from 'lucide-react';

const CATEGORIES = [
    {
        id: 'infrastruktur',
        tag: 'PRIORITAS',
        code: 'INF',
        codeBg: 'bg-[#FF7A2F]',
        bg: 'bg-[#009999]',
        title: 'Infrastruktur & Jalan',
        desc: 'Jalan berlubang, trotoar rusak, jembatan, hingga drainase tersumbat.',
        illustration: (
            <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
                <circle cx="120" cy="80" r="56" fill="#00B2B2" opacity="0.45" />
                <path d="M55 130 L102 42 L138 42 L185 130 Z" fill="#2A3439" />
                <path d="M118 48 L122 48 L124 68 L116 68 Z M115 78 L125 78 L127 100 L113 100 Z M112 110 L128 110 L130 128 L110 128 Z" fill="#FFD166" />
                <path d="M40 130 H200" stroke="#E0F2F1" strokeWidth="4" strokeLinecap="round" />
                <circle cx="170" cy="54" r="14" fill="#DDF146" />
                <path d="M165 54 L169 58 L176 50" stroke="#43240F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
        ),
    },
    {
        id: 'kebersihan',
        tag: 'POPULER',
        code: 'KBR',
        codeBg: 'bg-[#F59E0B]',
        bg: 'bg-gradient-to-br from-[#F59E0B] to-[#D97706]',
        title: 'Kebersihan & Sampah',
        desc: 'Tumpukan sampah liar, TPS penuh, dan pembersihan saluran lingkungan.',
        illustration: (
            <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
                <circle cx="120" cy="82" r="54" fill="#FDE68A" opacity="0.25" />
                <rect x="84" y="54" width="72" height="76" rx="10" fill="#FFFBEB" />
                <rect x="76" y="42" width="88" height="14" rx="7" fill="#43240F" />
                <rect x="106" y="34" width="28" height="8" rx="4" fill="#43240F" />
                <path d="M102 72 V112 M120 72 V112 M138 72 V112" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
                <circle cx="176" cy="48" r="10" fill="#DDF146" />
                <circle cx="64" cy="112" r="7" fill="#FFFBEB" opacity="0.7" />
            </svg>
        ),
    },
    {
        id: 'penerangan',
        tag: 'AKTIF',
        code: 'PJU',
        codeBg: 'bg-[#EC4899]',
        bg: 'bg-gradient-to-br from-[#9D174D] to-[#DB2777]',
        title: 'Penerangan Jalan',
        desc: 'Lampu jalan padam, tiang miring, atau area gelap rawan kecelakaan.',
        illustration: (
            <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
                <polygon points="120,58 72,140 168,140" fill="#FDE047" opacity="0.24" />
                <path d="M92 135 V48 Q92 34 106 34 H134" stroke="#FFF1F2" strokeWidth="6" strokeLinecap="round" fill="none" />
                <ellipse cx="134" cy="42" rx="18" ry="8" fill="#FFF1F2" />
                <circle cx="134" cy="48" r="7" fill="#FDE047" />
                <circle cx="66" cy="52" r="4" fill="#FBCFE8" opacity="0.7" />
                <circle cx="178" cy="70" r="5" fill="#FBCFE8" opacity="0.6" />
            </svg>
        ),
    },
    {
        id: 'air',
        tag: 'CEPAT',
        code: 'AIR',
        codeBg: 'bg-[#84CC16]',
        bg: 'bg-gradient-to-br from-[#7C3AED] to-[#A855F7]',
        title: 'Air & Sanitasi',
        desc: 'Pipa PDAM bocor, air keruh, atau gangguan pasokan air bersih warga.',
        illustration: (
            <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
                <circle cx="120" cy="84" r="52" fill="#DDD6FE" opacity="0.22" />
                <path d="M120 32 C120 32 154 74 154 98 C154 117 139 132 120 132 C101 132 86 117 86 98 C86 74 120 32 120 32 Z" fill="#E0F2FE" />
                <path d="M104 96 C104 107 111 115 120 117" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round" fill="none" />
                <circle cx="164" cy="54" r="9" fill="#DDF146" />
            </svg>
        ),
    },
    {
        id: 'keamanan',
        tag: 'SIAGA',
        code: 'KMT',
        codeBg: 'bg-[#FB7185]',
        bg: 'bg-[#F5D000]',
        title: 'Keamanan & Ketertiban',
        desc: 'Gangguan ketertiban umum, parkir liar, dan fasilitas keamanan lingkungan.',
        illustration: (
            <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
                <circle cx="120" cy="80" r="54" fill="#FEF08A" opacity="0.6" />
                <path d="M120 34 L158 50 V82 C158 108 140 124 120 132 C100 124 82 108 82 82 V50 Z" fill="#43240F" />
                <path d="M107 82 L116 91 L135 71" stroke="#DDF146" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
        ),
    },
    {
        id: 'fasilitas',
        tag: 'PUBLIK',
        code: 'FAS',
        codeBg: 'bg-[#F43F5E]',
        bg: 'bg-[#1D7888]',
        title: 'Fasilitas Umum',
        desc: 'Kerusakan taman kota, halte, sekolah, puskesmas, dan ruang publik.',
        illustration: (
            <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
                <circle cx="120" cy="82" r="52" fill="#5EEAD4" opacity="0.2" />
                <rect x="64" y="88" width="112" height="12" rx="4" fill="#FBF6EC" />
                <rect x="72" y="66" width="96" height="16" rx="4" fill="#DDF146" />
                <path d="M78 100 V124 M162 100 V124 M86 82 V88 M154 82 V88" stroke="#FBF6EC" strokeWidth="5" strokeLinecap="round" />
                <circle cx="170" cy="48" r="10" fill="#FA5C46" />
            </svg>
        ),
    },
];

const FEATURES = [
    {
        bg: 'bg-[#DDF146]',
        icon: Send,
        num: '01',
        title: 'Lapor Cepat 3 Langkah',
        desc: 'Unggah foto bukti, tandai lokasi, dan kirim pengaduan hanya dalam hitungan detik.',
    },
    {
        bg: 'bg-[#FCDCC3]',
        icon: Clock,
        num: '02',
        title: 'Pantau Progres Real-Time',
        desc: 'Dapatkan pembaruan status saat aduan diverifikasi, diproses petugas, hingga tuntas.',
    },
    {
        bg: 'bg-[#FDC7C0]',
        icon: MessageSquareText,
        num: '03',
        title: 'Tanggapan Resmi Petugas',
        desc: 'Komunikasi dua arah langsung dengan petugas lapangan disertai bukti foto penanganan.',
    },
    {
        bg: 'bg-[#CCE6D0]',
        icon: Eye,
        num: '04',
        title: 'Transparan & Terbuka',
        desc: 'Semua laporan publik dapat dipantau warga untuk mengawal perbaikan lingkungan bersama.',
    },
];

const FAQS = [
    {
        q: 'Apa itu Lapor Warga?',
        a: 'Lapor Warga adalah platform pengaduan masyarakat terpadu untuk melaporkan kerusakan fasilitas umum, infrastruktur, kebersihan, dan layanan publik secara cepat dan transparan.',
    },
    {
        q: 'Bagaimana cara membuat pengaduan baru?',
        a: 'Daftar atau masuk ke akun Anda, klik tombol "Buat Pengaduan", pilih kategori masalah, unggah foto bukti serta lokasi kejadian, lalu kirim laporan.',
    },
    {
        q: 'Apakah identitas pelapor aman dan terjaga?',
        a: 'Ya. Data pribadi pelapor dilindungi sistem dan hanya digunakan untuk keperluan verifikasi serta penyampaian tindak lanjut resmi dari petugas.',
    },
    {
        q: 'Berapa lama waktu respons petugas?',
        a: 'Laporan yang masuk akan diverifikasi oleh petugas dalam waktu kurang dari 24 jam kerja sebelum diteruskan ke tim penanganan lapangan.',
    },
    {
        q: 'Bagaimana cara memantau status laporan saya?',
        a: 'Setiap laporan memiliki kode aduan unik (seperti ADU-2026-001). Anda dapat memantau status Menunggu, Diproses, hingga Selesai di halaman Dashboard atau Laporan Publik.',
    },
    {
        q: 'Apakah layanan ini dikenakan biaya?',
        a: 'Tidak. Seluruh layanan pelaporan, pemantauan progres, hingga tanggapan petugas 100% gratis untuk seluruh warga.',
    },
    {
        q: 'Siapa saja yang dapat menggunakan layanan ini?',
        a: 'Seluruh warga masyarakat dapat membuat akun dan melaporkan kendala di lingkungan sekitar, sementara petugas dan admin mengelola tindak lanjutnya.',
    },
];

const STATUS_BADGE = {
    menunggu: { label: 'Menunggu', cls: 'bg-amber-100 text-amber-800' },
    diproses: { label: 'Diproses', cls: 'bg-sky-100 text-sky-800' },
    selesai: { label: 'Selesai', cls: 'bg-[#DDF146] text-[#43240F]' },
    ditolak: { label: 'Ditolak', cls: 'bg-rose-100 text-rose-800' },
};

export default function Welcome({ auth, stats = {}, recent = [] }) {
    const [trackCode, setTrackCode] = useState('');

    const isLoggedIn = Boolean(auth?.user);
    const totalAduan = stats?.total ?? 0;
    const selesaiAduan = stats?.selesai ?? 0;

    const handleTrackSubmit = (e) => {
        e.preventDefault();
        const q = trackCode.trim();
        window.location.href = q
            ? `/pengaduan/publik?search=${encodeURIComponent(q)}`
            : '/pengaduan/publik';
    };

    const previewRows = recent.length > 0 ? recent.slice(0, 2) : [
        { kode_aduan: 'ADU-2026-014', judul: 'Perbaikan lampu jalan Jl. Merdeka', status: 'selesai' },
        { kode_aduan: 'ADU-2026-019', judul: 'Drainase tersumbat depan SDN 02', status: 'diproses' },
    ];

    const CATEGORY_META = {
        infrastruktur: CATEGORIES[0],
        kebersihan: CATEGORIES[1],
        penerangan: CATEGORIES[2],
        air: CATEGORIES[3],
        keamanan: CATEGORIES[4],
        fasilitas: CATEGORIES[5],
    };

    const getCategoryMeta = (kategori = '') => {
        const key = String(kategori).toLowerCase();
        if (key.includes('jalan') || key.includes('infra')) return CATEGORY_META.infrastruktur;
        if (key.includes('sampah') || key.includes('bersih')) return CATEGORY_META.kebersihan;
        if (key.includes('lampu') || key.includes('terang')) return CATEGORY_META.penerangan;
        if (key.includes('air') || key.includes('sanitasi')) return CATEGORY_META.air;
        if (key.includes('aman') || key.includes('tertib')) return CATEGORY_META.keamanan;
        return CATEGORY_META.fasilitas;
    };

    const latestComplaints = recent.length > 0
        ? recent.slice(0, 6).map((item, idx) => {
            const meta = getCategoryMeta(item.kategori);
            const st = STATUS_BADGE[item.status] ?? STATUS_BADGE.menunggu;
            return {
                id: item.id ?? idx,
                href: isLoggedIn && item.id ? route('pengaduan.show', item.id) : route('pengaduan.publik'),
                tag: st.label.toUpperCase(),
                tagCls: st.cls,
                code: item.kategori || item.kode_aduan || meta.code,
                codeBg: meta.codeBg,
                bg: meta.bg,
                fotoUrl: item.foto_url,
                illustration: meta.illustration,
                title: item.judul,
                desc: item.isi_laporan || item.lokasi || `Kode aduan ${item.kode_aduan}`,
            };
        })
        : CATEGORIES.map((cat) => ({
            id: cat.id,
            href: route('pengaduan.publik'),
            tag: cat.tag,
            tagCls: 'bg-white/95 text-[#43240F]',
            code: cat.code,
            codeBg: cat.codeBg,
            bg: cat.bg,
            fotoUrl: null,
            illustration: cat.illustration,
            title: cat.title,
            desc: cat.desc,
        }));

    return (
        <>
            <Head title="Lapor Warga — Layanan Aspirasi & Pengaduan Masyarakat" />

            <div className="min-h-screen bg-[#FBF6EC] text-[#43240F] selection:bg-[#FA5C46] selection:text-white">
                {/* ─── Top Announcement Strip ─── */}
                <div className="bg-[#43240F] text-[#FBF6EC] text-[11px] font-bold py-2.5 px-4 text-center tracking-[0.12em] uppercase">
                    <Link href={route('pengaduan.publik')} className="inline-flex items-center gap-2 hover:underline">
                        <Sparkles className="w-3.5 h-3.5 text-[#DDF146]" aria-hidden="true" />
                        <span>Pantau progres tindak lanjut aduan warga secara real-time</span>
                    </Link>
                </div>

                {/* ─── Header / Navbar ─── */}
                <header className="sticky top-0 z-40 bg-[#FBF6EC]/95 backdrop-blur-sm">
                    <div className="max-w-[1360px] mx-auto px-5 sm:px-9 h-20 flex items-center justify-between gap-4">
                        <Link href="/" className="flex items-center gap-2.5 shrink-0">
                            <img src="/images/logo/lapor-warga-symbol.svg" alt="Lapor Warga" className="w-8 h-8 rounded-lg shadow-xs" />
                            <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#43240F] uppercase">
                                LAPOR WARGA
                            </span>
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden md:flex items-center gap-9 text-sm font-semibold text-[#43240F]/85" aria-label="Navigasi utama">
                            <a href="#kategori" className="hover:text-[#FA5C46] transition-colors">Aduan Terbaru</a>
                            <a href="#keunggulan" className="hover:text-[#FA5C46] transition-colors">Keunggulan</a>
                            <a href="#faq" className="hover:text-[#FA5C46] transition-colors">FAQ</a>
                            <Link href={route('pengaduan.publik')} className="hover:text-[#FA5C46] transition-colors">
                                Laporan Publik
                            </Link>
                        </nav>

                        <div className="flex items-center gap-2.5">
                            <Link
                                href={isLoggedIn ? route('dashboard') : route('login')}
                                className="hidden sm:inline-flex items-center gap-2.5 bg-[#43240F] text-[#FBF6EC] text-sm font-bold px-5 py-3 rounded-full hover:bg-[#5A3217] transition-colors"
                            >
                                <span className="w-5 h-5 rounded-full bg-[#DDF146]/25 flex items-center justify-center" aria-hidden="true">
                                    <span className="w-2 h-2 rounded-full bg-[#DDF146]" />
                                </span>
                                <span>{isLoggedIn ? 'Dashboard' : 'Masuk / Daftar'}</span>
                            </Link>

                            {/* Mobile Popover Trigger */}
                            <button
                                type="button"
                                popovertarget="mobile-nav-menu"
                                popovertargetaction="toggle"
                                aria-label="Buka menu navigasi"
                                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#43240F]/15 bg-white text-[#43240F]"
                            >
                                <Menu className="w-5 h-5" aria-hidden="true" />
                            </button>

                            <div
                                id="mobile-nav-menu"
                                popover="auto"
                                className="m-0 ml-auto mr-4 mt-20 w-72 rounded-2xl bg-[#FBF6EC] border border-[#43240F]/15 p-5 shadow-xl text-[#43240F]"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <span className="font-extrabold text-sm uppercase tracking-tight">Menu</span>
                                    <button
                                        type="button"
                                        popovertarget="mobile-nav-menu"
                                        popovertargetaction="hide"
                                        aria-label="Tutup menu"
                                        className="w-8 h-8 rounded-full bg-[#43240F]/10 flex items-center justify-center"
                                    >
                                        <X className="w-4 h-4" aria-hidden="true" />
                                    </button>
                                </div>
                                <ul className="space-y-3 text-sm font-semibold">
                                    <li><a href="#kategori" className="block py-1 hover:text-[#FA5C46]">Kategori</a></li>
                                    <li><a href="#keunggulan" className="block py-1 hover:text-[#FA5C46]">Keunggulan</a></li>
                                    <li><a href="#faq" className="block py-1 hover:text-[#FA5C46]">FAQ</a></li>
                                    <li><Link href={route('pengaduan.publik')} className="block py-1 hover:text-[#FA5C46]">Laporan Publik</Link></li>
                                </ul>
                                <div className="mt-5 pt-4 border-t border-[#43240F]/10">
                                    <Link
                                        href={isLoggedIn ? route('dashboard') : route('login')}
                                        className="w-full inline-flex items-center justify-center gap-2 bg-[#43240F] text-[#FBF6EC] text-xs font-bold px-4 py-2.5 rounded-full"
                                    >
                                        <span className="w-2 h-2 rounded-full bg-[#DDF146]" aria-hidden="true" />
                                        <span>{isLoggedIn ? 'Dashboard' : 'Masuk / Daftar'}</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* ─── Section 1: Hero Card ─── */}
                <section className="max-w-[1360px] mx-auto px-5 sm:px-9 pt-2 pb-16">
                    <div className="relative overflow-hidden rounded-[32px] bg-[#FA5C46] text-white px-7 py-12 sm:px-14 sm:py-16 lg:px-20 lg:py-20 min-h-[560px] lg:min-h-[630px] flex items-center shadow-sm">
                        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                            {/* Hero Left */}
                            <div className="lg:col-span-7 relative z-10">
                                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] px-4 py-2 rounded-full bg-white/15 border border-white/20 text-white mb-7">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#DDF146]" aria-hidden="true" />
                                    <span>LAYANAN ASPIRASI &amp; PENGADUAN WARGA</span>
                                </span>

                                <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-extrabold leading-[1.04] tracking-[-0.025em] mb-6">
                                    Suara warga jelas.
                                    <br />
                                    Tindak lanjut tuntas.
                                </h1>

                                <p className="text-base sm:text-[17px] text-white/90 max-w-[460px] leading-relaxed mb-9">
                                    Sampaikan keluhan fasilitas umum, infrastruktur, atau layanan publik secara mudah, transparan, dan terpantau langsung oleh petugas berwenang.
                                </p>

                                <div className="flex flex-wrap items-center gap-3.5 mb-8">
                                    <Link
                                        href={isLoggedIn ? route('pengaduan.create') : route('login')}
                                        className="inline-flex items-center gap-2.5 bg-[#43240F] text-[#FBF6EC] text-sm font-bold px-6 py-3.5 rounded-full hover:bg-[#2F1809] transition-colors shadow-sm"
                                    >
                                        <span className="w-5 h-5 rounded-full bg-[#DDF146]/25 flex items-center justify-center" aria-hidden="true">
                                            <span className="w-2 h-2 rounded-full bg-[#DDF146]" />
                                        </span>
                                        <span>Buat Pengaduan</span>
                                    </Link>

                                    <Link
                                        href={route('pengaduan.publik')}
                                        className="inline-flex items-center gap-2.5 bg-white text-[#43240F] text-sm font-bold px-6 py-3.5 rounded-full hover:bg-[#FBF6EC] transition-colors shadow-sm"
                                    >
                                        <span className="w-5 h-5 rounded-full bg-[#DDF146] flex items-center justify-center" aria-hidden="true">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#43240F]" />
                                        </span>
                                        <span>Lihat Laporan Publik</span>
                                    </Link>
                                </div>

                                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] font-medium text-white/90">
                                    <span className="inline-flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#DDF146]" aria-hidden="true" />
                                        100% Transparan
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#DDF146]" aria-hidden="true" />
                                        Pantau Real-Time
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#DDF146]" aria-hidden="true" />
                                        Gratis &amp; Terpercaya
                                    </span>
                                </div>
                            </div>

                            {/* Hero Right: Tilted Color-Blocked Civic Report Mockup + Floating Badges */}
                            <div className="lg:col-span-5 relative flex items-center justify-center min-h-[340px] sm:min-h-[420px]">
                                {/* Subtle floating bubbles */}
                                <div className="absolute top-2 left-6 w-6 h-6 rounded-full border border-white/30 bg-white/10" aria-hidden="true" />
                                <div className="absolute top-12 right-20 w-4 h-4 rounded-full border border-white/35" aria-hidden="true" />
                                <div className="absolute bottom-6 right-16 w-8 h-8 rounded-full border border-white/25 bg-white/10" aria-hidden="true" />

                                {/* Tilted Device / Report Card Mockup matching the color-block visual */}
                                <div className="relative transform -rotate-6 hover:rotate-0 transition-transform duration-500 w-64 sm:w-72 lg:w-[290px] rounded-[34px] bg-[#FFF8EE] p-5 shadow-2xl border-4 border-white/40 text-[#43240F] overflow-hidden">
                                    {/* Color block abstract waves like the reference */}
                                    <div className="absolute -top-6 -left-6 w-36 h-40 rounded-full bg-[#F5D000]" aria-hidden="true" />
                                    <div className="absolute -bottom-8 -right-6 w-40 h-40 rounded-full bg-[#00A87E]" aria-hidden="true" />
                                    <div className="absolute top-14 -right-8 w-32 h-32 rounded-full bg-[#FA5C46]/90" aria-hidden="true" />

                                    <div className="relative z-10 bg-white/92 backdrop-blur-sm rounded-2xl p-5 shadow-sm border border-white">
                                        <div className="flex items-center justify-between mb-3.5">
                                            <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#43240F] text-[#DDF146]">
                                                LIVE TRACKER
                                            </span>
                                            <CheckCircle2 className="w-4 h-4 text-[#00A87E]" aria-hidden="true" />
                                        </div>

                                        <p className="text-sm font-extrabold leading-snug mb-1.5">
                                            {previewRows[0]?.judul}
                                        </p>
                                        <p className="text-[11px] font-semibold text-[#43240F]/60 mb-4">
                                            {previewRows[0]?.kode_aduan}
                                        </p>

                                        <div className="space-y-2 bg-[#FBF6EC] rounded-xl p-3">
                                            <div className="flex items-center justify-between text-[11px] font-bold">
                                                <span>Progres Aduan</span>
                                                <span className="text-[#00A87E]">100%</span>
                                            </div>
                                            <div className="h-2 rounded-full bg-[#43240F]/10 overflow-hidden">
                                                <div className="h-full w-full rounded-full bg-[#00A87E]" />
                                            </div>
                                        </div>

                                        <div className="mt-3.5 pt-3 border-t border-[#43240F]/10 flex items-center justify-between text-[11px] font-bold">
                                            <span className="text-[#43240F]/65">Total Masuk</span>
                                            <span className="px-2.5 py-0.5 rounded-full bg-[#DDF146] text-[#43240F]">
                                                {totalAduan > 0 ? `${totalAduan} Aduan` : '24/7 Aktif'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Lime Circle Badge bottom-left of visual */}
                                <div className="absolute bottom-2 left-2 sm:left-4 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#DDF146] text-[#43240F] flex flex-col items-center justify-center shadow-lg border-2 border-white/40 -rotate-6">
                                    <span className="text-3xl sm:text-4xl font-extrabold leading-none">6</span>
                                    <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-center leading-tight mt-1">
                                        Kategori
                                        <br />
                                        Utama
                                    </span>
                                </div>

                                {/* 3 Stacked Circular Category Thumbnails on right edge */}
                                <div className="hidden sm:flex flex-col gap-3.5 absolute right-0 top-1/2 -translate-y-1/2">
                                    <a href="#kategori" title="Infrastruktur" className="w-14 h-14 rounded-full bg-[#009999] border-2 border-white shadow-md flex items-center justify-center text-white text-xs font-extrabold hover:scale-110 transition-transform">
                                        INF
                                    </a>
                                    <a href="#kategori" title="Air & Sanitasi" className="w-14 h-14 rounded-full bg-[#9B51E0] border-2 border-white shadow-md flex items-center justify-center text-white text-xs font-extrabold hover:scale-110 transition-transform">
                                        AIR
                                    </a>
                                    <a href="#kategori" title="Penerangan" className="w-14 h-14 rounded-full bg-[#BE185D] border-2 border-white shadow-md flex items-center justify-center text-white text-xs font-extrabold hover:scale-110 transition-transform">
                                        PJU
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── Section 2: Keunggulan ("Pelayanan yang lebih cepat & transparan.") ─── */}
                <section id="keunggulan" className="max-w-[1360px] mx-auto px-5 sm:px-9 py-16 lg:py-24">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mb-12">
                        <div className="md:col-span-7">
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FA5C46] mb-3">
                                MENGAPA LAPOR WARGA
                            </p>
                            <h2 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.06] tracking-tight text-[#43240F]">
                                Pelayanan yang lebih
                                <br />
                                cepat &amp; <span className="font-serif-italic font-normal">transparan.</span>
                            </h2>
                        </div>

                        <div className="md:col-span-5">
                            <div className="w-11 h-11 rounded-full bg-white border border-[#43240F]/10 shadow-sm flex items-center justify-center mb-3.5">
                                <ShieldCheck className="w-5 h-5 text-[#4E5D1A]" aria-hidden="true" />
                            </div>
                            <p className="text-sm sm:text-base text-[#43240F]/75 leading-relaxed">
                                Lapor Warga menghubungkan masyarakat langsung dengan petugas terkait untuk penanganan aduan yang terukur, terdokumentasi, dan akuntabel.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {FEATURES.map((feat) => {
                            const Icon = feat.icon;
                            return (
                                <div
                                    key={feat.num}
                                    className={`${feat.bg} rounded-3xl p-7 flex flex-col justify-between min-h-[220px] transition-transform duration-200 hover:-translate-y-1`}
                                >
                                    <div className="flex items-center justify-between mb-8">
                                        <span className="w-10 h-10 rounded-full bg-white/85 flex items-center justify-center text-[#43240F] shadow-xs">
                                            <Icon className="w-4 h-4" aria-hidden="true" />
                                        </span>
                                        <span className="text-xs font-bold text-[#43240F]/55">{feat.num}</span>
                                    </div>
                                    <div>
                                        <h3 className="text-base sm:text-lg font-extrabold text-[#43240F] mb-2">
                                            {feat.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-[#43240F]/75 leading-relaxed">
                                            {feat.desc}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* ─── Section 3: Dark Brown Showcase ("Pengaduan terbaru dari warga.") ─── */}
                <section id="kategori" className="relative bg-[#43240F] text-[#FBF6EC] py-20 lg:py-28 overflow-hidden">
                    {/* Decorative corner sparkles */}
                    <Sparkles className="hidden lg:block absolute top-14 left-14 w-6 h-6 text-[#FBF6EC]/20" aria-hidden="true" />
                    <Sparkles className="hidden lg:block absolute top-28 right-16 w-5 h-5 text-[#FBF6EC]/20" aria-hidden="true" />

                    <div className="max-w-[1360px] mx-auto px-5 sm:px-9">
                        <div className="text-center max-w-2xl mx-auto mb-14">
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8D5B7] mb-3">
                                LAPORAN TERKINI
                            </p>
                            <h2 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.06] tracking-tight mb-4">
                                Pengaduan terbaru.
                                <br />
                                <span className="font-serif-italic font-normal">Terpantau terbuka.</span>
                            </h2>
                            <p className="text-sm sm:text-base text-[#FBF6EC]/75 leading-relaxed">
                                Beberapa aspirasi dan laporan terbaru dari warga yang sedang diverifikasi maupun ditindaklanjuti petugas.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {latestComplaints.map((item) => (
                                <Link
                                    key={item.id}
                                    href={item.href}
                                    className="group bg-white text-[#43240F] rounded-3xl p-3.5 shadow-md hover:-translate-y-1 transition-transform duration-200 flex flex-col"
                                >
                                    <div className={`relative h-52 sm:h-56 rounded-2xl overflow-hidden ${item.bg}`}>
                                        <span className={`absolute top-3.5 left-3.5 z-10 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-xs ${item.tagCls}`}>
                                            {item.tag}
                                        </span>
                                        {item.fotoUrl ? (
                                            <img
                                                src={item.fotoUrl}
                                                alt={item.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                        ) : (
                                            <div className="w-full h-full group-hover:scale-105 transition-transform duration-300">
                                                {item.illustration}
                                            </div>
                                        )}
                                    </div>

                                    <div className="pt-4 pb-2 px-2 flex-1 flex flex-col justify-between">
                                        <div className="flex items-center justify-between gap-2 mb-2">
                                            <h3 className="text-base sm:text-lg font-extrabold tracking-tight line-clamp-1">
                                                {item.title}
                                            </h3>
                                            <span className={`${item.codeBg} text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shrink-0 uppercase`}>
                                                {item.code}
                                            </span>
                                        </div>
                                        <p className="text-xs sm:text-sm text-[#43240F]/70 leading-relaxed line-clamp-2">
                                            {item.desc}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── Section 4: Split Alur Penanganan Card ─── */}
                <section className="max-w-[1360px] mx-auto px-5 sm:px-9 py-20 lg:py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                        {/* Left Visual Card: 3-Step Flow */}
                        <div className="lg:col-span-6 relative rounded-[32px] overflow-hidden bg-gradient-to-br from-[#FCDCC3] via-[#FA5C46]/20 to-[#CCE6D0] min-h-[380px] sm:min-h-[440px] p-7 sm:p-9 flex flex-col justify-between border border-[#43240F]/10">
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-white/90 text-[#43240F]">
                                        3 LANGKAH MUDAH
                                    </span>
                                    <span className="text-xs font-bold text-[#43240F]/70">
                                        Respons &lt; 24 Jam
                                    </span>
                                </div>

                                {[
                                    {
                                        step: '01',
                                        title: 'Kirim Laporan & Bukti Foto',
                                        desc: 'Lampirkan detail permasalahan beserta titik lokasi kejadian.',
                                        badge: 'Pelaporan',
                                        badgeCls: 'bg-[#FCDCC3] text-[#43240F]',
                                    },
                                    {
                                        step: '02',
                                        title: 'Verifikasi & Koordinasi Unit',
                                        desc: 'Petugas memvalidasi aduan dan meneruskan ke instansi terkait.',
                                        badge: 'Koordinasi',
                                        badgeCls: 'bg-violet-100 text-violet-800',
                                    },
                                    {
                                        step: '03',
                                        title: 'Tindak Lanjut Hingga Tuntas',
                                        desc: 'Pantau riwayat status dan komentar petugas secara terbuka.',
                                        badge: 'Selesai',
                                        badgeCls: 'bg-[#DDF146] text-[#43240F]',
                                    },
                                ].map((flow) => (
                                    <div
                                        key={flow.step}
                                        className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-white flex items-center justify-between gap-3"
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <span className="w-8 h-8 rounded-full bg-[#43240F] text-[#DDF146] text-[11px] font-extrabold flex items-center justify-center shrink-0">
                                                {flow.step}
                                            </span>
                                            <div className="min-w-0">
                                                <p className="text-sm font-bold text-[#43240F] truncate">{flow.title}</p>
                                                <p className="text-[11px] text-[#43240F]/65 truncate">{flow.desc}</p>
                                            </div>
                                        </div>
                                        <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full shrink-0 ${flow.badgeCls}`}>
                                            {flow.badge}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Bottom-left white overlay pill matching reference */}
                            <div className="inline-flex items-center gap-3 bg-white rounded-full px-4 py-2.5 shadow-md self-start mt-4">
                                <span className="w-8 h-8 rounded-full bg-[#FA5C46] text-white flex items-center justify-center shrink-0">
                                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                                </span>
                                <div className="pr-2">
                                    <p className="text-xs font-extrabold leading-tight text-[#43240F]">
                                        Penanganan Terstruktur
                                    </p>
                                    <p className="text-[11px] text-[#43240F]/65 leading-tight">
                                        Dari laporan masuk hingga selesai ditangani
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Dark Brown Card */}
                        <div className="lg:col-span-6 relative overflow-hidden rounded-[32px] bg-[#43240F] text-[#FBF6EC] p-9 sm:p-14 flex flex-col justify-center">
                            <Sparkles className="absolute top-8 right-8 w-6 h-6 text-[#FBF6EC]/25" aria-hidden="true" />
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full border border-[#FBF6EC]/15" aria-hidden="true" />

                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8D5B7] mb-3">
                                ALUR PENANGANAN
                            </p>
                            <h2 className="text-4xl sm:text-5xl font-extrabold leading-[1.06] tracking-tight mb-5">
                                Setiap suara
                                <br />
                                <span className="font-serif-italic font-normal">ditindaklanjuti.</span>
                            </h2>
                            <p className="text-sm sm:text-base text-[#FBF6EC]/75 leading-relaxed mb-8 max-w-md">
                                Mulai dari pelaporan hingga koordinasi lintas unit, setiap tahapan tercatat rapi agar warga dapat memantau progres penanganannya kapan saja.
                            </p>

                            <div>
                                <Link
                                    href={isLoggedIn ? route('pengaduan.create') : route('login')}
                                    className="inline-flex items-center gap-2.5 bg-[#FA5C46] text-white text-sm font-bold px-6 py-3.5 rounded-full hover:bg-[#E54B35] transition-colors shadow-sm"
                                >
                                    <span className="w-2 h-2 rounded-full bg-white" aria-hidden="true" />
                                    <span>Buat Pengaduan Sekarang</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── Section 5: FAQ Accordion ─── */}
                <section id="faq" className="max-w-[1360px] mx-auto px-5 sm:px-9 pb-24 pt-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        {/* Left Column */}
                        <div className="lg:col-span-5">
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FA5C46] mb-3">
                                FAQ
                            </p>
                            <h2 className="text-4xl sm:text-5xl font-extrabold leading-[1.06] tracking-tight text-[#43240F] mb-5">
                                Pertanyaan yang
                                <br />
                                sering ditanyakan
                                <br />
                                <span className="font-serif-italic font-normal">warga.</span>
                            </h2>
                            <p className="text-sm sm:text-base text-[#43240F]/75 leading-relaxed mb-7 max-w-sm">
                                Masih bingung cara membuat laporan atau memantau status aduan? Temukan jawabannya di sini.
                            </p>
                            <Link
                                href={isLoggedIn ? route('pengaduan.create') : route('login')}
                                className="inline-flex items-center gap-2.5 bg-white border border-[#43240F]/15 text-[#43240F] text-sm font-bold px-6 py-3.5 rounded-full hover:bg-[#43240F] hover:text-[#FBF6EC] transition-colors shadow-xs"
                            >
                                <span className="w-2.5 h-2.5 rounded-full bg-[#FA5C46]" aria-hidden="true" />
                                <span>Hubungi &amp; Lapor Sekarang</span>
                            </Link>
                        </div>

                        {/* Right Column: Native <details> Accordion */}
                        <div className="lg:col-span-7 faq-accordion space-y-3">
                            {FAQS.map((item, idx) => (
                                <details
                                    key={item.q}
                                    name="faq"
                                    open={idx === 0}
                                    className="group bg-white rounded-2xl border border-[#43240F]/8 px-6 py-5 shadow-2xs"
                                >
                                    <summary className="flex items-center justify-between gap-4 cursor-pointer text-sm sm:text-base font-bold text-[#43240F] select-none">
                                        <span>{item.q}</span>
                                        <span className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-[#FBF6EC] text-[#43240F] group-open:bg-[#DDF146] transition-colors">
                                            <Plus className="w-4 h-4 group-open:hidden" aria-hidden="true" />
                                            <Minus className="w-4 h-4 hidden group-open:block" aria-hidden="true" />
                                        </span>
                                    </summary>
                                    <p className="pt-3.5 text-xs sm:text-sm text-[#43240F]/75 leading-relaxed">
                                        {item.a}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── Section 6: Olive Green Track Aduan + Footer ─── */}
                <footer className="bg-[#4E5D1A] text-[#FBF6EC] pt-20 pb-10">
                    <div className="max-w-[1360px] mx-auto px-5 sm:px-9">
                        {/* Top Track Report Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-16 border-b border-white/15">
                            <div className="lg:col-span-6">
                                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#DDF146] mb-3">
                                    LACAK PENGADUAN
                                </p>
                                <h2 className="text-4xl sm:text-5xl font-extrabold leading-[1.06] tracking-tight mb-4">
                                    Cek kode aduan.
                                    <br />
                                    Pantau progres <span className="font-serif-italic font-normal">secara</span>
                                    <br />
                                    <span className="font-serif-italic font-normal">langsung.</span>
                                </h2>
                                <p className="text-sm sm:text-base text-white/80 max-w-md leading-relaxed">
                                    Masukkan kode aduan atau kata kunci laporan untuk melihat status penanganan terbaru di portal publik.
                                </p>
                            </div>

                            <div className="lg:col-span-6 lg:pl-8">
                                <form onSubmit={handleTrackSubmit} className="flex items-center bg-white/12 border border-white/15 rounded-full p-1.5 max-w-md">
                                    <label htmlFor="track-kode-input" className="sr-only">Kode Aduan</label>
                                    <input
                                        id="track-kode-input"
                                        type="text"
                                        value={trackCode}
                                        onChange={(e) => setTrackCode(e.target.value)}
                                        placeholder="Cari kode aduan (mis. ADU20260001)..."
                                        className="flex-1 bg-transparent border-0 text-xs sm:text-sm text-white placeholder:text-white/60 focus:ring-0 px-4 py-2"
                                    />
                                    <button
                                        type="submit"
                                        className="inline-flex items-center gap-1.5 bg-[#DDF146] text-[#43240F] text-xs font-extrabold px-5 py-2.5 rounded-full hover:bg-[#cce035] transition-colors shrink-0"
                                    >
                                        <span>Lacak Aduan</span>
                                    </button>
                                </form>
                                <p className="text-[11px] text-white/65 mt-2.5 pl-2">
                                    Terhubung langsung dengan data pengaduan publik Lapor Warga.
                                </p>
                            </div>
                        </div>

                        {/* Middle Footer Links */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 py-12">
                            <div className="lg:col-span-4">
                                <Link href="/" className="inline-flex items-center gap-2.5 mb-3">
                                    <img src="/images/logo/lapor-warga-symbol.svg" alt="Lapor Warga" className="w-7 h-7 rounded-lg" />
                                    <span className="font-extrabold text-base tracking-tight uppercase">LAPOR WARGA</span>
                                </Link>
                                <p className="text-xs text-white/75 leading-relaxed max-w-xs mb-2">
                                    Kanal resmi aspirasi dan pengaduan masyarakat yang cepat, terukur, dan transparan.
                                </p>
                                <p className="text-xs font-semibold text-[#DDF146]">
                                    {totalAduan > 0 ? `${totalAduan} laporan tercatat di sistem` : 'Layanan aktif 24/7'}
                                </p>
                            </div>

                            <div className="lg:col-span-2">
                                <h3 className="text-xs font-extrabold uppercase tracking-wider text-white/60 mb-3">Jelajahi</h3>
                                <ul className="space-y-2 text-xs text-white/85 font-medium">
                                    <li><a href="#kategori" className="hover:text-[#DDF146]">Aduan Terbaru</a></li>
                                    <li><a href="#keunggulan" className="hover:text-[#DDF146]">Keunggulan</a></li>
                                    <li><a href="#faq" className="hover:text-[#DDF146]">FAQ</a></li>
                                    <li><Link href={route('pengaduan.publik')} className="hover:text-[#DDF146]">Laporan Publik</Link></li>
                                </ul>
                            </div>

                            <div className="lg:col-span-2">
                                <h3 className="text-xs font-extrabold uppercase tracking-wider text-white/60 mb-3">Layanan</h3>
                                <ul className="space-y-2 text-xs text-white/85 font-medium">
                                    <li>
                                        <Link href={isLoggedIn ? route('pengaduan.create') : route('login')} className="hover:text-[#DDF146]">
                                            Buat Pengaduan
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href={isLoggedIn ? route('dashboard') : route('login')} className="hover:text-[#DDF146]">
                                            {isLoggedIn ? 'Dashboard' : 'Masuk Akun'}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href={route('register')} className="hover:text-[#DDF146]">
                                            Daftar Warga
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                            <div className="lg:col-span-4">
                                <div className="rounded-2xl bg-white/10 border border-white/10 p-5">
                                    <p className="text-sm font-bold leading-snug mb-4">
                                        Ada kendala fasilitas di sekitar Anda?
                                    </p>
                                    <Link
                                        href={isLoggedIn ? route('pengaduan.create') : route('login')}
                                        className="inline-flex items-center gap-2 bg-white text-[#43240F] text-xs font-extrabold px-5 py-2.5 rounded-full hover:bg-[#DDF146] transition-colors"
                                    >
                                        <span className="w-2 h-2 rounded-full bg-[#4E5D1A]" aria-hidden="true" />
                                        <span>Buat Laporan</span>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Copyright Bar */}
                        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/65">
                            <div className="flex flex-wrap items-center gap-3">
                                <a href="#keunggulan" className="hover:text-white">Tentang Layanan</a>
                                <span>•</span>
                                <a href="#faq" className="hover:text-white">Pertanyaan Umum</a>
                                <span>•</span>
                                <Link href={route('pengaduan.publik')} className="hover:text-white">Portal Publik</Link>
                            </div>
                            <p>© 2026 Lapor Warga. Seluruh hak cipta dilindungi.</p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
