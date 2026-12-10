<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PengaduanStatusLog extends Model
{
    protected $fillable = [
        'pengaduan_id',
        'user_id',
        'status',
        'keterangan',
        'instansi_tujuan',
        'komentar_petugas',
    ];

    public function pengaduan()
    {
        return $this->belongsTo(Pengaduan::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
