import { useState } from 'react';
import { HardHat, ChevronDown, ChevronUp, MessageSquare, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';

const STATUS_TIMELINE_META = {
    koordinasi: {
        label: 'Koordinasi',
        dot: 'bg-violet-600',
        ring: 'ring-violet-100',
    },
    diproses: {
        label: 'Diproses',
        dot: 'bg-sky-600',
        ring: 'ring-sky-100',
    },
    selesai: {
        label: 'Selesai',
        dot: 'bg-[#4E5D1A]',
        ring: 'ring-[#DDF146]/50',
    },
    menunggu: {
        label: 'Menunggu',
        dot: 'bg-[#FA5C46]',
        ring: 'ring-[#FA5C46]/20',
    },
    ditolak: {
        label: 'Ditolak',
        dot: 'bg-rose-600',
        ring: 'ring-rose-100',
    },
};

function formatTimelineDate(dateStr) {
    if (!dateStr) return '-';
    const d = new Date(dateStr);
    const datePart = d.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
    const timePart = d.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    });
    return `${datePart} • ${timePart}`;
}

const TIPE_BADGE = {
    admin: 'bg-rose-100 text-rose-700',
    petugas: 'bg-sky-100 text-sky-700',
    masyarakat: 'bg-[#43240F]/8 text-[#43240F]/75',
};

