import AppLayout from '@/Layouts/AppLayout';
import ApplicationLogo from '@/Components/ApplicationLogo';
import Avatar from '@/Components/Avatar';
import PengaduanFilter from '@/Components/pengaduan/PengaduanFilter';
import ReportStatusTimeline from '@/Components/pengaduan/ReportStatusTimeline';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import {
    Search,
    MapPin,
    Calendar,
    MessageSquare,
    LayoutGrid,
    List,
    X,
    FileText,
    ArrowRight,
    Plus,
    Menu,
    Sparkles,
} from 'lucide-react';

const STATUS = {
    menunggu: { bg: 'bg-amber-50 border border-amber-200', text: 'text-amber-800', dot: 'bg-amber-500', label: 'Menunggu' },
    diproses: { bg: 'bg-blue-50 border border-blue-200',   text: 'text-blue-800',  dot: 'bg-blue-500',  label: 'Diproses' },
    selesai:  { bg: 'bg-emerald-50 border border-emerald-200', text: 'text-emerald-800', dot: 'bg-emerald-500', label: 'Selesai' },
    ditolak:  { bg: 'bg-red-50 border border-red-200',     text: 'text-red-700',   dot: 'bg-red-500',   label: 'Ditolak' },
};

const KATEGORI_COLOR = {
    infrastruktur: 'bg-orange-50 text-orange-700 border border-orange-200/70',
    pelayanan:     'bg-cyan-50 text-cyan-700 border border-cyan-200/70',
    keamanan:      'bg-red-50 text-red-700 border border-red-200/70',
    lingkungan:    'bg-emerald-50 text-emerald-700 border border-emerald-200/70',
    lainnya:       'bg-[#18181B]/5 text-[#18181B]/70 border border-[#18181B]/10',
};

function formatDate(dateString, withYear = false) {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        ...(withYear ? { year: 'numeric' } : {}),
    });
}

