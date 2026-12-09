import { useMemo, useState } from 'react';
import { Link, router } from '@inertiajs/react';
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from 'recharts';
import {
    Clock,
    Hourglass,
    Users,
    CheckCircle2,
    FileSpreadsheet,
    Plus,
    ClipboardList,
    Calendar,
    ChevronDown,
    Download,
    ChevronRight,
    Info,
    Search,
    SlidersHorizontal,
    ChevronsLeft,
    ChevronLeft,
    ChevronsRight,
    ArrowUpDown,
    FileText,
} from 'lucide-react';
import Avatar from '@/Components/Avatar';
import { Button } from '@/Components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/Components/ui/card';
import { Badge } from '@/Components/ui/badge';
import { Input } from '@/Components/ui/input';
import { Checkbox } from '@/Components/ui/checkbox';
import { SegmentedTabs } from '@/Components/ui/tabs';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/Components/ui/table';

const STATUS_META = {
    menunggu: { label: 'Menunggu', variant: 'warning', dot: 'bg-[#FA5C46]' },
    diproses: { label: 'Diproses', variant: 'info', dot: 'bg-[#009999]' },
    selesai: { label: 'Selesai', variant: 'success', dot: 'bg-[#4E5D1A]' },
    ditolak: { label: 'Ditolak', variant: 'destructive', dot: 'bg-[#FA5C46]' },
};

const KATEGORI_META = {
    infrastruktur: { label: 'Infrastruktur', variant: 'violet', dot: 'bg-violet-500' },
    kebersihan: { label: 'Kebersihan', variant: 'success', dot: 'bg-[#4E5D1A]' },
    pelayanan: { label: 'Pelayanan', variant: 'info', dot: 'bg-[#009999]' },
    keamanan: { label: 'Keamanan', variant: 'destructive', dot: 'bg-[#FA5C46]' },
    lingkungan: { label: 'Lingkungan', variant: 'success', dot: 'bg-[#4E5D1A]' },
    lainnya: { label: 'Lainnya', variant: 'outline', dot: 'bg-[#FA5C46]' },
};

const DONUT_COLORS = ['#43240F', '#FA5C46', '#4E5D1A', '#DDF146'];

function formatMonthLabel(ym) {
    if (!ym || !ym.includes('-')) return ym || '-';
    const [year, month] = ym.split('-');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const idx = parseInt(month, 10) - 1;
    return months[idx] ? `${months[idx]} ${year.slice(2)}` : ym;
}

function formatShortDate(dateString) {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
}

function ChartTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null;
    return (
        <div className="rounded-lg border border-[#43240F]/12 bg-white px-3 py-2 shadow-md text-xs">
            <p className="font-semibold text-[#43240F] mb-1">{label}</p>
            {payload.map((entry) => (
                <div key={entry.dataKey} className="flex items-center justify-between gap-4 text-[#43240F]/75">
                    <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                        {entry.name}
                    </span>
                    <span className="font-semibold text-[#43240F]">{entry.value}</span>
                </div>
            ))}
        </div>
    );
}

