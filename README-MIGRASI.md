# MySiBK — Paket Migrasi Vercel (Compatibility Bridge)

## Status dan batasan
Paket ini memindahkan pintu masuk aplikasi dan endpoint RPC ke Vercel, tetapi **belum menghapus ketergantungan Google Apps Script**. Backend Apps Script tetap menjalankan logika bisnis dan berkomunikasi dengan Google Spreadsheet/Drive. Ini dipilih agar 2.254 fungsi server yang ada tidak perlu ditulis ulang sekaligus dan risiko kehilangan fitur lebih kecil.

## Struktur
- `api/app.js`: Vercel menyajikan HTML yang dirender oleh Google Apps Script.
- `api/rpc.js`: proxy RPC browser → Vercel → Apps Script.
- `apps-script/Code.gs`: backend asli ditambah `doPost` bridge.
- `apps-script/index.html`: frontend asli dengan shim `google.script.run` kompatibel.
- `vercel.json`: route halaman utama.

## Langkah pemasangan

### A. Siapkan Apps Script
1. Buat salinan project Apps Script yang sekarang (jangan langsung menimpa produksi).
2. Ganti/unggah `Code.gs` dan `index.html` dari folder `apps-script`.
3. Di `setMySiBKBridgeSecret_ONCE()` ganti placeholder dengan secret acak panjang (minimal 40 karakter). Gunakan nilai yang sama persis di Vercel.
4. Jalankan fungsi `setMySiBKBridgeSecret_ONCE` satu kali dari editor dan berikan izin yang diminta.
5. Deploy sebagai **Web app**: Execute as **Me**, akses **Anyone**. Keamanan RPC dikunci dengan secret server-to-server; jangan menaruh secret di HTML/frontend.
6. Salin URL deployment `/exec`.

### B. Deploy Vercel
1. Import folder project ini ke GitHub lalu hubungkan repository ke Vercel.
2. Tambahkan Environment Variables:
   - `GAS_WEB_APP_URL` = URL Web App Apps Script `/exec`
   - `MYSIBK_VERCEL_BRIDGE_SECRET` = secret yang sama dengan Apps Script
3. Deploy ulang setelah environment variables disimpan.

## Uji wajib sebelum produksi
- Login/logout dan pemulihan sesi.
- Bootstrap identitas dan konfigurasi sekolah.
- Baca/tambah/edit/hapus data siswa.
- Simpan layanan harian dan jurnal.
- Generate/unduh seluruh PDF.
- Upload/akses file Drive.
- Absensi, asesmen, laporan, program BK, dan hak akses.
- Uji trigger terpasang (onEdit/onChange/time-driven): trigger tetap berjalan di Apps Script, bukan Vercel.

## Catatan keamanan dan operasional
- Jangan commit secret ke GitHub.
- Jangan hapus project Apps Script lama sampai seluruh uji penerimaan lulus.
- Siapkan salinan Spreadsheet dan Drive sebelum uji mutasi.
- Vercel tidak menggantikan runtime Apps Script dalam paket ini. Migrasi native penuh ke Node.js/Google Sheets API memerlukan penggantian service Apps Script dan pengujian modul per modul.