function ComplaintThumbnail({ src, alt, priority = false, isWarm = false, className = '' }) {
    const [failed, setFailed] = useState(false);

    if (!src || failed) {
        return (
            <div className={`w-full h-full flex flex-col items-center justify-center gap-1.5 ${
                isWarm ? 'bg-[#43240F]/[0.04] text-[#43240F]/40' : 'bg-[#18181B]/[0.04] text-[#18181B]/35'
            } ${className}`}>
                <FileText className="w-6 h-6" />
                <span className="text-[11px] font-medium">Tanpa foto</span>
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover ${className}`}
        />
    );
}

function PublicShell({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-[#FBF6EC] text-[#43240F] selection:bg-[#FA5C46] selection:text-white">
            {/* Top Announcement Strip */}
            <div className="bg-[#43240F] text-[#FBF6EC] text-[11px] font-bold py-2.5 px-4 text-center tracking-[0.12em] uppercase">
                <Link href="/login" className="inline-flex items-center gap-2 hover:underline">
                    <Sparkles className="w-3.5 h-3.5 text-[#DDF146]" aria-hidden="true" />
                    <span>Masuk atau daftar untuk menyampaikan laporan lingkungan Anda</span>
                </Link>
            </div>

            {/* Header / Navbar */}
            <header className="sticky top-0 z-40 bg-[#FBF6EC]/95 backdrop-blur-sm border-b border-[#43240F]/10">
                <div className="max-w-[1360px] mx-auto px-5 sm:px-9 h-20 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-9">
                        <Link href="/" className="flex items-center gap-2.5 shrink-0 focus:outline-none">
                            <img src="/images/logo/lapor-warga-symbol.svg" alt="Lapor Warga" className="w-8 h-8 rounded-lg shadow-xs" />
                            <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#43240F] uppercase">
                                LAPOR WARGA
                            </span>
                        </Link>

                        <nav aria-label="Navigasi publik" className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#43240F]/80">
                            <Link
                                href="/"
                                className="hover:text-[#FA5C46] transition-colors py-1"
                            >
                                Beranda
                            </Link>
                            <Link
                                href="/pengaduan/publik"
                                aria-current="page"
                                className="font-bold text-[#43240F] border-b-2 border-[#FA5C46] py-1"
                            >
                                Laporan Publik
                            </Link>
                        </nav>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <Link
                            href="/login"
                            className="hidden sm:inline-flex items-center h-10 px-4 rounded-full border border-[#43240F]/20 text-sm font-semibold text-[#43240F] hover:bg-white transition-colors"
                        >
                            Masuk
                        </Link>
                        <Link
                            href="/register"
                            className="hidden sm:inline-flex items-center gap-2.5 h-10 px-5 rounded-full bg-[#43240F] hover:bg-[#5A3217] text-[#FBF6EC] text-sm font-bold transition-colors"
                        >
                            <span className="w-4 h-4 rounded-full bg-[#DDF146]/25 flex items-center justify-center" aria-hidden="true">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#DDF146]" />
                            </span>
                            <span>Daftar</span>
                        </Link>

                        {/* Mobile Popover Trigger */}
                        <button
                            type="button"
                            popovertarget="public-mobile-nav"
                            popovertargetaction="toggle"
                            aria-label="Buka menu navigasi"
                            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#43240F]/15 bg-white text-[#43240F]"
                        >
                            <Menu className="w-5 h-5" aria-hidden="true" />
                        </button>

                        <div
                            id="public-mobile-nav"
                            popover="auto"
                            className="m-0 ml-auto mr-4 mt-20 w-72 rounded-2xl bg-[#FBF6EC] border border-[#43240F]/15 p-5 shadow-xl text-[#43240F]"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <span className="font-extrabold text-sm uppercase tracking-tight">Menu</span>
                                <button
                                    type="button"
                                    popovertarget="public-mobile-nav"
                                    popovertargetaction="hide"
                                    aria-label="Tutup menu"
                                    className="w-8 h-8 rounded-full bg-[#43240F]/10 flex items-center justify-center"
                                >
                                    <X className="w-4 h-4" aria-hidden="true" />
                                </button>
                            </div>
                            <ul className="space-y-3 text-sm font-semibold">
                                <li><Link href="/" className="block py-1 hover:text-[#FA5C46]">Beranda</Link></li>
                                <li>
                                    <Link
                                        href="/pengaduan/publik"
                                        aria-current="page"
                                        className="block py-1 font-bold text-[#FA5C46]"
                                    >
                                        Laporan Publik
                                    </Link>
                                </li>
                            </ul>
                            <div className="mt-5 pt-4 border-t border-[#43240F]/10 flex flex-col gap-2">
                                <Link
                                    href="/login"
                                    className="w-full inline-flex items-center justify-center border border-[#43240F]/20 bg-white text-[#43240F] text-xs font-bold px-4 py-2.5 rounded-full"
                                >
                                    Masuk
                                </Link>
                                <Link
                                    href="/register"
                                    className="w-full inline-flex items-center justify-center gap-2 bg-[#43240F] text-[#FBF6EC] text-xs font-bold px-4 py-2.5 rounded-full"
                                >
                                    <span className="w-2 h-2 rounded-full bg-[#DDF146]" aria-hidden="true" />
                                    <span>Daftar Akun</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <section className="max-w-[1360px] mx-auto w-full px-5 sm:px-9 pt-8 sm:pt-10 pb-2">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[#43240F]/12">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] bg-[#DDF146] text-[#43240F] px-3 py-1 rounded-full mb-3">
                            Portal Transparansi
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#43240F] tracking-tight leading-[1.1] mb-2">
                            Pengaduan <span className="font-serif-italic font-normal">Publik</span>
                        </h1>
                        <p className="text-sm sm:text-base text-[#43240F]/70 leading-relaxed">
                            Pantau laporan masyarakat yang masuk beserta status penanganannya secara terbuka.
                        </p>
                    </div>

                    <Link
                        href="/login"
                        className="inline-flex items-center justify-center gap-2.5 h-11 px-6 rounded-full bg-[#43240F] hover:bg-[#5A3217] text-[#FBF6EC] text-sm font-bold transition-colors self-start md:self-auto flex-shrink-0 shadow-xs"
                    >
                        <Plus className="w-4 h-4 text-[#DDF146]" />
                        <span>Buat Pengaduan</span>
                    </Link>
                </div>
            </section>

            <main className="max-w-[1360px] mx-auto w-full px-5 sm:px-9 py-6 flex-1">
                {children}
            </main>

            <footer className="bg-[#4E5D1A] text-[#FBF6EC] py-10 px-5 sm:px-9 mt-10">
                <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
                    <Link href="/" className="inline-flex items-center gap-2.5">
                        <img src="/images/logo/lapor-warga-symbol.svg" alt="Lapor Warga" className="w-7 h-7 rounded-lg" />
                        <span className="font-extrabold text-sm tracking-tight uppercase text-[#FBF6EC]">
                            LAPOR WARGA
                        </span>
                    </Link>
                    <p className="text-xs text-white/75 text-center">
                        © {new Date().getFullYear()} Lapor Warga. Layanan aspirasi & pengaduan masyarakat.
                    </p>
                    <div className="flex items-center gap-5 text-xs font-semibold text-white/85">
                        <Link href="/" className="hover:text-[#DDF146] transition-colors">Beranda</Link>
                        <Link href="/login" className="hover:text-[#DDF146] transition-colors">Masuk</Link>
                        <Link href="/register" className="hover:text-[#DDF146] transition-colors">Daftar</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default function PengaduanPublik({ pengaduans, filters }) {
    const { auth } = usePage().props;
    const user = auth?.user ?? null;
    const isGuest = !user;

    const [view, setView] = useState('grid');
    const [selected, setSelected] = useState(null);
    const dialogRef = useRef(null);

    const handleFilter = (params) => {
        router.get('/pengaduan/publik', params, { preserveState: true, replace: true });
    };

    const handleResetFilter = () => {
        router.get('/pengaduan/publik', {}, { preserveState: true, replace: true });
    };

    const safePengaduans = pengaduans?.data ?? [];
    const hasActiveFilter = Boolean(filters?.search || filters?.status || filters?.kategori);

    const openDetail = (item) => {
        setSelected(item);
        requestAnimationFrame(() => {
            if (dialogRef.current && !dialogRef.current.open) {
                dialogRef.current.showModal();
            }
        });
    };

    const closeDetail = () => {
        dialogRef.current?.close();
    };

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

        const isOutside = (e) => {
            const r = dialog.getBoundingClientRect();
            return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };

        let pressedOutside = false;
        const onPointerDown = (e) => {
            if (dialog.open) pressedOutside = isOutside(e);
        };
        const onPointerUp = (e) => {
            if (dialog.open && pressedOutside && isOutside(e)) dialog.close();
            pressedOutside = false;
        };

        dialog.addEventListener('pointerdown', onPointerDown);
        dialog.addEventListener('pointerup', onPointerUp);
        return () => {
            dialog.removeEventListener('pointerdown', onPointerDown);
            dialog.removeEventListener('pointerup', onPointerUp);
        };
    }, []);

    const canViewFullPage = (item) => {
        if (!user || !item) return false;
        return user.role === 'admin' || user.role === 'petugas' || user.id === item.user_id;
    };

    const t = isGuest
        ? {
              text: 'text-[#43240F]',
              textMuted: 'text-[#43240F]/65',
              textSubtle: 'text-[#43240F]/45',
              textBody: 'text-[#43240F]/75',
              border: 'border-[#43240F]/12',
              borderSoft: 'border-[#43240F]/10',
              card: 'bg-white rounded-2xl border border-[#43240F]/12',
              cardInteractive: 'bg-white rounded-2xl border border-[#43240F]/12 overflow-hidden hover:border-[#43240F]/30 hover:shadow-md transition-all text-left flex flex-col group focus:outline-none focus:ring-2 focus:ring-[#43240F]',
              listRow: 'w-full text-left flex flex-col sm:flex-row sm:items-center gap-4 p-4 sm:px-5 sm:py-4 hover:bg-[#FBF6EC]/60 transition-colors group focus:outline-none focus:bg-[#FBF6EC]/80',
              toggleActive: 'bg-[#43240F] text-[#FBF6EC]',
              toggleIdle: 'text-[#43240F]/60 hover:text-[#43240F] hover:bg-[#FBF6EC]',
              primaryBtn: 'bg-[#43240F] hover:bg-[#5A3217] text-[#FBF6EC]',
              emptyIconBox: 'w-12 h-12 bg-[#FBF6EC] rounded-2xl flex items-center justify-center mx-auto mb-3.5',
              pageIdle: 'text-[#43240F]/65 hover:bg-[#FBF6EC] hover:text-[#43240F]',
              dialog: 'w-[calc(100%-2rem)] max-w-2xl rounded-2xl bg-white text-[#43240F] p-0 shadow-2xl border border-[#43240F]/15 backdrop:bg-[#43240F]/45 backdrop:backdrop-blur-xs m-auto',
              dialogClose: 'w-8 h-8 rounded-full hover:bg-[#FBF6EC] flex items-center justify-center text-[#43240F]/60 hover:text-[#43240F] transition-colors flex-shrink-0',
              dialogFooter: 'px-5 sm:px-6 py-4 bg-[#FBF6EC]/80 border-t border-[#43240F]/10 flex flex-wrap items-center justify-between gap-3',
              selesaiBadge: { bg: 'bg-[#DDF146]/55 border border-[#4E5D1A]/25', text: 'text-[#43240F]', dot: 'bg-[#4E5D1A]', label: 'Selesai' },
              lainnyaKategori: 'bg-[#43240F]/5 text-[#43240F]/75 border border-[#43240F]/15',
          }
        : {
              text: 'text-[#18181B]',
              textMuted: 'text-[#18181B]/65',
              textSubtle: 'text-[#18181B]/45',
              textBody: 'text-[#18181B]/75',
              border: 'border-[#18181B]/10',
              borderSoft: 'border-[#18181B]/5',
              card: 'bg-white rounded-2xl border border-[#18181B]/10',
              cardInteractive: 'bg-white rounded-2xl border border-[#18181B]/10 overflow-hidden hover:border-[#18181B]/25 hover:shadow-md transition-all text-left flex flex-col group focus:outline-none focus:ring-2 focus:ring-[#18181B]',
              listRow: 'w-full text-left flex flex-col sm:flex-row sm:items-center gap-4 p-4 sm:px-5 sm:py-4 hover:bg-[#FAFAFA]/50 transition-colors group focus:outline-none focus:bg-[#FAFAFA]/70',
              toggleActive: 'bg-[#18181B] text-white',
              toggleIdle: 'text-[#18181B]/55 hover:text-[#18181B] hover:bg-[#FAFAFA]',
              primaryBtn: 'bg-[#18181B] hover:bg-[#27272A] text-white',
              emptyIconBox: 'w-12 h-12 bg-[#FAFAFA] rounded-2xl flex items-center justify-center mx-auto mb-3.5',
              pageIdle: 'text-[#18181B]/60 hover:bg-[#FAFAFA] hover:text-[#18181B]',
              dialog: 'w-[calc(100%-2rem)] max-w-2xl rounded-2xl bg-white text-[#18181B] p-0 shadow-2xl border border-[#18181B]/10 backdrop:bg-[#18181B]/50 backdrop:backdrop-blur-xs m-auto',
              dialogClose: 'w-8 h-8 rounded-full hover:bg-[#FAFAFA] flex items-center justify-center text-[#18181B]/60 hover:text-[#18181B] transition-colors flex-shrink-0',
              dialogFooter: 'px-5 sm:px-6 py-4 bg-[#FAFAFA]/60 border-t border-[#18181B]/10 flex flex-wrap items-center justify-between gap-3',
              selesaiBadge: STATUS.selesai,
              lainnyaKategori: KATEGORI_COLOR.lainnya,
          };

    const getStatusMeta = (status) => {
        if (status === 'selesai') return t.selesaiBadge;
        return STATUS[status] ?? STATUS.menunggu;
    };

    const getKategoriColor = (kategori) => {
        if (!kategori || !KATEGORI_COLOR[kategori] || kategori === 'lainnya') {
            return t.lainnyaKategori;
        }
        return KATEGORI_COLOR[kategori];
    };

    const content = (
        <>
            {!isGuest && (
                <div className="mb-5">
                    <p className="text-sm text-[#18181B]/60">
                        Lihat seluruh pengaduan masyarakat yang telah dilaporkan secara terbuka.
                    </p>
                </div>
            )}

            <PengaduanFilter filters={filters} onFilter={handleFilter} theme={isGuest ? 'public' : 'default'} />

            {/* Toolbar: count + view toggle */}
            <div className="flex items-center justify-between gap-3 mb-5">
                <p className={`text-sm ${t.textMuted}`}>
                    Menampilkan{' '}
                    <span className={`font-bold ${t.text}`}>{pengaduans?.total ?? 0}</span>{' '}
                    pengaduan
                </p>

                <div
                    role="group"
                    aria-label="Mode tampilan"
                    className={`inline-flex items-center bg-white border ${t.border} rounded-xl p-1 gap-1`}
                >
                    <button
                        type="button"
                        onClick={() => setView('grid')}
                        aria-pressed={view === 'grid'}
                        aria-label="Tampilan kisi"
                        className={`h-8 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                            view === 'grid' ? t.toggleActive : t.toggleIdle
                        }`}
                    >
                        <LayoutGrid className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Kisi</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => setView('list')}
                        aria-pressed={view === 'list'}
                        aria-label="Tampilan daftar"
                        className={`h-8 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                            view === 'list' ? t.toggleActive : t.toggleIdle
                        }`}
                    >
                        <List className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Daftar</span>
                    </button>
                </div>
            </div>

            {/* Empty state */}
            {safePengaduans.length === 0 && (
                <div className={`${t.card} py-16 px-6 text-center`}>
                    <div className={t.emptyIconBox}>
                        <Search className={`w-5 h-5 ${t.textSubtle}`} />
                    </div>
                    <h2 className={`text-base font-bold ${t.text} mb-1`}>
                        {hasActiveFilter ? 'Tidak ada pengaduan yang cocok' : 'Belum ada pengaduan'}
                    </h2>
                    <p className={`text-sm ${t.textMuted} max-w-sm mx-auto mb-5`}>
                        {hasActiveFilter
                            ? 'Coba ubah kata kunci pencarian atau reset filter untuk melihat seluruh laporan.'
                            : 'Belum ada laporan masyarakat yang masuk saat ini.'}
                    </p>
                    {hasActiveFilter && (
                        <button
                            type="button"
                            onClick={handleResetFilter}
                            className={`h-9 px-4 rounded-full text-xs font-bold transition-colors ${t.primaryBtn}`}
                        >
                            Reset Filter
                        </button>
                    )}
                </div>
            )}

            {/* Grid view */}
            {view === 'grid' && safePengaduans.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
                    {safePengaduans.map((p, idx) => {
                        const s = getStatusMeta(p.status);
                        const kc = getKategoriColor(p.kategori);

                        return (
                            <button
                                key={p.id}
                                type="button"
                                onClick={() => openDetail(p)}
                                className={t.cardInteractive}
                            >
                                <div className={`relative w-full aspect-video overflow-hidden border-b ${t.borderSoft}`}>
                                    <ComplaintThumbnail
                                        src={p.foto_url}
                                        alt={p.judul}
                                        priority={idx < 3}
                                        isWarm={isGuest}
                                        className="group-hover:scale-[1.03] transition-transform duration-300"
                                    />

                                    <div className="absolute top-3 right-3">
                                        <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm ${s.bg} ${s.text}`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                                            {s.label}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-4 sm:p-5 flex-1 flex flex-col w-full">
                                    <div className="flex items-center justify-between gap-2 mb-2">
                                        <span className={`text-[11px] font-mono ${t.textSubtle}`}>
                                            {p.kode_aduan}
                                        </span>
                                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md capitalize ${kc}`}>
                                            {p.kategori}
                                        </span>
                                    </div>

                                    <h2 className={`text-base font-bold ${t.text} leading-snug mb-1.5 line-clamp-2 transition-colors ${
                                        isGuest ? 'group-hover:text-[#FA5C46]' : ''
                                    }`}>
                                        {p.judul}
                                    </h2>

                                    {p.isi_laporan && (
                                        <p className={`text-xs sm:text-sm ${t.textMuted} leading-relaxed line-clamp-2 mb-4`}>
                                            {p.isi_laporan}
                                        </p>
                                    )}

                                    <div className={`mt-auto pt-3 border-t ${t.border} flex items-center justify-between gap-2 text-xs ${t.textMuted}`}>
                                        <div className="flex items-center gap-2 min-w-0">
                                            <Avatar user={p.user} size="sm" />
                                            <span className={`truncate font-medium ${t.textBody}`}>
                                                {p.user?.name ?? 'Warga'}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-3 flex-shrink-0">
                                            {p.tanggapans_count > 0 && (
                                                <span className="inline-flex items-center gap-1" title="Jumlah tanggapan">
                                                    <MessageSquare className="w-3.5 h-3.5" />
                                                    {p.tanggapans_count}
                                                </span>
                                            )}
                                            <span className="inline-flex items-center gap-1">
                                                <Calendar className="w-3.5 h-3.5" />
                                                {formatDate(p.tanggal_pengaduan)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}

            {/* List view */}
            {view === 'list' && safePengaduans.length > 0 && (
                <div className={`${t.card} divide-y ${isGuest ? 'divide-[#43240F]/10' : 'divide-[#18181B]/10'} overflow-hidden mb-6`}>
                    {safePengaduans.map((p, idx) => {
                        const s = getStatusMeta(p.status);
                        const kc = getKategoriColor(p.kategori);

                        return (
                            <button
                                key={p.id}
                                type="button"
                                onClick={() => openDetail(p)}
                                className={t.listRow}
                            >
                                <div className={`w-full sm:w-28 aspect-video sm:aspect-[4/3] rounded-xl overflow-hidden flex-shrink-0 border ${t.border}`}>
                                    <ComplaintThumbnail
                                        src={p.foto_url}
                                        alt={p.judul}
                                        priority={idx < 3}
                                        isWarm={isGuest}
                                    />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                        <span className={`text-[11px] font-mono ${t.textSubtle}`}>{p.kode_aduan}</span>
                                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md capitalize ${kc}`}>
                                            {p.kategori}
                                        </span>
                                    </div>

                                    <h2 className={`text-sm sm:text-base font-bold ${t.text} truncate mb-1 transition-colors ${
                                        isGuest ? 'group-hover:text-[#FA5C46]' : ''
                                    }`}>
                                        {p.judul}
                                    </h2>

                                    {p.isi_laporan && (
                                        <p className={`text-xs sm:text-sm ${t.textMuted} line-clamp-1 mb-2`}>
                                            {p.isi_laporan}
                                        </p>
                                    )}

                                    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs ${t.textMuted}`}>
                                        <span className={`inline-flex items-center gap-1.5 font-medium ${t.textBody}`}>
                                            <Avatar user={p.user} size="sm" />
                                            {p.user?.name ?? 'Warga'}
                                        </span>
                                        {p.lokasi && (
                                            <span className="inline-flex items-center gap-1 truncate max-w-[220px]">
                                                <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                                                <span className="truncate">{p.lokasi}</span>
                                            </span>
                                        )}
                                        {p.tanggapans_count > 0 && (
                                            <span className="inline-flex items-center gap-1">
                                                <MessageSquare className="w-3.5 h-3.5" />
                                                {p.tanggapans_count} tanggapan
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className={`flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 ${t.borderSoft}`}>
                                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${s.bg} ${s.text}`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                                        {s.label}
                                    </span>
                                    <span className={`text-xs ${t.textMuted} inline-flex items-center gap-1`}>
                                        <Calendar className="w-3.5 h-3.5" />
                                        {formatDate(p.tanggal_pengaduan, true)}
                                    </span>
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Pagination */}
            {pengaduans?.last_page > 1 && (
                <nav
                    aria-label="Navigasi halaman pengaduan"
                    className={`flex flex-col sm:flex-row items-center justify-between gap-3 ${t.card} px-5 py-3.5`}
                >
                    <p className={`text-xs sm:text-sm ${t.textMuted}`}>
                        Halaman <span className={`font-bold ${t.text}`}>{pengaduans.current_page}</span> dari{' '}
                        <span className={`font-bold ${t.text}`}>{pengaduans.last_page}</span>
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                        {pengaduans.links.map((link, i) => (
                            <Link
                                key={i}
                                href={link.url ?? '#'}
                                preserveState
                                className={`flex items-center justify-center min-w-[34px] h-8 px-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                                    link.active ? `${t.toggleActive} font-bold` : t.pageIdle
                                } ${!link.url ? 'opacity-35 pointer-events-none' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                </nav>
            )}

            {/* Native modal dialog for complaint preview */}
            <dialog
                ref={dialogRef}
                closedby="any"
                aria-labelledby="detail-dialog-title"
                onClose={() => setSelected(null)}
                className={t.dialog}
            >
                {selected && (() => {
                    const s = getStatusMeta(selected.status);
                    const kc = getKategoriColor(selected.kategori);

                    return (
                        <div className="flex flex-col max-h-[85dvh]">
                            <div className={`flex items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b ${t.border}`}>
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className={`text-xs font-mono ${t.textSubtle}`}>
                                        {selected.kode_aduan}
                                    </span>
                                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full ${s.bg} ${s.text}`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                                        {s.label}
                                    </span>
                                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-md capitalize ${kc}`}>
                                        {selected.kategori}
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    onClick={closeDetail}
                                    autoFocus
                                    aria-label="Tutup detail pengaduan"
                                    className={t.dialogClose}
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
                                <h1
                                    id="detail-dialog-title"
                                    className={`text-lg sm:text-xl font-extrabold ${t.text} leading-snug`}
                                >
                                    {selected.judul}
                                </h1>

                                {selected.foto_url && (
                                    <div className={`w-full aspect-video rounded-xl overflow-hidden border ${t.border} ${isGuest ? 'bg-[#FBF6EC]' : 'bg-[#FAFAFA]'}`}>
                                        <ComplaintThumbnail src={selected.foto_url} alt={selected.judul} priority isWarm={isGuest} />
                                    </div>
                                )}

                                <p className={`text-sm ${t.textBody} leading-relaxed whitespace-pre-line`}>
                                    {selected.isi_laporan || 'Tidak ada deskripsi tambahan.'}
                                </p>

                                <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t ${t.border} text-xs ${t.textMuted}`}>
                                    <div className="flex items-center gap-2">
                                        <Avatar user={selected.user} size="sm" />
                                        <div>
                                            <p className={`text-[11px] ${t.textSubtle}`}>Pelapor</p>
                                            <p className={`font-semibold ${t.text}`}>{selected.user?.name ?? 'Warga'}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className={`text-[11px] ${t.textSubtle}`}>Tanggal Laporan</p>
                                        <p className={`font-semibold ${t.text}`}>{formatDate(selected.tanggal_pengaduan, true)}</p>
                                    </div>
                                    {selected.lokasi && (
                                        <div className="sm:col-span-2">
                                            <p className={`text-[11px] ${t.textSubtle}`}>Lokasi</p>
                                            <p className={`font-semibold ${t.text} flex items-center gap-1.5 mt-0.5`}>
                                                <MapPin className={`w-3.5 h-3.5 ${t.text} flex-shrink-0`} />
                                                {selected.lokasi}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div className="pt-2">
                                    <ReportStatusTimeline
                                        pengaduan={selected}
                                        statusLogs={selected.status_logs ?? []}
                                    />
                                </div>
                            </div>

                            <div className={t.dialogFooter}>
                                {canViewFullPage(selected) ? (
                                    <Link
                                        href={`/pengaduan/${selected.id}`}
                                        className={`inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-bold transition-colors ${t.primaryBtn}`}
                                    >
                                        Buka Halaman Detail
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                ) : isGuest ? (
                                    <div className="flex flex-wrap items-center justify-between gap-3 w-full">
                                        <span className={`text-xs ${t.textMuted}`}>
                                            Ingin melaporkan masalah di sekitar Anda?
                                        </span>
                                        <Link
                                            href="/login"
                                            className={`inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-bold transition-colors ${t.primaryBtn}`}
                                        >
                                            Masuk untuk Melapor
                                        </Link>
                                    </div>
                                ) : (
                                    <span className={`text-xs ${t.textMuted}`}>
                                        {selected.tanggapans_count > 0
                                            ? `${selected.tanggapans_count} tanggapan petugas tercatat.`
                                            : 'Menunggu tindak lanjut petugas.'}
                                    </span>
                                )}
                            </div>
                        </div>
                    );
                })()}
            </dialog>
        </>
    );

    if (isGuest) {
        return (
            <PublicShell>
                <Head title="Pengaduan Publik" />
                {content}
            </PublicShell>
        );
    }

    return (
        <AppLayout title="Jelajahi Pengaduan">
            <Head title="Jelajahi Pengaduan" />
            {content}
        </AppLayout>
    );
}
