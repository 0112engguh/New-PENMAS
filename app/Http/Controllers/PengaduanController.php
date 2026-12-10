<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use App\Models\Pengaduan;
use App\Models\Notifikasi;
use App\Models\PengaduanStatusLog;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Storage;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Database\UniqueConstraintViolationException;

class PengaduanController extends Controller
{
    use AuthorizesRequests;

    public function index(Request $request)
    {
        $user = auth()->user();

        $query = Pengaduan::with(['user', 'petugas']);

        if ($user->isMasyarakat()) {
            $query->where('user_id', $user->id);
        } elseif ($user->isPetugas()) {
            $query->where(function ($q) use ($user) {
                $q->where('petugas_id', $user->id)
                  ->orWhere('status', 'menunggu');
            });
        }

        if ($request->status) {
            $query->where('status', $request->status);
        }
        if ($request->kategori) {
            $query->where('kategori', $request->kategori);
        }
        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('judul', 'like', "%{$request->search}%")
                  ->orWhere('kode_aduan', 'like', "%{$request->search}%");
            });
        }

        $pengaduans = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('Pengaduan/Index', [
            'pengaduans' => $pengaduans,
            'filters'    => $request->only('status', 'kategori', 'search'),
        ]);
    }

    public function create()
    {
        return Inertia::render('Pengaduan/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'judul'       => 'required|string|max:100',
            'kategori'    => 'required|in:infrastruktur,pelayanan,keamanan,lingkungan,lainnya',
            'isi_laporan' => 'required|string|min:20',
            'lokasi'      => 'nullable|string|max:255',
            'foto'        => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        $fotoPath = null;
        if ($request->hasFile('foto')) {
            $fotoPath = $request->file('foto')->store('pengaduan', 'public');
        }

        $pengaduan = null;
        for ($attempt = 0; $attempt < 3; $attempt++) {
            try {
                $pengaduan = Pengaduan::create([
                    'kode_aduan'       => Pengaduan::generateKode($attempt),
                    'user_id'          => auth()->id(),
                    'judul'            => $request->judul,
                    'kategori'         => $request->kategori,
                    'isi_laporan'      => $request->isi_laporan,
                    'lokasi'           => $request->lokasi,
                    'foto'             => $fotoPath,
                    'tanggal_pengaduan'=> now(),
                ]);
                break;
            } catch (UniqueConstraintViolationException $e) {
                if ($attempt === 2) {
                    throw $e;
                }
            }
        }

        $admins = User::where('role', 'admin')->get();
        foreach ($admins as $admin) {
            Notifikasi::create([
                'user_id' => $admin->id,
                'judul'   => 'Pengaduan Baru',
                'pesan'   => "Pengaduan baru dari {$pengaduan->user->name}: {$pengaduan->judul}",
                'link'    => route('pengaduan.show', $pengaduan->id),
            ]);
        }

        PengaduanStatusLog::create([
            'pengaduan_id'    => $pengaduan->id,
            'user_id'         => auth()->id(),
            'status'          => 'menunggu',
            'keterangan'      => 'Laporan diterima oleh',
            'instansi_tujuan' => 'SISTEM LAPOR WARGA',
        ]);

        return redirect()->route('pengaduan.show', $pengaduan->id)
            ->with('success', 'Pengaduan berhasil dikirim! Kode: ' . $pengaduan->kode_aduan);
    }

    public function show(Pengaduan $pengaduan)
    {
        $this->authorize('view', $pengaduan);

        $user = auth()->user();

        $pengaduan->load(['user', 'petugas', 'tanggapans.user', 'statusLogs.user']);

        return inertia('Pengaduan/Show', [
            'pengaduan'   => $pengaduan,
            'petugasList' => $user->role === 'admin'
                ? \App\Models\User::where('role', 'petugas')->get(['id','name'])
                : collect(),
        ]);
    }

    public function verifikasi(Request $request, Pengaduan $pengaduan)
    {
        $this->authorize('manage', $pengaduan);

        $request->validate([
            'is_verified'   => 'required|boolean',
            'is_valid'      => 'required|boolean',
            'catatan_admin' => 'nullable|string',
            'petugas_id'    => ['nullable', Rule::exists('users', 'id')->where('role', 'petugas')],
        ]);

        $status = 'menunggu';
        if ($request->is_verified && $request->is_valid) {
            $status = $request->petugas_id ? 'diproses' : 'menunggu';
        } elseif ($request->is_verified && !$request->is_valid) {
            $status = 'ditolak';
        }

        $pengaduan->update([
            'is_verified'   => $request->is_verified,
            'is_valid'      => $request->is_valid,
            'catatan_admin' => $request->catatan_admin,
            'petugas_id'    => $request->petugas_id,
            'status'        => $status,
        ]);

        PengaduanStatusLog::create([
            'pengaduan_id'     => $pengaduan->id,
            'user_id'          => auth()->id(),
            'status'           => $status,
            'keterangan'       => $status === 'ditolak'
                ? 'Laporan ditolak oleh'
                : ($request->petugas_id ? 'Laporan diteruskan ke petugas oleh' : 'Laporan diverifikasi oleh'),
            'instansi_tujuan'  => $request->petugas_id
                ? strtoupper(optional(User::find($request->petugas_id))->name ?? 'PETUGAS LAPANGAN')
                : 'ADMIN LAPOR WARGA',
            'komentar_petugas' => $request->catatan_admin ?: null,
        ]);

        Notifikasi::create([
            'user_id' => $pengaduan->user_id,
            'judul'   => 'Status Pengaduan Diperbarui',
            'pesan'   => "Pengaduan Anda ({$pengaduan->kode_aduan}) telah {$status}.",
            'link'    => route('pengaduan.show', $pengaduan->id),
        ]);

        return back()->with('success', 'Verifikasi berhasil disimpan.');
    }

    public function updateStatus(Request $request, Pengaduan $pengaduan)
    {
        $this->authorize('manage', $pengaduan);

        $request->validate([
            'status'           => 'required|in:koordinasi,diproses,selesai,ditolak',
            'instansi_tujuan'  => 'nullable|string|max:150',
            'komentar_petugas' => 'nullable|string|max:1000',
        ]);

        $dbStatus = $request->status === 'koordinasi' ? 'diproses' : $request->status;

        $data = ['status' => $dbStatus];
        if (auth()->user()->isPetugas() && $pengaduan->petugas_id === null) {
            $data['petugas_id'] = auth()->id();
        }
        $pengaduan->update($data);

        $defaultKeterangan = match ($request->status) {
            'koordinasi' => 'Laporan dikoordinasikan ke',
            'diproses'   => 'Laporan sedang diproses oleh',
            'selesai'    => 'Laporan telah diselesaikan oleh',
            'ditolak'    => 'Laporan ditolak oleh',
            default      => 'Status diperbarui oleh',
        };

        PengaduanStatusLog::create([
            'pengaduan_id'     => $pengaduan->id,
            'user_id'          => auth()->id(),
            'status'           => $request->status,
            'keterangan'       => $defaultKeterangan,
            'instansi_tujuan'  => strtoupper(trim($request->instansi_tujuan ?: auth()->user()->name)),
            'komentar_petugas' => $request->komentar_petugas ?: null,
        ]);

        Notifikasi::create([
            'user_id' => $pengaduan->user_id,
            'judul'   => 'Pengaduan Diperbarui',
            'pesan'   => "Status pengaduan Anda ({$pengaduan->kode_aduan}) sekarang: {$request->status}.",
            'link'    => route('pengaduan.show', $pengaduan->id),
        ]);

        return back()->with('success', 'Status laporan berhasil diperbarui.');
    }

    public function laporan(Request $request)
    {
        $query = Pengaduan::with('user');

        if ($request->bulan) $query->whereMonth('created_at', $request->bulan);
        if ($request->tahun) $query->whereYear('created_at', $request->tahun);
        if ($request->status) $query->where('status', $request->status);

        $data = [
            'pengaduans'   => $query->get(),
            'summary'      => [
                'total'    => $query->count(),
                'menunggu' => (clone $query)->where('status', 'menunggu')->count(),
                'selesai'  => (clone $query)->where('status', 'selesai')->count(),
                'ditolak'  => (clone $query)->where('status', 'ditolak')->count(),
                'diproses' => (clone $query)->where('status', 'diproses')->count(),
            ],
        ];

        return Inertia::render('Admin/Laporan', $data);
    }

    public function publik(Request $request)
    {
        $pengaduans = Pengaduan::with([
                'user:id,name,avatar',
                'petugas:id,name',
                'statusLogs.user:id,name',
                'tanggapans' => fn($q) => $q->with('user:id,name,avatar')->latest(),
            ])
            ->withCount('tanggapans')
            ->select('id', 'kode_aduan', 'judul', 'isi_laporan', 'kategori', 'status', 'foto', 'lokasi', 'tanggal_pengaduan', 'user_id', 'petugas_id', 'catatan_admin', 'created_at', 'updated_at')
            ->when($request->search, fn($q) => $q->where(function ($sub) use ($request) {
                $sub->where('judul', 'like', "%{$request->search}%")
                    ->orWhere('kode_aduan', 'like', "%{$request->search}%")
                    ->orWhere('lokasi', 'like', "%{$request->search}%");
            }))
            ->when($request->status,   fn($q) => $q->where('status', $request->status))
            ->when($request->kategori, fn($q) => $q->where('kategori', $request->kategori))
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return inertia('Pengaduan/Publik', [
            'pengaduans' => $pengaduans,
            'filters'    => $request->only(['search','status','kategori']),
        ]);
    }
}