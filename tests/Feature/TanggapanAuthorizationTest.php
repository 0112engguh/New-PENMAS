<?php

namespace Tests\Feature;

use App\Models\Pengaduan;
use App\Models\Tanggapan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TanggapanAuthorizationTest extends TestCase
{
    use RefreshDatabase;

    private int $sequence = 0;

    private function makeUser(string $role = 'masyarakat'): User
    {
        $this->sequence++;

        return User::create([
            'name' => "User {$this->sequence}",
            'nik' => str_pad((string) $this->sequence, 16, '0', STR_PAD_LEFT),
            'username' => "user{$this->sequence}",
            'email' => "user{$this->sequence}@example.com",
            'password' => 'password',
            'role' => $role,
            'status' => 'aktif',
        ]);
    }

    private function makePengaduan(User $owner, array $overrides = []): Pengaduan
    {
        return Pengaduan::create(array_merge([
            'kode_aduan' => 'ADU'.date('Y').str_pad((string) ($this->sequence + 1), 4, '0', STR_PAD_LEFT),
            'user_id' => $owner->id,
            'judul' => 'Jalan rusak',
            'kategori' => 'infrastruktur',
            'isi_laporan' => str_repeat('a', 25),
            'status' => 'menunggu',
            'tanggal_pengaduan' => now(),
        ], $overrides));
    }

    private function makeTanggapan(Pengaduan $pengaduan, User $author): Tanggapan
    {
        return Tanggapan::create([
            'pengaduan_id' => $pengaduan->id,
            'user_id' => $author->id,
            'tanggapan' => 'Tanggapan uji',
            'tipe' => $author->role,
        ]);
    }

    public function test_other_masyarakat_cannot_reply_to_someone_elses_pengaduan(): void
    {
        $owner = $this->makeUser();
        $other = $this->makeUser();
        $pengaduan = $this->makePengaduan($owner);

        $this->actingAs($other)
            ->post(route('tanggapan.store', $pengaduan), ['tanggapan' => 'Halo'])
            ->assertForbidden();
    }

    public function test_owner_can_reply_without_text_when_attachment_is_present(): void
    {
        $owner = $this->makeUser();
        $pengaduan = $this->makePengaduan($owner);

        $this->actingAs($owner)
            ->post(route('tanggapan.store', $pengaduan), [
                'tanggapan' => '',
                'lampiran' => \Illuminate\Http\UploadedFile::fake()->image('bukti.jpg'),
            ])
            ->assertSessionHasNoErrors();

        $this->assertDatabaseHas('tanggapans', [
            'pengaduan_id' => $pengaduan->id,
            'user_id' => $owner->id,
            'tanggapan' => '',
        ]);
    }

    public function test_other_user_cannot_delete_someone_elses_tanggapan(): void
    {
        $owner = $this->makeUser();
        $other = $this->makeUser();
        $pengaduan = $this->makePengaduan($owner);
        $tanggapan = $this->makeTanggapan($pengaduan, $owner);

        $this->actingAs($other)
            ->delete(route('tanggapan.destroy', $tanggapan))
            ->assertForbidden();

        $this->assertDatabaseHas('tanggapans', ['id' => $tanggapan->id]);
    }

    public function test_author_can_delete_their_own_tanggapan(): void
    {
        $owner = $this->makeUser();
        $pengaduan = $this->makePengaduan($owner);
        $tanggapan = $this->makeTanggapan($pengaduan, $owner);

        $this->actingAs($owner)
            ->delete(route('tanggapan.destroy', $tanggapan))
            ->assertSessionHasNoErrors();

        $this->assertDatabaseMissing('tanggapans', ['id' => $tanggapan->id]);
    }

    public function test_assigned_petugas_can_update_status_but_other_petugas_cannot(): void
    {
        $owner = $this->makeUser();
        $assigned = $this->makeUser('petugas');
        $otherPetugas = $this->makeUser('petugas');
        $pengaduan = $this->makePengaduan($owner, [
            'petugas_id' => $assigned->id,
            'status' => 'diproses',
        ]);

        $this->actingAs($otherPetugas)
            ->post(route('pengaduan.status', $pengaduan), ['status' => 'selesai'])
            ->assertForbidden();

        $this->actingAs($assigned)
            ->post(route('pengaduan.status', $pengaduan), ['status' => 'selesai'])
            ->assertSessionHasNoErrors();

        $this->assertSame('selesai', $pengaduan->fresh()->status);
    }

    public function test_petugas_can_claim_an_unassigned_pengaduan(): void
    {
        $owner = $this->makeUser();
        $petugas = $this->makeUser('petugas');
        $pengaduan = $this->makePengaduan($owner);

        $this->actingAs($petugas)
            ->post(route('pengaduan.status', $pengaduan), ['status' => 'diproses'])
            ->assertSessionHasNoErrors();

        $pengaduan->refresh();
        $this->assertSame($petugas->id, $pengaduan->petugas_id);
        $this->assertSame('diproses', $pengaduan->status);
    }
}
