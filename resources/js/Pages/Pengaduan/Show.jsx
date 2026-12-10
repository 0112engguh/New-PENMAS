import AppLayout from '@/Layouts/AppLayout';
import { Head, router, usePage } from '@inertiajs/react';
import { useState, useRef } from 'react';
import {
    Send, User, Calendar, MapPin, Tag,
    ImagePlus, X, FileImage, Trash2, ZoomIn,
    CheckCircle, Clock, XCircle, ShieldCheck
} from 'lucide-react';

import Lightbox from '@/Components/Lightbox';
import GlassConfirmModal from '@/Components/GlassConfirmModal';
import TanggapanBubble from '@/Components/TanggapanBubble';
import ReportStatusTimeline from '@/Components/pengaduan/ReportStatusTimeline';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';

const STATUS_STYLES = {
    menunggu: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-200', label: 'Menunggu', icon: Clock },
    diproses: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200', label: 'Diproses', icon: ShieldCheck },
    selesai:  { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200', label: 'Selesai', icon: CheckCircle },
    ditolak:  { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200', label: 'Ditolak', icon: XCircle },
};

export default function Show({ pengaduan, petugasList }) {
    const { auth } = usePage().props;
    const user = auth.user;

    const [text, setText] = useState('');
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [sending, setSending] = useState(false);
    const [lightbox, setLightbox] = useState(null);

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [nextStatus, setNextStatus] = useState(null);

    const [statusForm, setStatusForm] = useState({
        status: pengaduan.status === 'menunggu' ? 'koordinasi' : (pengaduan.status === 'ditolak' ? 'diproses' : pengaduan.status),
        instansi_tujuan: '',
        komentar_petugas: '',
    });
    const [updatingStatus, setUpdatingStatus] = useState(false);

    const [verifyEditing, setVerifyEditing] = useState(false);
    const [verifying, setVerifying] = useState(false);
    const [verif, setVerif] = useState({
        petugas_id: pengaduan.petugas_id ?? '',
        is_valid: pengaduan.is_valid ?? true,
        catatan_admin: pengaduan.catatan_admin ?? '',
    });

    const fileRef = useRef();

    const s = STATUS_STYLES[pengaduan.status] ?? STATUS_STYLES.menunggu;
    const StatusIcon = s.icon;

    const canManageStatus = ['admin', 'petugas'].includes(user.role);

    const handleUpdateStatus = (status) => {
        setNextStatus(status);
        setConfirmOpen(true);
    };

    const confirmStatusChange = () => {
        router.post(`/pengaduan/${pengaduan.id}/status`,
            { status: nextStatus },
            {
                onFinish: () => {
                    setConfirmOpen(false);
                    setNextStatus(null);
                }
            }
        );
    };

    const submitStatusTimeline = (e) => {
        e.preventDefault();
        setUpdatingStatus(true);
        router.post(`/pengaduan/${pengaduan.id}/status`, statusForm, {
            preserveScroll: true,
            onSuccess: () => {
                setStatusForm((prev) => ({
                    ...prev,
                    instansi_tujuan: '',
                    komentar_petugas: '',
                }));
            },
            onFinish: () => setUpdatingStatus(false),
        });
    };

    const canVerify = user.role === 'admin'
        && !['selesai', 'ditolak'].includes(pengaduan.status);

    const submitVerifikasi = (e) => {
        e.preventDefault();
        setVerifying(true);

        router.post(`/pengaduan/${pengaduan.id}/verifikasi`, {
            is_verified: true,
            is_valid: verif.is_valid,
            catatan_admin: verif.catatan_admin,
            petugas_id: verif.is_valid ? (verif.petugas_id || null) : null,
        }, {
            preserveScroll: true,
            onFinish: () => {
                setVerifying(false);
                setVerifyEditing(false);
            },
        });
    };

    const handleSend = e => {
        e.preventDefault();
        if (!text.trim() && !file) return;

        setSending(true);

        const fd = new FormData();
        fd.append('tanggapan', text);
        if (file) fd.append('lampiran', file);

        router.post(`/pengaduan/${pengaduan.id}/tanggapan`, fd, {
            forceFormData: true,
            onFinish: () => {
                setSending(false);
                setText('');
                setFile(null);
                setPreview(null);
            }
        });
    };

    return (
        <AppLayout title={`Pengaduan #${pengaduan.kode_aduan}`}>
            <Head title={`Pengaduan - ${pengaduan.judul}`} />

            <Lightbox src={lightbox} onClose={() => setLightbox(null)} />

            <GlassConfirmModal
                open={confirmOpen}
                title="Konfirmasi Perubahan Status"
                message={`Yakin ingin mengubah status menjadi "${nextStatus}"?`}
                confirmText="Ya, Ubah"
                onConfirm={confirmStatusChange}
                onCancel={() => setConfirmOpen(false)}
            />

            <div className="max-w-3xl mx-auto space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden p-6">
                    <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                        <div className="min-w-0">
                            <span className="text-xs font-mono text-[#18181B] font-semibold bg-[#18181B]/10 px-2.5 py-1 rounded-lg">
                                {pengaduan.kode_aduan}
                            </span>
                            <h2 className="text-xl font-bold mt-2 break-words">
                                {pengaduan.judul}
                            </h2>
                        </div>

                        <span className={`inline-flex items-center gap-1 text-sm font-semibold px-3 py-1 rounded-full border flex-shrink-0 ${s.bg} ${s.text} ${s.border}`}>
                            <StatusIcon className="w-4 h-4" />
                            {s.label}
                        </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-gray-500 mb-4">
                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            {pengaduan.user?.name}
                        </div>
                        <div className="flex items-center gap-2 capitalize">
                            <Tag className="w-4 h-4" />
                            {pengaduan.kategori}
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {new Date(pengaduan.tanggal_pengaduan).toLocaleDateString('id-ID')}
                        </div>
                        {pengaduan.lokasi && (
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                {pengaduan.lokasi}
                            </div>
                        )}
                    </div>

                    <div className="bg-gray-50 rounded-xl p-4 text-sm leading-relaxed mb-4">
                        {pengaduan.isi_laporan}
                    </div>

                    {pengaduan.foto_url && (
                        <div
                            className="rounded-xl overflow-hidden cursor-zoom-in"
                            onClick={() => setLightbox(pengaduan.foto_url)}
                        >
                            <img
                                src={pengaduan.foto_url}
                                className="w-full max-h-72 object-cover"
                            />
                        </div>
                    )}

                    <div className="flex gap-2 mt-6 flex-wrap">
                        {canManageStatus && pengaduan.status !== 'ditolak' && (
                            <>
                                {pengaduan.status === 'menunggu' && (
                                    <button
                                        onClick={() => handleUpdateStatus('diproses')}
                                        className="px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-xl"
                                    >
                                        Tandai Diproses
                                    </button>
                                )}

                                {pengaduan.status === 'diproses' && (
                                    <button
                                        onClick={() => handleUpdateStatus('selesai')}
                                        className="px-4 py-2 bg-green-50 text-green-700 border border-green-200 rounded-xl"
                                    >
                                        Tandai Selesai
                                    </button>
                                )}

                                <button
                                    onClick={() => handleUpdateStatus('ditolak')}
                                    className="px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-xl"
                                >
                                    Tolak
                                </button>
                            </>
                        )}
                    </div>
                </div>

                {/* Status Laporan (Timeline + Perbarui/Koordinasi Status + Tanggapan) */}
                <ReportStatusTimeline
                    pengaduan={pengaduan}
                    statusLogs={pengaduan.status_logs ?? []}
                    showTanggapansInTimeline={false}
                >
                    {/* Form Update / Koordinasi Status untuk Admin & Petugas */}
                    {canManageStatus && (
                        <div className="border-t border-[#43240F]/10 bg-[#FBF6EC]/45 p-6">
                            <h3 className="text-sm font-bold text-[#43240F] mb-4 flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-[#FA5C46]" />
                                Perbarui atau Koordinasikan Status Laporan
                            </h3>
                            <form onSubmit={submitStatusTimeline} className="space-y-4">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="timeline_status" className="block text-xs font-medium text-[#43240F]/65 mb-1">
                                            Status Baru
                                        </label>
                                        <select
                                            id="timeline_status"
                                            value={statusForm.status}
                                            onChange={(e) => setStatusForm((s) => ({ ...s, status: e.target.value }))}
                                            className="w-full h-9 text-xs rounded-lg border border-[#43240F]/15 bg-white text-[#43240F] focus:border-[#43240F] focus:ring-[#43240F]/20"
                                        >
                                            <option value="koordinasi">Koordinasi (Teruskan ke Instansi)</option>
                                            <option value="diproses">Diproses (Sedang Ditangani)</option>
                                            <option value="selesai">Selesai (Tuntas)</option>
                                            <option value="ditolak">Ditolak</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="instansi_tujuan" className="block text-xs font-medium text-[#43240F]/65 mb-1">
                                            Instansi / Unit Tujuan
                                        </label>
                                        <Input
                                            id="instansi_tujuan"
                                            value={statusForm.instansi_tujuan}
                                            onChange={(e) => setStatusForm((s) => ({ ...s, instansi_tujuan: e.target.value }))}
                                            placeholder="Contoh: DINAS LINGKUNGAN HIDUP"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="komentar_petugas" className="block text-xs font-medium text-[#43240F]/65 mb-1">
                                        Komentar Petugas <span className="text-[#43240F]/45 font-normal">(opsional, tampil di timeline)</span>
                                    </label>
                                    <textarea
                                        id="komentar_petugas"
                                        rows={2}
                                        value={statusForm.komentar_petugas}
                                        onChange={(e) => setStatusForm((s) => ({ ...s, komentar_petugas: e.target.value }))}
                                        placeholder="Contoh: Mohon bantuan koordinasi karena lokasi berada di area publik..."
                                        className="w-full text-xs rounded-lg border border-[#43240F]/15 bg-white text-[#43240F] focus:border-[#43240F] focus:ring-[#43240F]/20 resize-none"
                                    />
                                </div>
                                <div className="flex justify-end">
                                    <Button type="submit" disabled={updatingStatus} size="sm">
                                        {updatingStatus ? 'Menyimpan...' : 'Simpan Riwayat Status'}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Tanggapan terintegrasi di dalam Status Laporan */}
                    <div className="border-t border-[#43240F]/10 p-6">
                        <h3 className="text-sm font-bold text-[#43240F] mb-4">
                            Tanggapan ({pengaduan.tanggapans?.length || 0})
                        </h3>

                        {pengaduan.tanggapans?.length > 0 ? (
                            <div className="space-y-4 mb-6">
                                {pengaduan.tanggapans.map(t => (
                                    <TanggapanBubble
                                        key={t.id}
                                        t={t}
                                        currentUserId={user.id}
                                        onDelete={(id) => router.delete(`/tanggapan/${id}`)}
                                        onLightbox={setLightbox}
                                    />
                                ))}
                            </div>
                        ) : (
                            <p className="text-xs text-[#43240F]/55 mb-5">
                                Belum ada tanggapan pada laporan ini.
                            </p>
                        )}

                        {pengaduan.status !== 'ditolak' && (
                            <>
                                {preview && (
                                    <div className="mb-2 relative w-24">
                                        <img src={preview} alt="Pratinjau lampiran" className="rounded-lg border border-[#43240F]/15" />
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setFile(null);
                                                setPreview(null);
                                            }}
                                            aria-label="Hapus lampiran"
                                            className="absolute top-1 right-1 bg-[#43240F]/75 text-white rounded-full p-1 hover:bg-[#43240F]"
                                        >
                                            <X className="w-3 h-3" />
                                        </button>
                                    </div>
                                )}

                                <form onSubmit={handleSend} className="flex items-center gap-2 bg-[#FBF6EC]/70 border border-[#43240F]/15 rounded-xl p-2 focus-within:border-[#43240F] transition-colors">
                                    <input
                                        type="file"
                                        accept="image/*,.pdf"
                                        ref={fileRef}
                                        className="hidden"
                                        onChange={(e) => {
                                            const f = e.target.files[0];
                                            if (!f) return;

                                            setFile(f);
                                            setPreview(URL.createObjectURL(f));
                                        }}
                                    />

                                    <button
                                        type="button"
                                        onClick={() => fileRef.current.click()}
                                        aria-label="Lampirkan gambar atau PDF"
                                        className="p-2 text-[#43240F]/55 hover:text-[#43240F] transition-colors"
                                    >
                                        <ImagePlus className="w-5 h-5" />
                                    </button>

                                    <textarea
                                        value={text}
                                        onChange={e => setText(e.target.value)}
                                        placeholder="Tulis tanggapan..."
                                        rows={1}
                                        className="flex-1 bg-transparent resize-none outline-none text-sm text-[#43240F] placeholder:text-[#43240F]/45"
                                    />

                                    <button
                                        type="submit"
                                        disabled={sending}
                                        aria-label="Kirim tanggapan"
                                        className="p-2 bg-[#43240F] hover:bg-[#5A3217] text-[#FBF6EC] rounded-lg transition-colors disabled:opacity-60"
                                    >
                                        {sending ? '...' : <Send className="w-4 h-4" />}
                                    </button>
                                </form>
                            </>
                        )}
                    </div>
                </ReportStatusTimeline>

                {canVerify && (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <div className="flex items-center justify-between gap-3 mb-4">
                            <h3 className="font-semibold flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-[#18181B]" />
                                Verifikasi & Tugaskan Petugas
                            </h3>

                            {pengaduan.is_verified && !verifyEditing && (
                                <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${pengaduan.is_valid ? 'bg-green-100 text-green-800 border-green-200' : 'bg-red-100 text-red-800 border-red-200'}`}>
                                    {pengaduan.is_valid ? 'Terverifikasi' : 'Ditolak'}
                                </span>
                            )}
                        </div>

                        {pengaduan.is_verified && !verifyEditing ? (
                            <div className="space-y-3">
                                <dl className="text-sm space-y-2">
                                    <div className="flex gap-2">
                                        <dt className="text-gray-500 w-28 shrink-0">Petugas</dt>
                                        <dd className="font-medium text-gray-800">
                                            {pengaduan.petugas?.name
                                                ?? petugasList?.find(p => p.id === pengaduan.petugas_id)?.name
                                                ?? '—'}
                                        </dd>
                                    </div>
                                    <div className="flex gap-2">
                                        <dt className="text-gray-500 w-28 shrink-0">Catatan Admin</dt>
                                        <dd className="text-gray-700">
                                            {pengaduan.catatan_admin || <span className="text-gray-400">Tidak ada catatan</span>}
                                        </dd>
                                    </div>
                                </dl>

                                <button
                                    type="button"
                                    onClick={() => setVerifyEditing(true)}
                                    className="px-4 py-2 text-sm bg-[#FAFAFA] text-[#18181B] font-semibold border border-[#18181B]/15 rounded-xl hover:bg-[#18181B]/5 transition-colors"
                                >
                                    Ubah Verifikasi
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={submitVerifikasi} className="space-y-4">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="petugas_id" className="block text-xs font-medium text-gray-500 mb-1">
                                            Petugas Penanggung Jawab
                                        </label>
                                        <select
                                            id="petugas_id"
                                            value={verif.petugas_id}
                                            disabled={!verif.is_valid}
                                            onChange={e => setVerif(v => ({ ...v, petugas_id: e.target.value }))}
                                            className="w-full text-sm rounded-xl border-gray-200 bg-gray-50 focus:border-[#18181B] focus:ring-[#18181B] disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <option value="">— Pilih Petugas —</option>
                                            {petugasList?.map(p => (
                                                <option key={p.id} value={p.id}>{p.name}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="flex items-end pb-1">
                                        <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer select-none">
                                            <input
                                                type="checkbox"
                                                checked={verif.is_valid}
                                                onChange={e => setVerif(v => ({ ...v, is_valid: e.target.checked }))}
                                                className="rounded border-gray-300 text-[#18181B] focus:ring-[#18181B]"
                                            />
                                            Pengaduan valid
                                        </label>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="catatan_admin" className="block text-xs font-medium text-gray-500 mb-1">
                                        Catatan Admin <span className="text-gray-400 font-normal">(opsional)</span>
                                    </label>
                                    <textarea
                                        id="catatan_admin"
                                        rows={2}
                                        value={verif.catatan_admin}
                                        onChange={e => setVerif(v => ({ ...v, catatan_admin: e.target.value }))}
                                        placeholder="Catatan untuk petugas atau pelapor..."
                                        className="w-full text-sm rounded-xl border-gray-200 bg-gray-50 focus:border-[#18181B] focus:ring-[#18181B] resize-none"
                                    />
                                </div>

                                <div className="flex items-center justify-end gap-2">
                                    {pengaduan.is_verified && (
                                        <button
                                            type="button"
                                            onClick={() => setVerifyEditing(false)}
                                            className="px-4 py-2 text-sm text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                                        >
                                            Batal
                                        </button>
                                    )}
                                    <button
                                        type="submit"
                                        disabled={verifying}
                                        className={`px-4 py-2 text-sm font-semibold text-white rounded-xl transition-colors disabled:opacity-60 ${verif.is_valid ? 'bg-[#18181B] hover:bg-[#27272A]' : 'bg-[#18181B] hover:bg-[#27272A]'}`}
                                    >
                                        {verifying ? 'Menyimpan...' : (verif.is_valid ? 'Verifikasi & Tugaskan' : 'Tolak Pengaduan')}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}