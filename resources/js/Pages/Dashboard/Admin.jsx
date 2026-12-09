import AppLayout from '@/Layouts/AppLayout';
import { Head } from '@inertiajs/react';
import ShadcnDashboardView from '@/Components/dashboard/ShadcnDashboardView';

export default function AdminDashboard({
    stats = {},
    recentPengaduan = [],
    chartData = [],
    kategoriStats = [],
}) {
    return (
        <AppLayout title="Dashboard">
            <Head title="Dashboard Admin" />
            <ShadcnDashboardView
                pageTitle="Manajemen Pengaduan"
                role="admin"
                stats={stats}
                recentPengaduan={recentPengaduan}
                chartData={chartData}
                kategoriStats={kategoriStats}
            />
        </AppLayout>
    );
}
