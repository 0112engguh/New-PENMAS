import AppLayout from '@/Layouts/AppLayout';
import ApplicationLogo from '@/Components/ApplicationLogo';
import Avatar from '@/Components/Avatar';
import PengaduanFilter from '@/Components/pengaduan/PengaduanFilter';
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

function ComplaintThumbnail({ src, alt, priority = false, className = '' }) {
    const [failed, setFailed] = useState(false);

    if (!src || failed) {
        return (
            <div className={`w-full h-full bg-[#18181B]/[0.04] flex flex-col items-center justify-center gap-1.5 text-[#18181B]/35 ${className}`}>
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
        <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#18181B]">
            <header className="sticky top-0 z-30 bg-[#FAFAFA]/90 backdrop-blur-md border-b border-[#18181B]/10">
                <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-8">
                        <Link href="/" className="flex items-center gap-2.5 py-1 focus:outline-none">
                            <img src="/images/logo/lapor-warga-symbol.svg" alt="Lapor Warga" className="w-7 h-7 rounded-lg shadow-xs" />
                            <span className="font-extrabold text-sm sm:text-base tracking-tight text-[#18181B] uppercase">
                                LAPOR WARGA
                            </span>
                        </Link>

                        <nav aria-label="Navigasi publik" className="hidden md:flex items-center gap-6">
                            <Link
                                href="/"
                                className="text-sm font-semibold text-[#18181B]/65 hover:text-[#18181B] transition-colors"
                            >
                                Beranda
                            </Link>
                            <Link
                                href="/pengaduan/publik"
                                aria-current="page"
                                className="text-sm font-bold text-[#18181B] border-b-2 border-[#18181B] py-1"
                            >
                                Pengaduan Publik
                            </Link>
                        </nav>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <Link
                            href="/login"
                            className="h-9 px-3.5 sm:px-4 rounded-full border border-[#18181B]/20 text-xs sm:text-sm font-semibold text-[#18181B] hover:bg-white/80 inline-flex items-center transition-colors"
                        >
                            Masuk
                        </Link>
                        <Link
                            href="/register"
                            className="h-9 px-4 sm:px-5 rounded-full bg-[#18181B] hover:bg-[#27272A] text-white text-xs sm:text-sm font-bold inline-flex items-center transition-colors shadow-sm"
                        >
                            Daftar
                        </Link>
                    </div>
                </div>
            </header>

            <section className="max-w-6xl mx-auto w-full px-4 sm:px-8 pt-7 sm:pt-9 pb-2">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#18181B]/10">
                    <div className="max-w-2xl">
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight mb-1.5">
                            Pengaduan Publik
                        </h1>
                        <p className="text-sm sm:text-base text-[#18181B]/65 leading-relaxed">
                            Pantau laporan masyarakat yang masuk beserta status penanganannya secara terbuka.
                        </p>
                    </div>

                    <Link
                        href="/login"
                        className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full bg-[#18181B] hover:bg-[#27272A] text-white text-sm font-bold transition-colors self-start md:self-auto flex-shrink-0"
                    >
                        <Plus className="w-4 h-4" />
                        Buat Pengaduan
                    </Link>
                </div>
            </section>

            <main className="max-w-6xl mx-auto w-full px-4 sm:px-8 py-6 flex-1">
                {children}
            </main>

            <footer className="border-t border-[#18181B]/10 bg-[#FAFAFA] py-8 px-4 sm:px-8 mt-8">
                <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <ApplicationLogo variant="horizontal" className="h-7 w-auto" />
                    </div>
                    <p className="text-xs text-[#18181B]/50">
                        © {new Date().getFullYear()} Lapor Warga. Layanan pengaduan masyarakat.
                    </p>
                    <div className="flex items-center gap-5 text-xs font-semibold text-[#18181B]/65">
                        <Link href="/" className="hover:text-[#18181B] transition-colors">Beranda</Link>
                        <Link href="/login" className="hover:text-[#18181B] transition-colors">Masuk</Link>
                        <Link href="/register" className="hover:text-[#18181B] transition-colors">Daftar</Link>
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

    const content = (
        <>
            {!isGuest && (
                <div className="mb-5">
                    <p className="text-sm text-[#18181B]/60">
                        Lihat seluruh pengaduan masyarakat yang telah dilaporkan secara terbuka.
                    </p>
                </div>
            )}

            <PengaduanFilter filters={filters} onFilter={handleFilter} />

            {/* Toolbar: count + view toggle */}
            <div className="flex items-center justify-between gap-3 mb-5">
                <p className="text-sm text-[#18181B]/65">
                    Menampilkan{' '}
                    <span className="font-bold text-[#18181B]">{pengaduans?.total ?? 0}</span>{' '}
                    pengaduan
                </p>

                <div
                    role="group"
                    aria-label="Mode tampilan"
                    className="inline-flex items-center bg-white border border-[#18181B]/10 rounded-xl p-1 gap-1"
                >
                    <button
                        type="button"
                        onClick={() => setView('grid')}
                        aria-pressed={view === 'grid'}
                        aria-label="Tampilan kisi"
                        className={`h-8 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                            view === 'grid'
                                ? 'bg-[#18181B] text-white'
                                : 'text-[#18181B]/55 hover:text-[#18181B] hover:bg-[#FAFAFA]'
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
                            view === 'list'
                                ? 'bg-[#18181B] text-white'
                                : 'text-[#18181B]/55 hover:text-[#18181B] hover:bg-[#FAFAFA]'
                        }`}
                    >
                        <List className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Daftar</span>
                    </button>
                </div>
            </div>

            {/* Empty state */}
            {safePengaduans.length === 0 && (
                <div className="bg-white rounded-2xl border border-[#18181B]/10 py-16 px-6 text-center">
                    <div className="w-12 h-12 bg-[#FAFAFA] rounded-2xl flex items-center justify-center mx-auto mb-3.5">
                        <Search className="w-5 h-5 text-[#18181B]/40" />
                    </div>
                    <h2 className="text-base font-bold text-[#18181B] mb-1">
                        {hasActiveFilter ? 'Tidak ada pengaduan yang cocok' : 'Belum ada pengaduan'}
                    </h2>
                    <p className="text-sm text-[#18181B]/55 max-w-sm mx-auto mb-5">
                        {hasActiveFilter
                            ? 'Coba ubah kata kunci pencarian atau reset filter untuk melihat seluruh laporan.'
                            : 'Belum ada laporan masyarakat yang masuk saat ini.'}
                    </p>
                    {hasActiveFilter && (
                        <button
                            type="button"
                            onClick={handleResetFilter}
                            className="h-9 px-4 rounded-full bg-[#18181B] text-white text-xs font-bold hover:bg-[#27272A] transition-colors"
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
                        const s = STATUS[p.status] ?? STATUS.menunggu;
                        const kc = KATEGORI_COLOR[p.kategori] ?? KATEGORI_COLOR.lainnya;

                        return (
                            <button
                                key={p.id}
                                type="button"
                                onClick={() => openDetail(p)}
                                className="bg-white rounded-2xl border border-[#18181B]/10 overflow-hidden hover:border-[#18181B]/25 hover:shadow-md transition-all text-left flex flex-col group focus:outline-none focus:ring-2 focus:ring-[#18181B]"
                            >
                                <div className="relative w-full aspect-video overflow-hidden border-b border-[#18181B]/5">
                                    <ComplaintThumbnail
                                        src={p.foto_url}
                                        alt={p.judul}
                                        priority={idx < 3}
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
                                        <span className="text-[11px] font-mono text-[#18181B]/45">
                                            {p.kode_aduan}
                                        </span>
                                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md capitalize ${kc}`}>
                                            {p.kategori}
                                        </span>
                                    </div>

                                    <h2 className="text-base font-bold text-[#18181B] leading-snug mb-1.5 line-clamp-2 group-hover:text-[#18181B] transition-colors">
                                        {p.judul}
                                    </h2>

                                    {p.isi_laporan && (
                                        <p className="text-xs sm:text-sm text-[#18181B]/60 leading-relaxed line-clamp-2 mb-4">
                                            {p.isi_laporan}
                                        </p>
                                    )}

                                    <div className="mt-auto pt-3 border-t border-[#18181B]/10 flex items-center justify-between gap-2 text-xs text-[#18181B]/55">
                                        <div className="flex items-center gap-2 min-w-0">
                                            <Avatar user={p.user} size="sm" />
                                            <span className="truncate font-medium text-[#18181B]/75">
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
                <div className="bg-white rounded-2xl border border-[#18181B]/10 divide-y divide-[#18181B]/10 overflow-hidden mb-6">
                    {safePengaduans.map((p, idx) => {
                        const s = STATUS[p.status] ?? STATUS.menunggu;
                        const kc = KATEGORI_COLOR[p.kategori] ?? KATEGORI_COLOR.lainnya;

                        return (
                            <button
                                key={p.id}
                                type="button"
                                onClick={() => openDetail(p)}
                                className="w-full text-left flex flex-col sm:flex-row sm:items-center gap-4 p-4 sm:px-5 sm:py-4 hover:bg-[#FAFAFA]/50 transition-colors group focus:outline-none focus:bg-[#FAFAFA]/70"
                            >
                                <div className="w-full sm:w-28 aspect-video sm:aspect-[4/3] rounded-xl overflow-hidden flex-shrink-0 border border-[#18181B]/10">
                                    <ComplaintThumbnail
                                        src={p.foto_url}
                                        alt={p.judul}
                                        priority={idx < 3}
                                    />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                        <span className="text-[11px] font-mono text-[#18181B]/45">{p.kode_aduan}</span>
                                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md capitalize ${kc}`}>
                                            {p.kategori}
                                        </span>
                                    </div>

                                    <h2 className="text-sm sm:text-base font-bold text-[#18181B] truncate mb-1 group-hover:text-[#18181B] transition-colors">
                                        {p.judul}
                                    </h2>

                                    {p.isi_laporan && (
                                        <p className="text-xs sm:text-sm text-[#18181B]/60 line-clamp-1 mb-2">
                                            {p.isi_laporan}
                                        </p>
                                    )}

                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#18181B]/55">
                                        <span className="inline-flex items-center gap-1.5 font-medium text-[#18181B]/75">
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

                                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#18181B]/5">
                                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${s.bg} ${s.text}`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                                        {s.label}
                                    </span>
                                    <span className="text-xs text-[#18181B]/55 inline-flex items-center gap-1">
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
                    className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white rounded-2xl border border-[#18181B]/10 px-5 py-3.5"
                >
                    <p className="text-xs sm:text-sm text-[#18181B]/60">
                        Halaman <span className="font-bold text-[#18181B]">{pengaduans.current_page}</span> dari{' '}
                        <span className="font-bold text-[#18181B]">{pengaduans.last_page}</span>
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                        {pengaduans.links.map((link, i) => (
                            <Link
                                key={i}
                                href={link.url ?? '#'}
                                preserveState
                                className={`flex items-center justify-center min-w-[34px] h-8 px-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                                    link.active
                                        ? 'bg-[#18181B] text-white font-bold'
                                        : 'text-[#18181B]/60 hover:bg-[#FAFAFA] hover:text-[#18181B]'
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
                className="w-[calc(100%-2rem)] max-w-2xl rounded-2xl bg-white text-[#18181B] p-0 shadow-2xl border border-[#18181B]/10 backdrop:bg-[#18181B]/50 backdrop:backdrop-blur-xs m-auto"
            >
                {selected && (() => {
                    const s = STATUS[selected.status] ?? STATUS.menunggu;
                    const kc = KATEGORI_COLOR[selected.kategori] ?? KATEGORI_COLOR.lainnya;

                    return (
                        <div className="flex flex-col max-h-[85dvh]">
                            <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-[#18181B]/10">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-xs font-mono text-[#18181B]/50">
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
                                    className="w-8 h-8 rounded-full hover:bg-[#FAFAFA] flex items-center justify-center text-[#18181B]/60 hover:text-[#18181B] transition-colors flex-shrink-0"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
                                <h1
                                    id="detail-dialog-title"
                                    className="text-lg sm:text-xl font-extrabold text-[#18181B] leading-snug"
                                >
                                    {selected.judul}
                                </h1>

                                {selected.foto_url && (
                                    <div className="w-full aspect-video rounded-xl overflow-hidden border border-[#18181B]/10 bg-[#FAFAFA]">
                                        <ComplaintThumbnail src={selected.foto_url} alt={selected.judul} priority />
                                    </div>
                                )}

                                <p className="text-sm text-[#18181B]/80 leading-relaxed whitespace-pre-line">
                                    {selected.isi_laporan || 'Tidak ada deskripsi tambahan.'}
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#18181B]/10 text-xs text-[#18181B]/65">
                                    <div className="flex items-center gap-2">
                                        <Avatar user={selected.user} size="sm" />
                                        <div>
                                            <p className="text-[11px] text-[#18181B]/45">Pelapor</p>
                                            <p className="font-semibold text-[#18181B]">{selected.user?.name ?? 'Warga'}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-[#18181B]/45">Tanggal Laporan</p>
                                        <p className="font-semibold text-[#18181B]">{formatDate(selected.tanggal_pengaduan, true)}</p>
                                    </div>
                                    {selected.lokasi && (
                                        <div className="sm:col-span-2">
                                            <p className="text-[11px] text-[#18181B]/45">Lokasi</p>
                                            <p className="font-semibold text-[#18181B] flex items-center gap-1.5 mt-0.5">
                                                <MapPin className="w-3.5 h-3.5 text-[#18181B] flex-shrink-0" />
                                                {selected.lokasi}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="px-5 sm:px-6 py-4 bg-[#FAFAFA]/60 border-t border-[#18181B]/10 flex flex-wrap items-center justify-between gap-3">
                                {canViewFullPage(selected) ? (
                                    <Link
                                        href={`/pengaduan/${selected.id}`}
                                        className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#18181B] text-white text-xs font-bold hover:bg-[#27272A] transition-colors"
                                    >
                                        Buka Halaman Detail
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                ) : isGuest ? (
                                    <div className="flex flex-wrap items-center justify-between gap-3 w-full">
                                        <span className="text-xs text-[#18181B]/60">
                                            Ingin melaporkan masalah di sekitar Anda?
                                        </span>
                                        <Link
                                            href="/login"
                                            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#18181B] hover:bg-[#27272A] text-white text-xs font-bold transition-colors"
                                        >
                                            Masuk untuk Melapor
                                        </Link>
                                    </div>
                                ) : (
                                    <span className="text-xs text-[#18181B]/55">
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
