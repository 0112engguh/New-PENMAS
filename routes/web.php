<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\PengaduanController;
use App\Http\Controllers\TanggapanController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\NotifikasiController;
use App\Http\Controllers\ProfileController;

Route::get('/', function () {
    $total   = \App\Models\Pengaduan::count();
    $selesai = \App\Models\Pengaduan::where('status', 'selesai')->count();

    $stats = [
        'total'          => $total,
        'selesai'        => $selesai,
        'total_pengguna' => \App\Models\User::where('role', 'masyarakat')->count(),
        'respons'        => '<24 Jam',
    ];

    $recent = \App\Models\Pengaduan::with(['user:id,name,avatar'])
        ->latest()
        ->take(6)
        ->get(['id', 'kode_aduan', 'judul', 'kategori', 'isi_laporan', 'lokasi', 'foto', 'status', 'user_id', 'created_at']);

    return inertia('Welcome', compact('stats', 'recent'));
});

Route::get('pengaduan/publik', [PengaduanController::class, 'publik'])
    ->name('pengaduan.publik');

Route::middleware('auth')->group(function () {

    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::get  ('/profile',          [ProfileController::class, 'edit']          )->name('profile.edit');
    Route::patch('/profile',          [ProfileController::class, 'update']        )->name('profile.update');
    Route::patch('/profile/password', [ProfileController::class, 'updatePassword'])->name('profile.password');
    Route::post ('/profile/avatar',   [ProfileController::class, 'updateAvatar']  )->name('profile.avatar');
    Route::delete('/profile',         [ProfileController::class, 'destroy']       )->name('profile.destroy');

    Route::resource('pengaduan', PengaduanController::class)->except(['edit', 'update', 'destroy']);

    Route::post('pengaduan/{pengaduan}/tanggapan', [TanggapanController::class, 'store'])
        ->name('tanggapan.store');

    Route::get('/notifikasi', [NotifikasiController::class, 'index'])->name('notifikasi.index');
    Route::post('/notifikasi/{notifikasi}/read', [NotifikasiController::class, 'markRead'])->name('notifikasi.read');
    Route::post('/notifikasi/read-all', [NotifikasiController::class, 'readAll'])->name('notifikasi.readAll');
    Route::delete('tanggapan/{tanggapan}', [TanggapanController::class, 'destroy'])->name('tanggapan.destroy');

    Route::middleware('role:admin,petugas')->group(function () {
        Route::post('pengaduan/{pengaduan}/verifikasi', [PengaduanController::class, 'verifikasi'])
            ->name('pengaduan.verifikasi');
        Route::post('pengaduan/{pengaduan}/status', [PengaduanController::class, 'updateStatus'])
            ->name('pengaduan.status');
    });

    Route::middleware('role:admin')->prefix('admin')->name('admin.')->group(function () {
        Route::resource('users', UserController::class)->except(['create', 'show', 'edit']);
        Route::get('laporan', [PengaduanController::class, 'laporan'])->name('laporan');
    });
});

require __DIR__.'/auth.php';