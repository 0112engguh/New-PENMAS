import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
    FileText,
    Users,
    Bell,
    Menu,
    X,
    BarChart3,
    Globe,
    Plus
} from 'lucide-react';
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import Avatar from '@/Components/Avatar';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function AppLayout({ children, title }) {
    const { auth, notifikasi_count, flash } = usePage().props;
    const user = auth.user;
    const [open, setOpen] = useState(false);

    const navItems = [
        { label: 'Dashboard',   href: '/dashboard',        icon: LayoutDashboard, roles: ['admin', 'petugas', 'masyarakat'] },
        { label: 'Pengaduan',   href: '/pengaduan',        icon: FileText,        roles: ['admin', 'petugas', 'masyarakat'] },
        { label: 'Pengguna',    href: '/admin/users',      icon: Users,           roles: ['admin'] },
        { label: 'Laporan',     href: '/admin/laporan',    icon: BarChart3,       roles: ['admin'] },
        { label: 'Jelajahi',    href: '/pengaduan/publik', icon: Globe,           roles: ['masyarakat'] },
    ];

    const filtered = navItems.filter(i => i.roles.includes(user?.role));
    const isActive = (href) => window.location.pathname.startsWith(href);

    return (
        <div className="min-h-screen bg-[#EFECE4] flex text-[#16213E]">
            <div className="flex-1 bg-[#F8F4EA]/60 flex overflow-hidden min-h-screen">

                {/* Sidebar */}
                <aside className={`
                    fixed inset-y-0 left-0 z-50 w-56 bg-[#F8F4EA] border-r border-[#16213E]/10 flex flex-col
                    transition-transform duration-300
                    ${open ? 'translate-x-0' : '-translate-x-full'}
                    lg:relative lg:translate-x-0
                `}>
                    <div className="flex items-center justify-between px-5 py-6">
                        <Link href="/" className="block focus:outline-none">
                            <ApplicationLogo variant="horizontal" className="h-7 w-auto" />
                        </Link>
                        <button onClick={() => setOpen(false)} className="lg:hidden ml-auto text-[#16213E]/50 hover:text-[#16213E]">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <nav className="flex-1 px-3 py-2 flex flex-col gap-1 overflow-y-auto">
                        {filtered.map(item => {
                            const active = isActive(item.href);
                            return (
                                <Link key={item.href} href={item.href}
                                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all
                                        ${active
                                            ? 'bg-white text-[#16213E] shadow-sm border border-[#16213E]/5'
                                            : 'text-[#16213E]/55 hover:bg-white/60 hover:text-[#16213E]'
                                        }`}>
                                    <item.icon className={`w-4 h-4 flex-shrink-0 ${active ? 'text-[#E63B2E]' : ''}`} />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="p-4 border-t border-[#16213E]/10">
                        <div className="flex items-center gap-2.5 px-2 py-1.5">
                            <Avatar user={user} size="sm" />
                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-bold text-[#16213E] truncate">{user?.name}</p>
                                <p className="text-[11px] text-[#16213E]/50 capitalize">{user?.role}</p>
                            </div>
                        </div>
                    </div>
                </aside>

                {open && <div className="fixed inset-0 bg-[#16213E]/30 backdrop-blur-sm z-40 lg:hidden" onClick={() => setOpen(false)} />}

                {/* Main Content */}
                <div className="flex-1 flex flex-col min-w-0 bg-[#FAF9F6]">
                    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-[#16213E]/10 px-6 flex items-center gap-3 sticky top-0 z-30">
                        <button onClick={() => setOpen(true)} className="lg:hidden text-[#16213E]/60 hover:text-[#16213E] p-1">
                            <Menu className="w-5 h-5" />
                        </button>

                        <h1 className="text-xl sm:text-2xl font-extrabold text-[#16213E] tracking-tight truncate">{title}</h1>

                        <div className="flex items-center gap-2.5 ml-auto">
                            <Link href="/notifikasi"
                                className="relative w-9 h-9 rounded-full bg-[#F8F4EA] border border-[#16213E]/10 flex items-center justify-center text-[#16213E]/70 hover:bg-[#16213E]/5 transition-colors">
                                <Bell className="w-4 h-4" />
                                {notifikasi_count > 0 && (
                                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E63B2E] rounded-full ring-2 ring-white" />
                                )}
                            </Link>

                            {user?.role === 'masyarakat' && (
                                <Link href="/pengaduan/create"
                                    className="flex items-center gap-1.5 bg-[#E63B2E] hover:bg-[#cf3024] text-white h-9 px-4 sm:px-5 rounded-full text-sm font-bold transition-colors shadow-sm">
                                    <Plus className="w-4 h-4" />
                                    <span className="hidden sm:inline">Buat Laporan</span>
                                </Link>
                            )}

                            <Popover className="relative">
                                <PopoverButton className="focus:outline-none flex items-center">
                                    <Avatar user={user} size="md" />
                                </PopoverButton>

                                <PopoverPanel
                                    anchor="bottom end"
                                    className="mt-2 w-52 rounded-2xl
                                    bg-white border border-[#16213E]/10
                                    shadow-xl p-1.5 text-sm z-50
                                    transition duration-200 ease-out
                                    data-[closed]:scale-95 data-[closed]:opacity-0"
                                >
                                    <div className="px-3 py-2 border-b border-gray-100 mb-1">
                                        <p className="text-xs font-bold text-[#16213E] truncate">{user?.name}</p>
                                        <p className="text-[11px] text-[#16213E]/50 truncate">{user?.email}</p>
                                    </div>
                                    <div className="flex flex-col">
                                        <Link href="/profile" className="px-3 py-2 rounded-xl text-[#16213E] hover:bg-[#F8F4EA] font-medium transition">
                                            Profil Saya
                                        </Link>

                                        <div className="my-1 border-t border-gray-100"></div>
                                        <Link
                                            href={route('logout')}
                                            method="post"
                                            as="button"
                                            className="text-left px-3 py-2 rounded-xl hover:bg-[#E63B2E]/10 text-[#E63B2E] font-semibold transition"
                                        >
                                            Keluar
                                        </Link>
                                    </div>
                                </PopoverPanel>
                            </Popover>
                        </div>
                    </header>

                    {flash?.success && (
                        <div className="mx-6 mt-4 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-2xl text-sm font-medium">
                            ✓ {flash.success}
                        </div>
                    )}
                    {flash?.error && (
                        <div className="mx-6 mt-4 bg-[#E63B2E]/10 border border-[#E63B2E]/20 text-[#E63B2E] px-4 py-3 rounded-2xl text-sm font-medium">
                            {flash.error}
                        </div>
                    )}

                    <main className="flex-1 p-5 sm:p-6 overflow-auto">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
