<?php
namespace App\Http\Controllers;

use App\Models\Pengaduan;
use App\Models\Tanggapan;
use App\Models\Notifikasi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;

class TanggapanController extends Controller
{
    use AuthorizesRequests;

    public function store(Request $request, Pengaduan $pengaduan)
    {
        $this->authorize('view', $pengaduan);

        $request->validate([
            'tanggapan' => 'required_without:lampiran|nullable|string|min:3',
            'lampiran'  => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:5120',
        ]);

        $user = auth()->user();
        $lampiranPath = null;

        if ($request->hasFile('lampiran')) {
            $lampiranPath = $request->file('lampiran')
                ->store('tanggapan', 'public');
        }

        Tanggapan::create([
            'pengaduan_id' => $pengaduan->id,
            'user_id'      => $user->id,
            'tanggapan'    => $request->tanggapan ?? '',
            'tipe'         => $user->role,
            'lampiran'     => $lampiranPath,
        ]);

        if ($user->id !== $pengaduan->user_id) {
            Notifikasi::create([
                'user_id' => $pengaduan->user_id,
                'judul'   => 'Tanggapan Baru',
                'pesan'   => "Ada tanggapan baru pada pengaduan: {$pengaduan->judul}",
                'link'    => route('pengaduan.show', $pengaduan->id),
            ]);
        }

        return back()->with('success', 'Tanggapan berhasil dikirim.');
    }

    public function destroy(Tanggapan $tanggapan)
    {
        if ($tanggapan->user_id !== auth()->id() && !auth()->user()->isAdmin()) {
            abort(403, 'Akses ditolak.');
        }

        if ($tanggapan->lampiran) {
            Storage::disk('public')->delete($tanggapan->lampiran);
        }
        $tanggapan->delete();
        return back()->with('success', 'Tanggapan dihapus.');
    }
}