export default function ReportStatusTimeline({
    pengaduan,
    statusLogs = [],
    tanggapans,
    showTanggapansInTimeline = true,
    children,
}) {
    const [showAll, setShowAll] = useState(false);

    // Fallback timeline for legacy records without statusLogs
    const baseStatusItems =
        statusLogs && statusLogs.length > 0
            ? statusLogs
            : [
                  ...(pengaduan?.status && pengaduan.status !== 'menunggu'
                      ? [
                            {
                                id: 'current',
                                status: pengaduan.status,
                                keterangan:
                                    pengaduan.status === 'selesai'
                                        ? 'Laporan telah diselesaikan oleh'
                                        : pengaduan.status === 'ditolak'
                                        ? 'Laporan ditolak oleh'
                                        : 'Laporan sedang diproses oleh',
                                instansi_tujuan: pengaduan.petugas?.name
                                    ? pengaduan.petugas.name.toUpperCase()
                                    : 'PETUGAS LAPOR WARGA',
                                komentar_petugas: pengaduan.catatan_admin || null,
                                created_at: pengaduan.updated_at || pengaduan.created_at,
                            },
                        ]
                      : []),
                  {
                      id: 'initial',
                      status: 'menunggu',
                      keterangan: 'Laporan diterima oleh',
                      instansi_tujuan: 'SISTEM LAPOR WARGA',
                      komentar_petugas: null,
                      created_at: pengaduan?.tanggal_pengaduan || pengaduan?.created_at,
                  },
              ];

    const tanggapanList = showTanggapansInTimeline
        ? (tanggapans ?? pengaduan?.tanggapans ?? [])
        : [];

    const items = [
        ...baseStatusItems.map((log, idx) => ({
            ...log,
            _kind: 'status',
            _key: `status-${log.id ?? idx}`,
            _ts: log.created_at ? new Date(log.created_at).getTime() : 0,
        })),
        ...tanggapanList.map((t, idx) => ({
            ...t,
            _kind: 'tanggapan',
            _key: `tanggapan-${t.id ?? idx}`,
            _ts: t.created_at ? new Date(t.created_at).getTime() : 0,
        })),
    ].sort((a, b) => b._ts - a._ts);

    const visibleItems = showAll ? items : items.slice(0, 4);
    const hasMore = items.length > 4;

    return (
        <Card className="overflow-hidden">
            <CardHeader className="pb-3 border-b border-[#43240F]/8 flex flex-row items-center justify-between gap-2">
                <CardTitle className="text-base font-bold text-[#43240F]">
                    Status Laporan
                </CardTitle>
                {tanggapanList.length > 0 && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FBF6EC] border border-[#43240F]/12 text-[#43240F]/75">
                        <MessageSquare className="w-3 h-3" aria-hidden="true" />
                        {tanggapanList.length} tanggapan
                    </span>
                )}
            </CardHeader>

            <CardContent className="pt-5 pb-4">
                <div className="relative pl-6 space-y-6">
                    {/* Vertical timeline connector */}
                    {visibleItems.length > 1 && (
                        <div
                            aria-hidden="true"
                            className="absolute left-[9px] top-2 bottom-3 w-0.5 bg-[#43240F]/12"
                        />
                    )}

                    {visibleItems.map((item, index) => {
                        const isLatest = index === 0;

                        if (item._kind === 'tanggapan') {
                            const lampiranUrl = item.lampiran ? `/storage/${item.lampiran}` : null;
                            const isPdf = item.lampiran?.toLowerCase().endsWith('.pdf');
                            const tipeBadge = TIPE_BADGE[item.tipe] ?? TIPE_BADGE.masyarakat;
                            const isStaff = item.tipe && item.tipe !== 'masyarakat';

                            return (
                                <div key={item._key} className="relative">
                                    <span
                                        aria-hidden="true"
                                        className={`absolute -left-6 top-1 rounded-full ${
                                            isStaff ? 'bg-sky-600' : 'bg-[#43240F]/55'
                                        } ${
                                            isLatest
                                                ? 'w-4 h-4 -translate-x-[1px] ring-4 ring-sky-100'
                                                : 'w-2.5 h-2.5 translate-x-[2px]'
                                        }`}
                                    />

                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h4 className="text-sm font-bold text-[#43240F] leading-snug">
                                                {item.user?.name ?? 'Pengguna'}
                                            </h4>
                                            {item.tipe && (
                                                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${tipeBadge}`}>
                                                    {item.tipe}
                                                </span>
                                            )}
                                        </div>

                                        <p className="text-[11px] text-[#43240F]/50 mt-0.5 font-medium">
                                            {formatTimelineDate(item.created_at)}
                                        </p>

                                        <div className="mt-2 bg-[#FBF6EC] border border-[#43240F]/10 rounded-xl p-3 space-y-2">
                                            {lampiranUrl && !isPdf && (
                                                <a
                                                    href={lampiranUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="block w-full max-w-xs rounded-lg overflow-hidden border border-[#43240F]/10"
                                                >
                                                    <img
                                                        src={lampiranUrl}
                                                        alt="Lampiran tanggapan"
                                                        className="w-full h-40 object-cover hover:opacity-95 transition-opacity"
                                                    />
                                                </a>
                                            )}

                                            {lampiranUrl && isPdf && (
                                                <a
                                                    href={lampiranUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FA5C46] hover:underline"
                                                >
                                                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                                                    Lihat Lampiran PDF
                                                </a>
                                            )}

                                            {item.tanggapan && (
                                                <p className="text-xs sm:text-[13px] text-[#43240F]/85 leading-relaxed whitespace-pre-line">
                                                    {item.tanggapan}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        }

                        const log = item;
                        const meta = STATUS_TIMELINE_META[log.status] ?? STATUS_TIMELINE_META.menunggu;

                        return (
                            <div key={item._key} className="relative">
                                {/* Node Circle */}
                                <span
                                    aria-hidden="true"
                                    className={`absolute -left-6 top-1 rounded-full ${meta.dot} ${
                                        isLatest
                                            ? `w-4 h-4 -translate-x-[1px] ring-4 ${meta.ring}`
                                            : 'w-2.5 h-2.5 translate-x-[2px]'
                                    }`}
                                />

                                <div>
                                    <h4 className="text-sm font-bold text-[#43240F] leading-snug">
                                        {meta.label}
                                    </h4>

                                    <p className="text-xs sm:text-[13px] text-[#43240F]/80 mt-1 leading-relaxed">
                                        {log.keterangan || 'Status diperbarui oleh'}{' '}
                                        {log.instansi_tujuan && (
                                            <span className="font-bold text-[#43240F] uppercase">
                                                {log.instansi_tujuan}
                                            </span>
                                        )}
                                    </p>

                                    <p className="text-[11px] text-[#43240F]/50 mt-1.5 font-medium">
                                        {formatTimelineDate(log.created_at)}
                                    </p>

                                    {log.komentar_petugas && (
                                        <div className="mt-3 flex items-start gap-2.5">
                                            <div className="w-7 h-7 rounded-full bg-[#F5EFE2] border border-[#43240F]/10 flex items-center justify-center shrink-0 mt-0.5">
                                                <HardHat className="w-3.5 h-3.5 text-[#43240F]/70" aria-hidden="true" />
                                            </div>
                                            <div className="flex-1 bg-[#FBF6EC] border border-[#43240F]/10 rounded-xl px-3.5 py-2.5 text-xs text-[#43240F]/85 leading-relaxed">
                                                <span className="font-semibold text-[#43240F]">
                                                    Komentar petugas:{' '}
                                                </span>
                                                {log.komentar_petugas}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {hasMore && (
                    <div className="mt-5 pt-3 border-t border-[#43240F]/8 text-center">
                        <button
                            type="button"
                            onClick={() => setShowAll(!showAll)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FA5C46] hover:text-[#E54B35] transition-colors"
                        >
                            <span>{showAll ? 'Tampilkan Lebih Sedikit' : `Lihat Semua (${items.length})`}</span>
                            {showAll ? (
                                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                )}
            </CardContent>

            {children}
        </Card>
    );
}