export default function ShadcnDashboardView({
    pageTitle = 'Dashboard Pengaduan',
    role = 'admin',
    stats = {},
    recentPengaduan = [],
    chartData = [],
    kategoriStats = [],
}) {
    const [barRange, setBarRange] = useState('month');
    const [channelRange, setChannelRange] = useState('M');
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('semua');
    const [selectedIds, setSelectedIds] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);

    const total = stats.total_pengaduan ?? stats.total ?? 0;
    const menunggu = stats.menunggu ?? 0;
    const diproses = stats.diproses ?? 0;
    const selesai = stats.selesai ?? 0;
    const ditolak = stats.ditolak ?? 0;
    const rate = total > 0 ? Math.round((selesai / total) * 100) : 0;

    // Donut data
    const donutItems = useMemo(() => {
        const items = [
            { name: 'Selesai', value: selesai, color: DONUT_COLORS[0] },
            { name: 'Diproses', value: diproses, color: DONUT_COLORS[1] },
            { name: 'Menunggu', value: menunggu, color: DONUT_COLORS[2] },
            { name: 'Ditolak', value: ditolak, color: DONUT_COLORS[3] },
        ];
        const sum = items.reduce((acc, i) => acc + i.value, 0);
        if (sum === 0) {
            return [{ name: 'Belum ada data', value: 1, color: '#EFE6D5', empty: true }];
        }
        return items.filter((i) => i.value > 0);
    }, [selesai, diproses, menunggu, ditolak]);

    // Area + Bar chart normalized data (pad if < 2 items so curves render cleanly)
    const normalizedChart = useMemo(() => {
        if (chartData && chartData.length >= 2) {
            return chartData.map((d) => ({
                label: formatMonthLabel(d.bulan),
                total: Number(d.total) || 0,
                selesai: Number(d.selesai) || 0,
                sisa: Math.max(0, (Number(d.total) || 0) - (Number(d.selesai) || 0)),
            }));
        }
        const baseLabels = ['Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
        return baseLabels.map((lbl, idx) => {
            const existing = chartData?.[0];
            const valTotal = idx === baseLabels.length - 1 ? (existing ? Number(existing.total) : total) : 0;
            const valSelesai = idx === baseLabels.length - 1 ? (existing ? Number(existing.selesai) : selesai) : 0;
            return {
                label: lbl,
                total: valTotal,
                selesai: valSelesai,
                sisa: Math.max(0, valTotal - valSelesai),
            };
        });
    }, [chartData, total, selesai]);

    // Category distribution
    const categoryBreakdown = useMemo(() => {
        if (kategoriStats && kategoriStats.length > 0) {
            const sum = kategoriStats.reduce((a, b) => a + Number(b.total), 0) || 1;
            return kategoriStats.slice(0, 3).map((k, idx) => ({
                name: k.kategori ? k.kategori.charAt(0).toUpperCase() + k.kategori.slice(1) : 'Lainnya',
                count: Number(k.total),
                pct: Math.round((Number(k.total) / sum) * 100),
                dot: idx === 0 ? 'bg-[#43240F]' : idx === 1 ? 'bg-[#FA5C46]' : 'bg-[#DDF146]',
            }));
        }
        return [
            { name: 'Infrastruktur', count: 0, pct: 0, dot: 'bg-[#43240F]' },
            { name: 'Kebersihan', count: 0, pct: 0, dot: 'bg-[#FA5C46]' },
        ];
    }, [kategoriStats]);

    // Filtered table rows
    const filteredRows = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return recentPengaduan.filter((row) => {
            const matchesStatus = statusFilter === 'semua' || row.status === statusFilter;
            const matchesQuery =
                !q ||
                row.judul?.toLowerCase().includes(q) ||
                row.kode_aduan?.toLowerCase().includes(q) ||
                row.lokasi?.toLowerCase().includes(q) ||
                row.user?.name?.toLowerCase().includes(q) ||
                row.kategori?.toLowerCase().includes(q);
            return matchesStatus && matchesQuery;
        });
    }, [recentPengaduan, searchQuery, statusFilter]);

    const pageSize = 6;
    const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
    const safePage = Math.min(currentPage, totalPages);
    const paginatedRows = filteredRows.slice((safePage - 1) * pageSize, safePage * pageSize);

    const allVisibleSelected =
        paginatedRows.length > 0 && paginatedRows.every((r) => selectedIds.includes(r.id));

    const toggleSelectAll = () => {
        if (allVisibleSelected) {
            setSelectedIds((prev) => prev.filter((id) => !paginatedRows.some((r) => r.id === id)));
        } else {
            const next = new Set([...selectedIds, ...paginatedRows.map((r) => r.id)]);
            setSelectedIds(Array.from(next));
        }
    };

    const toggleRow = (id) => {
        setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
    };

    const cycleStatusFilter = () => {
        const order = ['semua', 'menunggu', 'diproses', 'selesai', 'ditolak'];
        const next = order[(order.indexOf(statusFilter) + 1) % order.length];
        setStatusFilter(next);
        setCurrentPage(1);
    };

    return (
        <div className="space-y-5 max-w-[1440px] mx-auto">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#43240F]">
                    {pageTitle}
                </h2>
                <div className="flex items-center gap-2">
                    <Link href={role === 'admin' ? '/admin/laporan' : '/pengaduan/publik'}>
                        <Button variant="outline" size="sm">
                            <FileSpreadsheet className="w-3.5 h-3.5 text-[#43240F]/75" />
                            <span>Laporan</span>
                        </Button>
                    </Link>
                    <Link href={role === 'masyarakat' ? '/pengaduan/create' : '/pengaduan'}>
                        <Button size="sm">
                            {role === 'masyarakat' ? (
                                <>
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>Buat Pengaduan</span>
                                </>
                            ) : (
                                <>
                                    <ClipboardList className="w-3.5 h-3.5" />
                                    <span>Kelola Aduan</span>
                                </>
                            )}
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Row 1: 4 Equal KPI Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                    {
                        label: 'Total Pengaduan',
                        value: total,
                        sub: `${rate}% tingkat tuntas`,
                        positive: true,
                        icon: Clock,
                    },
                    {
                        label: 'Menunggu Verifikasi',
                        value: menunggu,
                        sub: 'Perlu tindak lanjut segera',
                        positive: menunggu === 0,
                        icon: Hourglass,
                    },
                    {
                        label: 'Sedang Diproses',
                        value: diproses,
                        sub: role === 'admin' ? `${stats.total_petugas ?? 0} petugas aktif` : 'Dalam penanganan',
                        positive: true,
                        icon: Users,
                    },
                    {
                        label: 'Selesai Ditangani',
                        value: selesai,
                        sub: role === 'admin' ? `${stats.total_pengguna ?? 0} warga terdaftar` : 'Aduan telah tuntas',
                        positive: true,
                        icon: CheckCircle2,
                    },
                ].map((kpi) => {
                    const Icon = kpi.icon;
                    return (
                        <Card key={kpi.label}>
                            <CardContent className="p-4 pt-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-medium text-[#43240F]/60">{kpi.label}</span>
                                    <Icon className="w-4 h-4 text-[#43240F]/45" />
                                </div>
                                <div className="mt-2.5 mb-1 text-2xl sm:text-[26px] font-bold tracking-tight text-[#43240F]">
                                    {Number(kpi.value).toLocaleString('id-ID')}
                                </div>
                                <p className="text-[11px]">
                                    <span className={kpi.positive ? 'text-[#4E5D1A] font-medium' : 'text-[#FA5C46] font-medium'}>
                                        {kpi.sub}
                                    </span>
                                </p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Row 2: Donut (4 cols) + Area Overview (8 cols) */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                {/* Left Donut Card */}
                <Card className="xl:col-span-4 flex flex-col justify-between">
                    <CardHeader className="pb-2">
                        <CardTitle>Distribusi Status</CardTitle>
                        <CardDescription>Ringkasan status pengaduan saat ini</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col justify-between">
                        <div className="flex items-center gap-4 my-2">
                            <div className="relative w-32 h-32 shrink-0">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={donutItems}
                                            dataKey="value"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={42}
                                            outerRadius={58}
                                            paddingAngle={2}
                                            strokeWidth={0}
                                        >
                                            {donutItems.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                    <span className="text-[10px] text-[#43240F]/45 font-medium">Total</span>
                                    <span className="text-base font-bold text-[#43240F] leading-tight">{total}</span>
                                </div>
                            </div>

                            <div className="flex-1 space-y-2.5 text-xs">
                                {[
                                    { label: 'Selesai', val: selesai, dot: 'bg-[#43240F]' },
                                    { label: 'Diproses', val: diproses, dot: 'bg-[#FA5C46]' },
                                    { label: 'Menunggu', val: menunggu, dot: 'bg-[#DDF146]' },
                                ].map((item) => {
                                    const pct = total > 0 ? Math.round((item.val / total) * 100) : 0;
                                    return (
                                        <div key={item.label} className="flex items-center justify-between gap-2">
                                            <span className="flex items-center gap-2 text-[#43240F]/75">
                                                <span className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />
                                                {item.label}
                                            </span>
                                            <div className="flex items-center gap-3 tabular-nums">
                                                <span className="font-semibold text-[#43240F]">{item.val}</span>
                                                <span className="text-[#43240F]/45 w-8 text-right">{pct}%</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="border-t border-[#43240F]/10 pt-3 mt-2 flex items-center justify-between text-xs">
                            <span className="text-[#43240F]/60">Tingkat penyelesaian</span>
                            <span className="text-base font-bold text-[#43240F]">{rate}%</span>
                        </div>
                    </CardContent>
                </Card>

                {/* Right Area Chart Card */}
                <Card className="xl:col-span-8 flex flex-col justify-between">
                    <CardHeader className="flex-row items-start justify-between space-y-0 pb-3">
                        <div>
                            <CardTitle>Ringkasan Pengaduan</CardTitle>
                            <CardDescription className="mt-1">Laporan masuk dan selesai per bulan</CardDescription>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Button variant="outline" size="sm" className="h-8 text-xs">
                                <Calendar className="w-3.5 h-3.5 text-[#43240F]/60" />
                                <span>6 Bulan</span>
                                <ChevronDown className="w-3 h-3 text-[#43240F]/45" />
                            </Button>
                            <Link href={role === 'admin' ? '/admin/laporan' : '/pengaduan/publik'}>
                                <Button variant="outline" size="icon" aria-label="Unduh ringkasan">
                                    <Download className="w-3.5 h-3.5 text-[#43240F]/75" />
                                </Button>
                            </Link>
                        </div>
                    </CardHeader>

                    <CardContent>
                        <div className="flex flex-wrap items-end justify-between gap-4 mb-3">
                            <div className="flex items-center gap-7">
                                <div>
                                    <div className="flex items-center gap-1.5 text-[11px] text-[#43240F]/60 mb-0.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#43240F]" />
                                        <span>Masuk</span>
                                    </div>
                                    <p className="text-xl font-bold text-[#43240F] tabular-nums">{total}</p>
                                </div>
                                <div>
                                    <div className="flex items-center gap-1.5 text-[11px] text-[#43240F]/60 mb-0.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#FA5C46]" />
                                        <span>Selesai</span>
                                    </div>
                                    <p className="text-xl font-bold text-[#43240F] tabular-nums">{selesai}</p>
                                </div>
                            </div>
                            <span className="text-xs font-medium text-[#4E5D1A]">
                                +{rate}% dari total laporan
                            </span>
                        </div>

                        <div className="h-[165px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={normalizedChart} margin={{ top: 6, right: 8, left: -24, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="shadcnAreaFill" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#43240F" stopOpacity={0.12} />
                                            <stop offset="95%" stopColor="#43240F" stopOpacity={0.0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F5EFE2" />
                                    <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#8C6D56' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 11, fill: '#FA5C46' }} axisLine={false} tickLine={false} allowDecimals={false} />
                                    <Tooltip content={<ChartTooltip />} />
                                    <Area
                                        type="monotone"
                                        dataKey="total"
                                        name="Laporan Masuk"
                                        stroke="#43240F"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#shadcnAreaFill)"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="selesai"
                                        name="Selesai"
                                        stroke="#FA5C46"
                                        strokeWidth={1.75}
                                        fill="transparent"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Row 3: 3-Column Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Col 1: Recent Activities */}
                <Card className="flex flex-col">
                    <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
                        <div>
                            <CardTitle>Aktivitas Terbaru</CardTitle>
                            <CardDescription className="mt-1">Laporan warga terkini</CardDescription>
                        </div>
                        <Link href="/pengaduan">
                            <Button variant="outline" size="sm" className="h-7 px-2.5 text-[11px]">
                                <span>Lihat semua</span>
                                <ChevronRight className="w-3 h-3" />
                            </Button>
                        </Link>
                    </CardHeader>
                    <CardContent className="flex-1 space-y-3">
                        {recentPengaduan.length === 0 ? (
                            <div className="py-8 text-center text-xs text-[#43240F]/45">
                                Belum ada aktivitas laporan.
                            </div>
                        ) : (
                            recentPengaduan.slice(0, 4).map((item) => (
                                <Link
                                    key={item.id}
                                    href={`/pengaduan/${item.id}`}
                                    className="flex items-start justify-between gap-3 rounded-lg p-1.5 -mx-1.5 hover:bg-[#FBF6EC] transition-colors"
                                >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                        <Avatar user={item.user} size="sm" />
                                        <div className="min-w-0">
                                            <p className="text-xs font-semibold text-[#43240F] truncate">
                                                {item.user?.name ?? 'Warga'}
                                            </p>
                                            <p className="text-[11px] text-[#43240F]/60 truncate">
                                                {item.judul}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="text-[10px] text-[#43240F]/45 whitespace-nowrap shrink-0 mt-0.5">
                                        {formatShortDate(item.tanggal_pengaduan || item.created_at)}
                                    </span>
                                </Link>
                            ))
                        )}
                    </CardContent>
                </Card>

                {/* Col 2: Stacked Bar Chart */}
                <Card className="flex flex-col justify-between">
                    <CardHeader className="flex-row items-start justify-between space-y-0 pb-2">
                        <div>
                            <CardTitle>Kinerja Bulanan</CardTitle>
                            <CardDescription className="mt-1">Selesai vs total aduan</CardDescription>
                        </div>
                        <SegmentedTabs
                            compact
                            value={barRange}
                            onChange={setBarRange}
                            options={[
                                { label: 'Minggu', value: 'week' },
                                { label: 'Bulan', value: 'month' },
                                { label: 'Tahun', value: 'year' },
                            ]}
                        />
                    </CardHeader>
                    <CardContent>
                        <div className="mb-3">
                            <p className="text-2xl font-bold text-[#43240F] tabular-nums">{selesai}</p>
                            <p className="text-[11px] text-[#4E5D1A] font-medium">
                                +{rate}% laporan diselesaikan
                            </p>
                        </div>
                        <div className="h-[135px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={normalizedChart} margin={{ top: 4, right: 4, left: 4, bottom: 0 }} barSize={22}>
                                    <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#8C6D56' }} axisLine={false} tickLine={false} />
                                    <Tooltip content={<ChartTooltip />} cursor={{ fill: '#F5EFE2' }} />
                                    <Bar dataKey="selesai" name="Selesai" stackId="a" fill="#43240F" radius={[0, 0, 4, 4]} />
                                    <Bar dataKey="sisa" name="Belum Selesai" stackId="a" fill="#EFE6D5" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Col 3: Category Channel Breakdown */}
                <Card className="flex flex-col justify-between">
                    <CardHeader className="flex-row items-start justify-between space-y-0 pb-2">
                        <div>
                            <CardTitle>Kategori Aduan</CardTitle>
                            <CardDescription className="mt-1">Distribusi kategori laporan</CardDescription>
                        </div>
                        <SegmentedTabs
                            compact
                            value={channelRange}
                            onChange={setChannelRange}
                            options={[
                                { label: 'H', value: 'D' },
                                { label: 'M', value: 'W' },
                                { label: 'B', value: 'M' },
                                { label: 'T', value: 'Y' },
                            ]}
                        />
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <p className="text-2xl font-bold text-[#43240F] tabular-nums">{total}</p>
                            <p className="text-[11px] text-[#4E5D1A] font-medium">
                                100% laporan terklasifikasi
                            </p>
                        </div>

                        {/* Segmented Progress Bar */}
                        <div className="h-2 w-full rounded-full bg-[#F5EFE2] overflow-hidden flex">
                            {categoryBreakdown.map((cat, idx) => (
                                <div
                                    key={cat.name}
                                    style={{ width: `${Math.max(cat.pct, idx === 0 && total === 0 ? 100 : 0)}%` }}
                                    className={idx === 0 ? 'bg-[#43240F]' : idx === 1 ? 'bg-[#FA5C46]' : 'bg-[#DDF146]'}
                                />
                            ))}
                        </div>

                        <div className="space-y-2 text-xs">
                            {categoryBreakdown.map((cat) => (
                                <div key={cat.name} className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 text-[#43240F]/75">
                                        <span className={`w-1.5 h-1.5 rounded-full ${cat.dot}`} />
                                        {cat.name}
                                    </span>
                                    <div className="flex items-center gap-4 tabular-nums">
                                        <span className="font-semibold text-[#43240F]">{cat.count}</span>
                                        <span className="text-[#43240F]/45 w-8 text-right">{cat.pct}%</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="rounded-lg border border-[#43240F]/12 bg-[#FBF6EC] px-3 py-2 flex items-center gap-2 text-[11px] text-[#43240F]/60">
                            <Info className="w-3.5 h-3.5 shrink-0 text-[#43240F]/45" />
                            <span>Statistik dihitung otomatis dari laporan masuk.</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Row 4: Full-width Shadcn Data Table */}
            <Card>
                <CardHeader className="flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4">
                    <div>
                        <CardTitle>Daftar Pengaduan</CardTitle>
                        <CardDescription className="mt-1">
                            {filteredRows.length} pengaduan {statusFilter !== 'semua' ? `(${statusFilter})` : 'terbaru'}
                        </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="relative w-full sm:w-64">
                            <Search className="w-3.5 h-3.5 text-[#43240F]/45 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <Input
                                value={searchQuery}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setCurrentPage(1);
                                }}
                                placeholder="Cari pelapor, kode, judul..."
                                className="h-8 pl-8 text-xs"
                            />
                        </div>
                        <Button variant="outline" size="sm" className="h-8" onClick={cycleStatusFilter}>
                            <SlidersHorizontal className="w-3.5 h-3.5 text-[#43240F]/75" />
                            <span className="capitalize">
                                {statusFilter === 'semua' ? 'Filter' : statusFilter}
                            </span>
                        </Button>
                    </div>
                </CardHeader>

                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent">
                                <TableHead className="w-10">
                                    <Checkbox
                                        checked={allVisibleSelected}
                                        onChange={toggleSelectAll}
                                        aria-label="Pilih semua baris"
                                    />
                                </TableHead>
                                <TableHead>
                                    <span className="inline-flex items-center gap-1">
                                        Kode Aduan <ArrowUpDown className="w-3 h-3 text-[#43240F]/45" />
                                    </span>
                                </TableHead>
                                <TableHead>
                                    <span className="inline-flex items-center gap-1">
                                        Pelapor <ArrowUpDown className="w-3 h-3 text-[#43240F]/45" />
                                    </span>
                                </TableHead>
                                <TableHead>Kategori</TableHead>
                                <TableHead>Judul Laporan</TableHead>
                                <TableHead>Tanggal</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paginatedRows.length === 0 ? (
                                <TableRow className="hover:bg-transparent">
                                    <TableCell colSpan={7} className="py-12 text-center text-[#43240F]/45">
                                        <div className="flex flex-col items-center gap-2">
                                            <FileText className="w-6 h-6 text-[#43240F]/30" />
                                            <span>Tidak ada data pengaduan yang sesuai.</span>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                paginatedRows.map((row) => {
                                    const st = STATUS_META[row.status] ?? STATUS_META.menunggu;
                                    const kat = KATEGORI_META[row.kategori?.toLowerCase()] ?? KATEGORI_META.lainnya;
                                    return (
                                        <TableRow
                                            key={row.id}
                                            onClick={() => router.visit(`/pengaduan/${row.id}`)}
                                            className="cursor-pointer"
                                        >
                                            <TableCell onClick={(e) => e.stopPropagation()}>
                                                <Checkbox
                                                    checked={selectedIds.includes(row.id)}
                                                    onChange={() => toggleRow(row.id)}
                                                    aria-label={`Pilih ${row.kode_aduan}`}
                                                />
                                            </TableCell>
                                            <TableCell className="font-mono text-xs text-[#43240F]/60 whitespace-nowrap">
                                                {row.kode_aduan}
                                            </TableCell>
                                            <TableCell className="font-semibold text-[#43240F] whitespace-nowrap">
                                                {row.user?.name ?? 'Warga'}
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant={kat.variant}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${kat.dot}`} />
                                                    <span className="capitalize">{row.kategori ?? kat.label}</span>
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="max-w-[260px] truncate text-[#43240F]/85">
                                                {row.judul}
                                            </TableCell>
                                            <TableCell className="text-[#43240F]/60 whitespace-nowrap">
                                                {formatShortDate(row.tanggal_pengaduan || row.created_at)}
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant={st.variant}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                                                    <span>{st.label}</span>
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })
                            )}
                        </TableBody>
                    </Table>

                    <div className="flex items-center justify-between px-4 py-3 border-t border-[#43240F]/10 text-xs text-[#43240F]/60">
                        <span>
                            Halaman {safePage} dari {totalPages}
                        </span>
                        <div className="flex items-center gap-1">
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-7 w-7"
                                disabled={safePage <= 1}
                                onClick={() => setCurrentPage(1)}
                                aria-label="Halaman pertama"
                            >
                                <ChevronsLeft className="w-3.5 h-3.5" />
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-7 w-7"
                                disabled={safePage <= 1}
                                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                aria-label="Halaman sebelumnya"
                            >
                                <ChevronLeft className="w-3.5 h-3.5" />
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-7 w-7"
                                disabled={safePage >= totalPages}
                                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                aria-label="Halaman berikutnya"
                            >
                                <ChevronRight className="w-3.5 h-3.5" />
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-7 w-7"
                                disabled={safePage >= totalPages}
                                onClick={() => setCurrentPage(totalPages)}
                                aria-label="Halaman terakhir"
                            >
                                <ChevronsRight className="w-3.5 h-3.5" />
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
