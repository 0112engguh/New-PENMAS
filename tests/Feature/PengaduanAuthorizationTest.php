<?php

namespace Tests\Feature;

use App\Models\Pengaduan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PengaduanAuthorizationTest extends TestCase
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

    private function makePengaduan(User $owner): Pengaduan
    {
        return Pengaduan::create([
            'kode_aduan' => 'ADU'.date('Y').str_pad((string) ($this->sequence + 1), 4, '0', STR_PAD_LEFT),
            'user_id' => $owner->id,
            'judul' => 'Jalan rusak',
            'kategori' => 'infrastruktur',
            'isi_laporan' => str_repeat('a', 25),
            'status' => 'menunggu',
            'tanggal_pengaduan' => now(),
        ]);
    }

    public function test_public_listing_does_not_expose_private_user_fields(): void
    {
        $owner = $this->makeUser();
        $this->makePengaduan($owner);

        $response = $this->get('/pengaduan/publik');

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Pengaduan/Publik')
            ->has('pengaduans.data', 1)
            ->missing('pengaduans.data.0.user.nik')
            ->missing('pengaduans.data.0.user.email')
            ->missing('pengaduans.data.0.user.phone')
            ->missing('pengaduans.data.0.user.address')
            ->missing('pengaduans.data.0.catatan_admin')
        );
    }

    public function test_home_page_does_not_expose_private_user_fields(): void
    {
        $owner = $this->makeUser();
        $this->makePengaduan($owner);

        $response = $this->get('/');

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Welcome')
            ->missing('recent.0.user.nik')
            ->missing('recent.0.user.email')
            ->missing('recent.0.user.phone')
            ->missing('recent.0.user.address')
        );
    }

    public function test_owner_can_view_their_pengaduan(): void
    {
        $owner = $this->makeUser();
        $pengaduan = $this->makePengaduan($owner);

        $this->actingAs($owner)
            ->get(route('pengaduan.show', $pengaduan))
            ->assertOk();
    }

    public function test_other_masyarakat_cannot_view_someone_elses_pengaduan(): void
    {
        $owner = $this->makeUser();
        $other = $this->makeUser();
        $pengaduan = $this->makePengaduan($owner);

        $this->actingAs($other)
            ->get(route('pengaduan.show', $pengaduan))
            ->assertForbidden();
    }
}
