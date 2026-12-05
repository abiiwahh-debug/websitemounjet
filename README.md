# Mounjet Sembalun

Starter website Next.js untuk platform informasi dan permintaan booking layanan wisata Sembalun.

## Fitur yang sudah dibuat
- Landing page responsif.
- Katalog empat kategori layanan: penginapan, trip wisata, petik stroberi, foto/video.
- Form permintaan booking.
- Demo dashboard admin di `/admin`.
- Status booking dapat diperbarui pada browser yang sama.

## Menjalankan project
Pastikan Node.js versi LTS sudah terpasang.

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Catatan penting sebelum produksi
Versi ini adalah prototipe frontend yang sudah dapat dijalankan. Form booking menyimpan data di localStorage browser, bukan database online. Dashboard `/admin` belum memiliki autentikasi dan tidak aman untuk penggunaan publik. Sebelum menerima pelanggan sungguhan:
1. Hubungkan Supabase dan buat tabel berdasarkan rancangan database.
2. Tambahkan autentikasi admin dan Row Level Security (RLS).
3. Pindahkan proses penyimpanan booking dari localStorage ke server/database.
4. Atur nomor WhatsApp resmi, harga, foto, alamat, dan detail layanan.
5. Integrasikan payment gateway hanya setelah akun merchant dan kredensial resmi tersedia.
6. Tambahkan validasi ketersediaan penginapan agar tidak terjadi pemesanan ganda.

## Deploy ke Vercel
Push project ke repository GitHub, lalu impor repository dari dashboard Vercel. Framework akan terdeteksi sebagai Next.js. Untuk prototipe ini tidak perlu environment variable.
