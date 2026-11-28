import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function Login({ canResetPassword }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <div className="min-h-screen flex bg-[#16213E] relative overflow-hidden">
            <Head title="Masuk" />

            <div className="absolute w-96 h-96 bg-[#E63B2E]/20 rounded-full blur-3xl top-[-100px] left-[-100px]" />
            <div className="absolute w-[500px] h-[500px] bg-blue-500/15 rounded-full blur-3xl bottom-[-150px] right-[-150px]" />

            <div className="relative w-full min-h-screen flex">
                {/* Left Form Panel */}
                <div className="
                    relative z-20
                    w-full md:w-1/2
                    p-8 sm:p-12
                    md:-mr-12
                    bg-[#16213E]/90
                    backdrop-blur-2xl
                    border-r border-white/10
                    shadow-2xl
                    md:rounded-e-3xl
                    flex flex-col justify-center
                ">
                    <div className="max-w-md w-full mx-auto">
                        <Link href="/" className="inline-block mb-10">
                            <ApplicationLogo variant="horizontal-reversed" className="h-9 w-auto" />
                        </Link>

                        <div className="mb-8">
                            <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">
                                Selamat Datang Kembali
                            </h1>
                            <p className="text-white/60 text-sm">
                                Masuk untuk menyampaikan dan memantau laporan Anda.
                            </p>
                        </div>

                        <form onSubmit={submit} className="space-y-5">
                            <div>
                                <label className="text-white/80 text-sm font-medium">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="mt-2 w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-white/40 border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF5B4B] focus:border-transparent transition"
                                    placeholder="nama@email.com"
                                />
                                {errors.email && (
                                    <p className="text-[#FF5B4B] text-xs mt-1.5 font-medium">{errors.email}</p>
                                )}
                            </div>

                            <div>
                                <label className="text-white/80 text-sm font-medium">
                                    Password
                                </label>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="mt-2 w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-white/40 border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF5B4B] focus:border-transparent transition"
                                    placeholder="Masukkan password"
                                />

                                <div className="flex justify-between mt-2 text-xs text-white/60">
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="hover:text-white transition font-medium"
                                    >
                                        {showPassword ? 'Sembunyikan' : 'Lihat Password'}
                                    </button>

                                    {canResetPassword && (
                                        <Link
                                            href={route('password.request')}
                                            className="hover:text-white transition font-medium"
                                        >
                                            Lupa Password?
                                        </Link>
                                    )}
                                </div>

                                {errors.password && (
                                    <p className="text-[#FF5B4B] text-xs mt-1.5 font-medium">{errors.password}</p>
                                )}
                            </div>

                            <div className="flex items-center gap-2 text-white/70 text-sm">
                                <input
                                    type="checkbox"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                    className="rounded border-white/30 bg-white/10 text-[#E63B2E] focus:ring-[#FF5B4B]"
                                />
                                Ingat Saya
                            </div>

                            <button
                                disabled={processing}
                                className="w-full py-3.5 rounded-xl bg-[#E63B2E] hover:bg-[#cf3024] transition text-white font-bold shadow-lg shadow-[#E63B2E]/25 disabled:opacity-50"
                            >
                                {processing ? 'Memproses...' : 'Masuk'}
                            </button>
                        </form>

                        <div className="mt-7 text-sm text-white/60">
                            Belum punya akun?{' '}
                            <Link
                                href={route('register')}
                                className="text-[#FF5B4B] hover:text-white font-bold transition"
                            >
                                Daftar Sekarang
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Right Brand Panel */}
                <div className="
                    relative z-10
                    hidden md:flex
                    w-1/2 pl-12
                    items-center justify-center
                    bg-[#F8F4EA]
                ">
                    <div className="text-center px-12 max-w-lg">
                        <ApplicationLogo variant="stacked" className="h-28 w-auto mx-auto mb-8" />
                        <h2 className="text-3xl font-extrabold text-[#16213E] mb-3 tracking-tight">
                            Suara Warga, Aksi Nyata.
                        </h2>
                        <p className="text-[#16213E]/65 text-base leading-relaxed">
                            Laporkan permasalahan di lingkungan Anda dan pantau tindak lanjutnya secara cepat, transparan, dan terpercaya.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
