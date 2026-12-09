import AppLayout from '@/Layouts/AppLayout';
import { Head } from '@inertiajs/react';
import ShadcnDashboardView from '@/Components/dashboard/ShadcnDashboardView';

export default function PetugasDashboard({
    stats = {},
    recentPengaduan = [],
    chartData = [],
    kategoriStats = [],
}) {
    return (
        <AppLayout title="Dashboard">
            <Head title="Dashboard Petugas" />
            <ShadcnDashboardView
                pageTitle="Manajemen Tugas Petugas"
                role="petugas"
                stats={stats}
                recentPengaduan={recentPengaduan}
                chartData={chartData}
                kategoriStats={kategoriStats}
            />
        </AppLayout>
    );
}
