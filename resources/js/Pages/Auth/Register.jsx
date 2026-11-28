import { Head, Link, useForm } from '@inertiajs/react';
import { User, Mail, Lock, Phone, CreditCard, Eye, EyeOff } from 'lucide-react';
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
        <div className="min-h-screen bg-[#F8F4EA] flex text-[#16213E]">
            <Head title="Daftar" />

            {/* Left decorative panel */}
            <div className="hidden lg:flex lg:w-5/12 flex-col justify-between p-12 relative overflow-hidden bg-[#16213E] text-white">
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#E63B2E]/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />

                <div className="relative z-10">
                    <Link href="/">
                        <ApplicationLogo variant="horizontal-reversed" className="h-9 w-auto" />
                    </Link>
                </div>

                <div className="relative z-10 my-auto">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-wide uppercase mb-5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF5B4B]" />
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
                        <Link href="/">
                            <ApplicationLogo variant="horizontal" className="h-8 w-auto" />
                        </Link>
                    </div>

                    <div className="mb-8">
                        <h1 className="text-2xl font-extrabold text-[#16213E] mb-1 tracking-tight">Buat Akun Baru</h1>
                        <p className="text-[#16213E]/60 text-sm">
                            Sudah punya akun?{' '}
                            <Link href="/login" className="text-[#E63B2E] hover:underline font-bold">
                                Masuk di sini
                            </Link>
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="sm:col-span-2">
                                <label className="block text-sm font-semibold text-[#16213E] mb-1.5">
                                    Nama Lengkap <span className="text-[#E63B2E]">*</span>
                                </label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#16213E]/40" />
                                    <input type="text" value={data.name}
                                        onChange={e => setData('name', e.target.value)}
                                        placeholder="Masukkan nama lengkap"
                                        className={`w-full pl-9 pr-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#16213E] ${errors.name ? 'border-[#E63B2E] bg-[#E63B2E]/5' : 'border-gray-200'}`} />
                                </div>
                                {errors.name && <p className="text-[#E63B2E] text-xs mt-1">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#16213E] mb-1.5">
                                    NIK <span className="text-[#E63B2E]">*</span>
                                </label>
                                <div className="relative">
                                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#16213E]/40" />
                                    <input type="text" value={data.nik}
                                        onChange={e => setData('nik', e.target.value.replace(/\D/g, '').slice(0, 16))}
                                        placeholder="16 digit NIK" maxLength={16}
                                        className={`w-full pl-9 pr-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#16213E] ${errors.nik ? 'border-[#E63B2E] bg-[#E63B2E]/5' : 'border-gray-200'}`} />
                                </div>
                                {errors.nik
                                    ? <p className="text-[#E63B2E] text-xs mt-1">{errors.nik}</p>
                                    : <p className="text-gray-400 text-xs mt-1">{data.nik.length}/16 digit</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#16213E] mb-1.5">
                                    Username <span className="text-[#E63B2E]">*</span>
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#16213E]/40 text-sm">@</span>
                                    <input type="text" value={data.username}
                                        onChange={e => setData('username', e.target.value.toLowerCase().replace(/\s/g, ''))}
                                        placeholder="username_unik"
                                        className={`w-full pl-8 pr-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#16213E] ${errors.username ? 'border-[#E63B2E] bg-[#E63B2E]/5' : 'border-gray-200'}`} />
                                </div>
                                {errors.username && <p className="text-[#E63B2E] text-xs mt-1">{errors.username}</p>}
                            </div>

                            <div className="sm:col-span-2">
                                <label className="block text-sm font-semibold text-[#16213E] mb-1.5">
                                    Email <span className="text-[#E63B2E]">*</span>
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#16213E]/40" />
                                    <input type="email" value={data.email}
                                        onChange={e => setData('email', e.target.value)}
                                        placeholder="email@contoh.com"
                                        className={`w-full pl-9 pr-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#16213E] ${errors.email ? 'border-[#E63B2E] bg-[#E63B2E]/5' : 'border-gray-200'}`} />
                                </div>
                                {errors.email && <p className="text-[#E63B2E] text-xs mt-1">{errors.email}</p>}
                            </div>

                            <div className="sm:col-span-2">
                                <label className="block text-sm font-semibold text-[#16213E] mb-1.5">
                                    No. Telepon <span className="text-[#E63B2E]">*</span>
                                </label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#16213E]/40" />
                                    <input type="text" value={data.phone}
                                        onChange={e => setData('phone', e.target.value.replace(/\D/g, '').slice(0, 13))}
                                        placeholder="08xxxxxxxxxx"
                                        className={`w-full pl-9 pr-4 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#16213E] ${errors.phone ? 'border-[#E63B2E] bg-[#E63B2E]/5' : 'border-gray-200'}`} />
                                </div>
                                {errors.phone && <p className="text-[#E63B2E] text-xs mt-1">{errors.phone}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#16213E] mb-1.5">
                                    Password <span className="text-[#E63B2E]">*</span>
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#16213E]/40" />
                                    <input type={showPassword ? 'text' : 'password'} value={data.password}
                                        onChange={e => setData('password', e.target.value)}
                                        placeholder="Min. 8 karakter"
                                        className={`w-full pl-9 pr-10 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#16213E] ${errors.password ? 'border-[#E63B2E] bg-[#E63B2E]/5' : 'border-gray-200'}`} />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#16213E]">
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                                {errors.password && <p className="text-[#E63B2E] text-xs mt-1">{errors.password}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#16213E] mb-1.5">
                                    Konfirmasi Password <span className="text-[#E63B2E]">*</span>
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#16213E]/40" />
                                    <input type={showConfirm ? 'text' : 'password'} value={data.password_confirmation}
                                        onChange={e => setData('password_confirmation', e.target.value)}
                                        placeholder="Ulangi password"
                                        className={`w-full pl-9 pr-10 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#16213E]
                                            ${data.password_confirmation && data.password !== data.password_confirmation ? 'border-[#E63B2E] bg-[#E63B2E]/5'
                                            : data.password_confirmation && data.password === data.password_confirmation ? 'border-green-400 bg-green-50'
                                            : 'border-gray-200'}`} />
                                    <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#16213E]">
                                        {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                                {data.password_confirmation && data.password !== data.password_confirmation && (
                                    <p className="text-[#E63B2E] text-xs mt-1">Password tidak cocok</p>
                                )}
                                {data.password_confirmation && data.password === data.password_confirmation && (
                                    <p className="text-green-600 text-xs mt-1">✓ Password cocok</p>
                                )}
                            </div>
                        </div>

                        {data.password && (
                            <div>
                                <div className="flex gap-1 mb-1">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${
                                            data.password.length >= i * 2
                                                ? i <= 1 ? 'bg-[#E63B2E]' : i <= 2 ? 'bg-yellow-400' : i <= 3 ? 'bg-blue-400' : 'bg-green-500'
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
                            <span className="text-[#16213E] font-semibold cursor-pointer hover:underline">Syarat &amp; Ketentuan</span>
                            {' '}dan{' '}
                            <span className="text-[#16213E] font-semibold cursor-pointer hover:underline">Kebijakan Privasi</span> kami.
                        </p>

                        <button type="submit" disabled={processing}
                            className="w-full bg-[#E63B2E] hover:bg-[#cf3024] disabled:opacity-50 text-white py-3.5 rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2 shadow-sm">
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

                        <p className="text-center text-sm text-[#16213E]/60">
                            Sudah punya akun?{' '}
                            <Link href="/login" className="text-[#E63B2E] hover:underline font-bold">Masuk</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}
