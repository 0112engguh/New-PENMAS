# Pengaduan Masyarakat

Aplikasi pengaduan masyarakat berbasis web: warga mengirim laporan, admin memverifikasi dan menugaskan petugas, petugas menanggapi dan mengubah status, semua pihak menerima notifikasi in-app.

Dibangun di atas Laravel 12 + Inertia 2 + React 18. Tidak ada REST API terpisah; halaman React menerima data langsung dari controller Laravel.

## Stack

| Layer | Teknologi |
|---|---|
| Backend | PHP 8.2, Laravel 12, Eloquent, session auth (Breeze) |
| Frontend | React 18, Inertia 2, Vite 7, Tailwind CSS 3, Headless UI, Recharts, lucide-react |
| Database | MySQL 8 (SQLite didukung untuk test) |
| Deploy | Apache + PHP image (`Dockerfile`), `render.yaml` |

## Fitur

- Registrasi/login/reset password; role `admin`, `petugas`, `masyarakat`.
- Masyarakat: buat pengaduan (kategori, lokasi, foto), lihat status, kirim tanggapan + lampiran (JPG/PNG/PDF).
- Admin: verifikasi & tugaskan petugas, ubah status, kelola pengguna, laporan + grafik, daftar publik.
- Petugas: melihat pengaduan yang ditugaskan atau belum ditangani, menanggapi, mengubah status.
- Notifikasi in-app untuk pengaduan baru, tanggapan baru, dan perubahan status.
- Profil: ubah data, avatar, password, hapus akun (dengan konfirmasi password).
- Halaman publik: statistik ringkas + daftar pengaduan (tanpa data pribadi pelapor).

## Alur status

`menunggu` → (verifikasi admin + petugas) `diproses` → `selesai`
`menunggu`/`diproses` → `ditolak`

Petugas dapat mengambil pengaduan `menunggu` yang belum ditugaskan; pengaduan otomatis tercatat atas nama petugas tersebut.

## Setup lokal (XAMPP)

Prasyarat: PHP 8.2+, Composer, Node.js 20.19+ (Vite 7), MySQL/MariaDB.

```bash
composer install
cp .env.example .env
php artisan key:generate
# buat database `pengaduan_masyarakat`, sesuaikan DB_* di .env
php artisan migrate --seed
php artisan storage:link
npm install
npm run build        # atau `npm run dev` saat development
php artisan serve
```

Seeder membuat akun contoh (`admin@pengaduan.id`, `petugas1@pengaduan.id`, `budi@gmail.com`) dengan password `password`. **Jangan jalankan seeder di produksi.**

## Perintah

```bash
php artisan test          # PHPUnit (SQLite in-memory)
npm run build             # build frontend
php artisan migrate       # migrasi database
php artisan storage:link  # link storage/app/public -> public/storage
composer dev              # server + queue + log + vite (lihat composer.json)
```

## Struktur

```
app/Http/Controllers      controller per domain (Pengaduan, Tanggapan, Dashboard, Admin, Auth)
app/Http/Middleware       HandleInertiaRequests, RoleMiddleware (`role:admin,petugas`)
app/Models                User, Pengaduan, Tanggapan, Notifikasi
app/Policies              PengaduanPolicy (view, manage)
resources/js/Pages        halaman Inertia (React)
resources/js/Components   komponen UI + komponen pengaduan
resources/js/Layouts      AppLayout (layout utama), GuestLayout (auth)
routes/web.php            route web + middleware role
database/migrations       skema + index + stored procedure (MySQL-only)
```

## Docker / Render

`Dockerfile` memasang PHP 8.2 + Apache + Node 20, lalu `docker/start.sh` menjalankan `storage:link`, cache, dan `migrate --force`. Render membaca `render.yaml` (`dockerfilePath: ./Dockerfile`).

Variabel yang wajib diisi di Render: `APP_KEY`, `APP_URL`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`. Tidak ada user default yang dibuat otomatis; buat admin secara eksplisit.

## Testing

Test berjalan di SQLite in-memory (`phpunit.xml`). Migrasi stored procedure otomatis dilewati pada driver non-MySQL.

```bash
php artisan test
```

## Known issues / batasan

- Upload foto/lampiran memakai disk `public` lokal. Pada platform dengan filesystem ephemeral (Render), file hilang saat redeploy — gunakan S3/persistent disk untuk produksi.
- Detail pengaduan (`/pengaduan/{id}`) hanya untuk user login; daftar publik menampilkan kartu tanpa detail.
- Verifikasi email belum di-enforce pada route.
- Kolom `users.address` dan `pengaduans.rating` belum dipakai UI.
- `trustProxies('*')` diperlukan untuk Render; batasi bila di-deploy di balik proxy tetap.
- Stored procedure `sp_*` tersedia di MySQL tetapi belum dipanggil dari aplikasi.
- Dependency `laravel/sanctum` dan `laravel/sail` belum dipakai.
