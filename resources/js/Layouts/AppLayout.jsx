import { useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
    FileText,
    Users,
    Bell,
    Menu,
    X,
    BarChart3,
    Globe,
    Plus,
    Search,
    PanelLeft,
    ChevronsUpDown,
    ChevronDown,
    ChevronRight,
    CheckCircle2,
    AlertCircle,
    ShieldCheck,
    User,
    LogOut,
    Layers,
} from 'lucide-react';
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import Avatar from '@/Components/Avatar';

export default function AppLayout({ children, title }) {
    const { auth, notifikasi_count, flash } = usePage().props;
    const user = auth.user;
    const [open, setOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [pengaduanOpen, setPengaduanOpen] = useState(true);
    const [quickSearch, setQuickSearch] = useState('');

    const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
    const isActive = (href) => pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
    const isPengaduanActive = pathname.startsWith('/pengaduan');

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (!quickSearch.trim()) return;
        router.get('/pengaduan', { search: quickSearch.trim() });
    };

    const navGroups = [
        {
            label: 'Pengguna',
            href: '/admin/users',
            icon: Users,
            roles: ['admin'],
            badge: null,
        },
        {
            label: 'Laporan & Analitik',
            href: '/admin/laporan',
            icon: BarChart3,
            roles: ['admin'],
            badge: 'Baru',
        },
        {
            label: 'Notifikasi',
            href: '/notifikasi',
            icon: Bell,
            roles: ['admin', 'petugas', 'masyarakat'],
            badge: notifikasi_count > 0 ? String(notifikasi_count) : null,
        },
        {
            label: 'Profil Saya',
            href: '/profile',
            icon: User,
            roles: ['admin', 'petugas', 'masyarakat'],
            badge: null,
        },
    ].filter((item) => item.roles.includes(user?.role));

    return (
        <div className="min-h-screen bg-[#FBF6EC] flex text-[#43240F] antialiased">
            {/* Left Sidebar */}
            <aside
                className={`
                    fixed inset-y-0 left-0 z-50 w-64 bg-[#FBF6EC] border-r border-[#43240F]/10 flex flex-col
                    transition-all duration-200
                    ${open ? 'translate-x-0' : '-translate-x-full'}
                    ${sidebarCollapsed ? 'lg:hidden' : 'lg:relative lg:translate-x-0'}
                `}
            >
                {/* Brand Header */}
                <div className="h-14 px-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2.5 focus:outline-none">
                        <img src="/images/logo/lapor-warga-symbol.svg" alt="Lapor Warga" className="w-7 h-7 rounded-lg shadow-2xs" />
                        <span className="font-extrabold text-sm tracking-tight text-[#43240F] uppercase">
                            LAPOR WARGA
                        </span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => setOpen(false)}
                        aria-label="Tutup sidebar"
                        className="lg:hidden text-[#43240F]/50 hover:text-[#43240F] p-1 rounded-md"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Search Box */}
                <form onSubmit={handleSearchSubmit} className="px-3 pb-3">
                    <div className="relative flex items-center">
                        <Search className="w-3.5 h-3.5 text-[#43240F]/45 absolute left-2.5 pointer-events-none" />
                        <input
                            type="text"
                            value={quickSearch}
                            onChange={(e) => setQuickSearch(e.target.value)}
                            placeholder="Cari aduan..."
                            className="w-full h-8 pl-8 pr-10 rounded-lg border border-[#43240F]/15 bg-white text-xs text-[#43240F] placeholder:text-[#43240F]/45 focus:outline-none focus:ring-2 focus:ring-[#43240F]/15 focus:border-[#43240F]/30"
                        />
                        <kbd className="absolute right-2 text-[10px] font-medium text-[#43240F]/55 bg-[#FBF6EC] border border-[#43240F]/15 rounded px-1 py-0.2">
                            ⌘K
                        </kbd>
                    </div>
                </form>

                {/* Navigation */}
                <div className="flex-1 px-3 py-1 overflow-y-auto space-y-1">
                    <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#43240F]/45">
                        Menu Utama
                    </p>

                    {/* Direct Dashboard Link (no submenu, no arrow) */}
                    <Link
                        href="/dashboard"
                        className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-semibold transition-colors ${
                            pathname === '/dashboard'
                                ? 'bg-[#43240F] text-[#FBF6EC]'
                                : 'text-[#43240F]/75 hover:bg-[#43240F]/5 hover:text-[#43240F]'
                        }`}
                    >
                        <LayoutDashboard className={`w-4 h-4 shrink-0 ${pathname === '/dashboard' ? 'text-[#DDF146]' : 'text-[#43240F]/60'}`} />
                        <span>Dashboard</span>
                    </Link>

                    {/* Collapsible Pengaduan Group (only menu with submenu) */}
                    <div>
                        <button
                            type="button"
                            onClick={() => setPengaduanOpen(!pengaduanOpen)}
                            className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-[13px] font-semibold transition-colors ${
                                isPengaduanActive
                                    ? 'text-[#43240F] bg-[#43240F]/8'
                                    : 'text-[#43240F]/75 hover:bg-[#43240F]/5 hover:text-[#43240F]'
                            }`}
                        >
                            <span className="flex items-center gap-2.5">
                                <FileText className="w-4 h-4 text-[#FA5C46]" />
                                <span>Pengaduan</span>
                            </span>
                            {pengaduanOpen ? (
                                <ChevronDown className="w-3.5 h-3.5 text-[#43240F]/45" />
                            ) : (
                                <ChevronRight className="w-3.5 h-3.5 text-[#43240F]/45" />
                            )}
                        </button>

                        {pengaduanOpen && (
                            <div className="mt-1 ml-4 pl-3 border-l border-[#43240F]/15 space-y-0.5">
                                <Link
                                    href="/pengaduan/publik"
                                    className={`block px-2.5 py-1.5 rounded-md text-[13px] transition-colors ${
                                        pathname === '/pengaduan/publik'
                                            ? 'bg-[#DDF146] text-[#43240F] font-bold'
                                            : 'text-[#43240F]/70 hover:bg-[#43240F]/5 hover:text-[#43240F]'
                                    }`}
                                >
                                    Pengaduan Publik
                                </Link>
                                <Link
                                    href="/pengaduan"
                                    className={`block px-2.5 py-1.5 rounded-md text-[13px] transition-colors ${
                                        pathname === '/pengaduan' || (pathname.startsWith('/pengaduan/') && pathname !== '/pengaduan/publik')
                                            ? 'bg-[#DDF146] text-[#43240F] font-bold'
                                            : 'text-[#43240F]/70 hover:bg-[#43240F]/5 hover:text-[#43240F]'
                                    }`}
                                >
                                    Pengaduan Pribadi
                                </Link>
                            </div>
                        )}
                    </div>

                    {navGroups.map((item) => {
                        const active = isActive(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center justify-between px-2.5 py-2 rounded-lg text-[13px] font-semibold transition-colors ${
                                    active
                                        ? 'bg-[#43240F] text-[#FBF6EC]'
                                        : 'text-[#43240F]/75 hover:bg-[#43240F]/5 hover:text-[#43240F]'
                                }`}
                            >
                                <span className="flex items-center gap-2.5 min-w-0">
                                    <item.icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#DDF146]' : 'text-[#43240F]/60'}`} />
                                    <span className="truncate">{item.label}</span>
                                </span>
                                {item.badge && (
                                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#DDF146] text-[#43240F]">
                                        {item.badge}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                </div>

                {/* Bottom Shadcn Card matching landing page */}
                <div className="p-3">
                    <div className="rounded-2xl border border-[#43240F]/10 bg-white p-3.5 shadow-2xs">
                        <p className="text-xs font-bold text-[#43240F] mb-1">
                            Portal Pengaduan Warga
                        </p>
                        <p className="text-[11px] text-[#43240F]/65 leading-relaxed mb-3">
                            Sampaikan laporan atau pantau progres tindak lanjut secara real-time.
                        </p>
                        <Link
                            href={user?.role === 'masyarakat' ? '/pengaduan/create' : '/pengaduan/publik'}
                            className="w-full h-8 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FA5C46] hover:bg-[#E54B35] text-white text-xs font-bold transition-colors"
                        >
                            {user?.role === 'masyarakat' ? (
                                <>
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>Buat Laporan Baru</span>
                                </>
                            ) : (
                                <>
                                    <Globe className="w-3.5 h-3.5" />
                                    <span>Lihat Portal Publik</span>
                                </>
                            )}
                        </Link>
                    </div>
                </div>
            </aside>

            {open && (
                <div
                    className="fixed inset-0 bg-[#43240F]/25 backdrop-blur-xs z-40 lg:hidden"
                    onClick={() => setOpen(false)}
                />
            )}

            {/* Main Content Shell */}
            <div className="flex-1 flex flex-col min-w-0 bg-[#FFFDF9]">
                {/* Top Header Bar */}
                <header className="h-14 border-b border-[#43240F]/10 bg-[#FBF6EC]/90 backdrop-blur-sm px-4 sm:px-6 flex items-center justify-between gap-3 sticky top-0 z-30">
                    <div className="flex items-center gap-3 min-w-0">
                        <button
                            type="button"
                            onClick={() => {
                                if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
                                    setSidebarCollapsed(!sidebarCollapsed);
                                } else {
                                    setOpen(true);
                                }
                            }}
                            aria-label="Toggle sidebar"
                            className="w-8 h-8 rounded-lg border border-[#43240F]/15 bg-white hover:bg-[#FBF6EC] flex items-center justify-center text-[#43240F]/75 transition-colors"
                        >
                            <PanelLeft className="w-4 h-4 lg:block hidden" />
                            <Menu className="w-4 h-4 lg:hidden" />
                        </button>

                        <div className="h-4 w-px bg-[#43240F]/15 hidden sm:block" />

                        <Link
                            href="/dashboard"
                            className="inline-flex items-center gap-2 text-xs font-medium text-[#43240F] hover:bg-[#43240F]/5 px-2 py-1 rounded-md transition-colors"
                        >
                            <span className="w-3.5 h-3.5 rounded-full bg-[#FA5C46] shrink-0" />
                            <span className="truncate font-bold text-[#43240F]">Lapor Warga</span>
                            <span className="hidden sm:inline text-[#43240F]/55 capitalize">({user?.role})</span>
                            <ChevronsUpDown className="w-3.5 h-3.5 text-[#43240F]/45" />
                        </Link>
                    </div>

                    <div className="flex items-center gap-2">
                        <Link
                            href="/pengaduan/publik"
                            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#FA5C46] hover:text-[#E54B35] px-2.5 py-1.5 rounded-md hover:bg-[#FA5C46]/10 transition-colors"
                        >
                            <span>Portal Publik</span>
                        </Link>

                        <Link
                            href="/notifikasi"
                            aria-label="Notifikasi"
                            className="relative w-8 h-8 rounded-lg hover:bg-[#43240F]/5 flex items-center justify-center text-[#43240F]/75 transition-colors"
                        >
                            <Bell className="w-4 h-4" />
                            {notifikasi_count > 0 && (
                                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#FA5C46] rounded-full ring-2 ring-[#FBF6EC]" />
                            )}
                        </Link>

                        <Link
                            href="/pengaduan"
                            aria-label="Semua Pengaduan"
                            className="hidden sm:flex w-8 h-8 rounded-lg hover:bg-[#43240F]/5 items-center justify-center text-[#43240F]/75 transition-colors"
                        >
                            <ShieldCheck className="w-4 h-4" />
                        </Link>

                        <Popover className="relative ml-1">
                            <PopoverButton className="focus:outline-none flex items-center rounded-full ring-1 ring-[#43240F]/15 hover:ring-[#43240F]/30 transition">
                                <Avatar user={user} size="sm" />
                            </PopoverButton>

                            <PopoverPanel
                                anchor="bottom end"
                                className="mt-2 w-56 rounded-xl bg-white border border-[#43240F]/10 shadow-lg p-1.5 text-xs z-50 transition duration-150 ease-out data-[closed]:scale-95 data-[closed]:opacity-0"
                            >
                                <div className="px-3 py-2 border-b border-[#43240F]/10 mb-1">
                                    <p className="font-bold text-[#43240F] truncate">{user?.name}</p>
                                    <p className="text-[11px] text-[#43240F]/55 truncate">{user?.email}</p>
                                </div>
                                <div className="flex flex-col gap-0.5">
                                    <Link
                                        href="/profile"
                                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-[#43240F] hover:bg-[#FBF6EC] font-medium transition-colors"
                                    >
                                        <User className="w-3.5 h-3.5 text-[#43240F]/60" />
                                        <span>Profil Saya</span>
                                    </Link>
                                    <Link
                                        href={route('logout')}
                                        method="post"
                                        as="button"
                                        className="flex items-center gap-2 text-left px-3 py-2 rounded-lg hover:bg-[#FA5C46]/10 text-[#FA5C46] font-semibold transition-colors"
                                    >
                                        <LogOut className="w-3.5 h-3.5" />
                                        <span>Keluar</span>
                                    </Link>
                                </div>
                            </PopoverPanel>
                        </Popover>
                    </div>
                </header>

                {flash?.success && (
                    <div className="mx-6 mt-4 flex items-center gap-2 bg-[#CCE6D0]/50 border border-[#4E5D1A]/20 text-[#43240F] px-4 py-2.5 rounded-xl text-xs font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#4E5D1A] shrink-0" />
                        <span>{flash.success}</span>
                    </div>
                )}
                {flash?.error && (
                    <div className="mx-6 mt-4 flex items-center gap-2 bg-[#FA5C46]/10 border border-[#FA5C46]/25 text-[#FA5C46] px-4 py-2.5 rounded-xl text-xs font-medium">
                        <AlertCircle className="w-4 h-4 text-[#FA5C46] shrink-0" />
                        <span>{flash.error}</span>
                    </div>
                )}

                <main className="flex-1 p-5 sm:p-6 overflow-auto bg-[#FBF6EC]/50">
                    {children}
                </main>
            </div>
        </div>
    );
}
