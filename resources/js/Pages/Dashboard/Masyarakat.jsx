import AppLayout from '@/Layouts/AppLayout';
import { Head } from '@inertiajs/react';
import ShadcnDashboardView from '@/Components/dashboard/ShadcnDashboardView';

export default function MasyarakatDashboard({
    stats = {},
    recentPengaduan = [],
    chartData = [],
    kategoriStats = [],
}) {
    return (
        <AppLayout title="Dashboard">
            <Head title="Dashboard Warga" />
            <ShadcnDashboardView
                pageTitle="Ringkasan Pengaduan Saya"
                role="masyarakat"
                stats={stats}
                recentPengaduan={recentPengaduan}
                chartData={chartData}
                kategoriStats={kategoriStats}
            />
        </AppLayout>
    );
}
