import { Head, Link, useForm } from '@inertiajs/react';
import { User, Mail, Lock, Phone, CreditCard, Eye, EyeOff, Check } from 'lucide-react';
import { useState } from 'react';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm]   = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        name: '', nik: '', username: '', email: '',
        phone: '', password: '', password_confirmation: '',
    });

    const handleSubmit = e => { e.preventDefault(); post('/register'); };

    return (
        <div className="min-h-screen bg-[#FAFAFA] flex text-[#18181B]">
            <Head title="Daftar" />

            {/* Left decorative panel */}
            <div className="hidden lg:flex lg:w-5/12 flex-col justify-between p-12 relative overflow-hidden bg-[#18181B] text-white">
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#18181B]/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />

                <div className="relative z-10">
                    <Link href="/" className="inline-flex items-center gap-2.5">
                        <img src="/images/logo/lapor-warga-symbol.svg" alt="Lapor Warga" className="w-8 h-8 rounded-lg shadow-xs" />
                        <span className="font-extrabold text-lg tracking-tight text-[#FAFAFA] uppercase">
                            LAPOR WARGA
                        </span>
                    </Link>
                </div>

                <div className="relative z-10 my-auto">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-wide uppercase mb-5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#52525B]" />
                        Gratis untuk Warga
                    </span>
                    <h2 className="text-4xl font-extrabold leading-tight tracking-tight mb-4">
                        Sampaikan Aspirasi,<br />Wujudkan Perubahan.
                    </h2>
                    <p className="text-white/65 text-sm leading-relaxed max-w-sm">
                        Buat akun Lapor Warga untuk mengirim laporan dengan bukti foto, berdialog dengan petugas, dan memantau progres penyelesaiannya.
                    </p>
                </div>

                <p className="relative z-10 text-xs text-white/40">
                    © {new Date().getFullYear()} Lapor Warga
                </p>
            </div>

            {/* Right form */}
            <div className="flex-1 flex items-center justify-center p-6 lg:p-12 overflow-y-auto bg-white lg:rounded-s-3xl shadow-sm">
                <div className="w-full max-w-lg">
                    <div className="flex lg:hidden items-center mb-8">
                        <Link href="/" className="inline-flex items-center gap-2.5">
                            <img src="/images/logo/lapor-warga-symbol.svg" alt="Lapor Warga" className="w-7 h-7 rounded-lg shadow-xs" />
                            <span className="font-extrabold text-base tracking-tight text-[#18181B] uppercase">
                                LAPOR WARGA
                            </span>
                        </Link>
                    </div>

                    <div className="mb-8">
                        <h1 className="text-2xl font-extrabold text-[#18181B] mb-1 tracking-tight">Buat Akun Baru</h1>
                        <p className="text-[#18181B]/60 text-sm">
                            Sudah punya akun?{' '}
                            <Link href="/login" className="text-[#18181B] hover:underline font-bold">
                                Masuk di sini
                            </Link>
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="sm:col-span-2">
                                <label className="block text-sm font-semibold text-[#18181B] mb-1.5">
                                    Nama Lengkap <span className="text-[#18181B]">*</span>
                                </label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#18181B]/40" />
                                    <input type="text" value={data.name}
                                        onChange={e => setData('name', e.target.value)}
                                        placeholder="Masukkan nama lengkap"
                                        className={`w-full pl-9 pr-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#18181B] ${errors.name ? 'border-[#18181B] bg-[#18181B]/5' : 'border-gray-200'}`} />
                                </div>
                                {errors.name && <p className="text-[#18181B] text-xs mt-1">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#18181B] mb-1.5">
                                    NIK <span className="text-[#18181B]">*</span>
                                </label>
                                <div className="relative">
                                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#18181B]/40" />
                                    <input type="text" value={data.nik}
                                        onChange={e => setData('nik', e.target.value.replace(/\D/g, '').slice(0, 16))}
                                        placeholder="16 digit NIK" maxLength={16}
                                        className={`w-full pl-9 pr-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#18181B] ${errors.nik ? 'border-[#18181B] bg-[#18181B]/5' : 'border-gray-200'}`} />
                                </div>
                                {errors.nik
                                    ? <p className="text-[#18181B] text-xs mt-1">{errors.nik}</p>
                                    : <p className="text-gray-400 text-xs mt-1">{data.nik.length}/16 digit</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#18181B] mb-1.5">
                                    Username <span className="text-[#18181B]">*</span>
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#18181B]/40 text-sm">@</span>
                                    <input type="text" value={data.username}
                                        onChange={e => setData('username', e.target.value.toLowerCase().replace(/\s/g, ''))}
                                        placeholder="username_unik"
                                        className={`w-full pl-8 pr-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#18181B] ${errors.username ? 'border-[#18181B] bg-[#18181B]/5' : 'border-gray-200'}`} />
                                </div>
                                {errors.username && <p className="text-[#18181B] text-xs mt-1">{errors.username}</p>}
                            </div>

                            <div className="sm:col-span-2">
                                <label className="block text-sm font-semibold text-[#18181B] mb-1.5">
                                    Email <span className="text-[#18181B]">*</span>
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#18181B]/40" />
                                    <input type="email" value={data.email}
                                        onChange={e => setData('email', e.target.value)}
                                        placeholder="email@contoh.com"
                                        className={`w-full pl-9 pr-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#18181B] ${errors.email ? 'border-[#18181B] bg-[#18181B]/5' : 'border-gray-200'}`} />
                                </div>
                                {errors.email && <p className="text-[#18181B] text-xs mt-1">{errors.email}</p>}
                            </div>

                            <div className="sm:col-span-2">
                                <label className="block text-sm font-semibold text-[#18181B] mb-1.5">
                                    No. Telepon <span className="text-[#18181B]">*</span>
                                </label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#18181B]/40" />
                                    <input type="text" value={data.phone}
                                        onChange={e => setData('phone', e.target.value.replace(/\D/g, '').slice(0, 13))}
                                        placeholder="08xxxxxxxxxx"
                                        className={`w-full pl-9 pr-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#18181B] ${errors.phone ? 'border-[#18181B] bg-[#18181B]/5' : 'border-gray-200'}`} />
                                </div>
                                {errors.phone && <p className="text-[#18181B] text-xs mt-1">{errors.phone}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#18181B] mb-1.5">
                                    Password <span className="text-[#18181B]">*</span>
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#18181B]/40" />
                                    <input type={showPassword ? 'text' : 'password'} value={data.password}
                                        onChange={e => setData('password', e.target.value)}
                                        placeholder="Min. 8 karakter"
                                        className={`w-full pl-9 pr-10 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#18181B] ${errors.password ? 'border-[#18181B] bg-[#18181B]/5' : 'border-gray-200'}`} />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#18181B]">
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                                {errors.password && <p className="text-[#18181B] text-xs mt-1">{errors.password}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#18181B] mb-1.5">
                                    Konfirmasi Password <span className="text-[#18181B]">*</span>
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#18181B]/40" />
                                    <input type={showConfirm ? 'text' : 'password'} value={data.password_confirmation}
                                        onChange={e => setData('password_confirmation', e.target.value)}
                                        placeholder="Ulangi password"
                                        className={`w-full pl-9 pr-10 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#18181B]
                                            ${data.password_confirmation && data.password !== data.password_confirmation ? 'border-[#18181B] bg-[#18181B]/5'
                                            : data.password_confirmation && data.password === data.password_confirmation ? 'border-green-400 bg-green-50'
                                            : 'border-gray-200'}`} />
                                    <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#18181B]">
                                        {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                                {data.password_confirmation && data.password !== data.password_confirmation && (
                                    <p className="text-[#18181B] text-xs mt-1">Password tidak cocok</p>
                                )}
                                {data.password_confirmation && data.password === data.password_confirmation && (
                                    <p className="text-emerald-600 text-xs mt-1 inline-flex items-center gap-1">
                                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                        <span>Password cocok</span>
                                    </p>
                                )}
                            </div>
                        </div>

                        {data.password && (
                            <div>
                                <div className="flex gap-1 mb-1">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${
                                            data.password.length >= i * 2
                                                ? i <= 1 ? 'bg-[#18181B]' : i <= 2 ? 'bg-yellow-400' : i <= 3 ? 'bg-blue-400' : 'bg-green-500'
                                                : 'bg-gray-200'}`} />
                                    ))}
                                </div>
                                <p className="text-xs text-gray-400">
                                    Kekuatan: {data.password.length < 4 ? 'Terlalu pendek' : data.password.length < 6 ? 'Lemah' : data.password.length < 8 ? 'Sedang' : 'Kuat'}
                                </p>
                            </div>
                        )}

                        <p className="text-xs text-gray-400">
                            Dengan mendaftar, Anda menyetujui{' '}
                            <span className="text-[#18181B] font-semibold cursor-pointer hover:underline">Syarat &amp; Ketentuan</span>
                            {' '}dan{' '}
                            <span className="text-[#18181B] font-semibold cursor-pointer hover:underline">Kebijakan Privasi</span> kami.
                        </p>

                        <button type="submit" disabled={processing}
                            className="w-full bg-[#18181B] hover:bg-[#27272A] disabled:opacity-50 text-white py-3.5 rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2 shadow-sm">
                            {processing ? (
                                <>
                                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                    </svg>
                                    Mendaftarkan...
                                </>
                            ) : 'Daftar Sekarang'}
                        </button>

                        <p className="text-center text-sm text-[#18181B]/60">
                            Sudah punya akun?{' '}
                            <Link href="/login" className="text-[#18181B] hover:underline font-bold">Masuk</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}
