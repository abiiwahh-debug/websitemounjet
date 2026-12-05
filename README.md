# Mounjet Sembalun — Full Website

Website Next.js untuk platform wisata Mounjet Sembalun dengan tampilan premium, bahasa Indonesia/English, form booking terhubung ke Supabase, dan dashboard admin terpusat.

## Fitur

- Homepage responsif dengan bahasa Indonesia dan English.
- Empat kategori layanan: penginapan & vila, trip & wisata, petik stroberi, serta foto & video.
- Form permintaan booking menyimpan data langsung ke Supabase PostgreSQL.
- Kode booking otomatis ditampilkan setelah permintaan berhasil disimpan.
- Dashboard `/admin` dengan login Supabase Auth.
- Dashboard menampilkan ringkasan booking, pencarian, filter status, dan detail pelanggan.
- Admin dapat memperbarui status booking, status pembayaran, serta metode pembayaran.
- Pembayaran manual melalui transfer bank atau tunai; tidak ada payment gateway.
- Row Level Security (RLS): pengunjung hanya dapat mengirim booking, sedangkan data booking hanya dapat dibaca dan dikelola admin.

## 1. Persyaratan

- Node.js versi LTS.
- Akun dan project Supabase.
- Terminal VS Code / PowerShell.

## 2. Jalankan project di komputer

Buka folder `websitemounjet-main` di VS Code. Pastikan terminal berada di folder yang memiliki `package.json`.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

**PowerShell Windows:** jika muncul error Execution Policy pada `npm.ps1`, gunakan:

```powershell
npm.cmd install
npm.cmd run dev
```

Jika dependency sudah pernah dipasang, cukup jalankan `npm.cmd run dev`.

## 3. Environment Supabase

File `.env.local` sudah disiapkan dengan URL project dan publishable key yang Anda berikan. Variable yang digunakan website:

```env
NEXT_PUBLIC_SUPABASE_URL=https://wueuexboflcdsvcsygkz.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_isi_dengan_key_Anda
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_INSTAGRAM_URL=
```

Publishable key memang boleh digunakan di browser. **Jangan pernah menaruh `sb_secret_...`, service role key, atau secret key lain pada variable `NEXT_PUBLIC_` ataupun kode frontend.** Website ini tidak membutuhkan secret key karena akses database dibatasi dengan RLS.

Setelah mengubah `.env.local`, matikan lalu jalankan kembali server Next.js.

Isi nomor WhatsApp tanpa tanda `+` atau spasi, contoh format: `6281234567890`. Isi tautan Instagram lengkap bila sudah tersedia.

## 4. Siapkan database Supabase

1. Buka Supabase project yang URL-nya tercantum di `.env.local`.
2. Masuk ke **SQL Editor**.
3. Pilih **New query**.
4. Buka file `supabase/schema.sql` dari project ini, salin seluruh isinya ke SQL Editor.
5. Klik **Run** dan pastikan query selesai tanpa error.

Script tersebut membuat tabel `profiles` dan `bookings`, index, trigger waktu pembaruan, serta aturan Row Level Security.

## 5. Buat akun administrator

1. Di Supabase, buka **Authentication → Users**.
2. Tambahkan user baru dengan email dan password admin yang kuat. Pastikan user sudah dikonfirmasi/confirmed.
3. Salin email akun admin tersebut.
4. Buka **SQL Editor → New query**, jalankan perintah berikut. Ganti email contoh dengan email admin Anda:

```sql
insert into public.profiles (id, full_name, role)
select id, 'Administrator Mounjet', 'admin'
from auth.users
where email = 'admin@emailanda.com'
on conflict (id) do update
set full_name = excluded.full_name,
    role = 'admin';
```

5. Buka `http://localhost:3000/admin` dan login dengan akun tadi.

Jangan membuat halaman pendaftaran admin publik. Tambahkan admin baru hanya dari Supabase Dashboard / SQL Editor.

## 6. Cara kerja booking dan pembayaran

- Pengunjung memilih layanan, tanggal, jumlah orang, lalu mengirim formulir.
- Booking masuk ke tabel `bookings` dengan status awal **Menunggu konfirmasi** dan pembayaran **Belum dibayar**.
- Sistem menampilkan kode booking kepada pengunjung.
- Admin memeriksa ketersediaan dan menghubungi pelanggan melalui nomor WhatsApp yang dicantumkan.
- Admin mengonfirmasi atau menolak booking melalui dashboard.
- Pembayaran dilakukan di luar website melalui transfer manual atau tunai sesuai kesepakatan.
- Setelah memeriksa pembayaran, admin memperbarui status pembayaran menjadi **Lunas**.

Website tidak menganggap permintaan sebagai reservasi final sebelum dikonfirmasi admin. Ketersediaan kamar, jadwal trip, kebun stroberi, serta fotografer tetap harus diperiksa oleh admin sebelum konfirmasi.

## 7. Deploy ke Vercel

1. Push source code ke repository GitHub Anda.
2. Import repository itu di Vercel sebagai project Next.js.
3. Di **Vercel → Settings → Environment Variables**, tambahkan:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` (nomor WhatsApp resmi, opsional)
   - `NEXT_PUBLIC_INSTAGRAM_URL` (tautan Instagram resmi, opsional)
4. Deploy / redeploy project.
5. Pastikan URL domain produksi juga dimasukkan pada Supabase **Authentication → URL Configuration** sebagai Site URL dan redirect URL yang sesuai.

File `.env.local` tidak akan diikutkan ke Git karena masuk `.gitignore`. Masukkan environment variables secara manual pada Vercel.

## 8. Pemeriksaan sebelum menerima booking sungguhan

- Ganti nomor WhatsApp dan Instagram dengan akun resmi.
- Periksa seluruh foto, deskripsi, harga, nama layanan, dan informasi bisnis.
- Uji kirim booking dari browser pengunjung dan pastikan data masuk ke dashboard admin.
- Uji bahwa pengunjung tidak dapat membaca tabel `bookings` melalui browser.
- Buat dan uji akun admin.
- Pastikan prosedur pengecekan ketersediaan dan pembayaran manual sudah berjalan.
- Atur kebijakan privasi dan informasi kontak pengelola sebelum website dipublikasikan.

## Catatan keamanan penting

Kunci Supabase dengan awalan `sb_secret_` adalah secret key dan tidak boleh dipasang sebagai `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Apabila secret key pernah dibagikan atau ditempatkan di frontend, segera rotate/revoke dari pengaturan API Keys Supabase. Project ini hanya memakai publishable key di browser dan mengandalkan Row Level Security untuk membatasi akses data.

## Logo Mounjet

Letakkan file logo PNG asli di `public/logo.png` (dimensi sumber: 676 × 690 px). Komponen `components/BrandLogo.jsx` menggunakan file ini pada navbar, footer, dan header admin. Metadata browser juga menggunakan `/logo.png` sebagai favicon. Tampilan mempertahankan rasio asli gambar dengan `object-fit: contain`.
