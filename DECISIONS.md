# DECISIONS

- **Keamanan Aset Logo:** Logo tidak di-commit ke repo maupun `public/`. File hasil unggahan pengguna diproses di sisi klien dan disimpan di memori / `IndexedDB` (bukan `localStorage` agar aman dari batas kuota).
- **Persistensi Teks:** Field form (`kategori`, `judul`, `subjudul`, `bulan`, `tahun`, `kodeArsip`, `preset`, `modeCetak`) boleh disimpan ke `localStorage`.
- **Placeholder Kosong:** Kotak putus-putus `Slot Logo` hanya muncul saat belum ada logo terunggah dan wajib disembunyikan pada `@media print` serta hasil ekspor PNG.
- **Presisi Cetak PDF:** Gunakan `@page { size: A4; margin: 0; }` dan dimensi kartu `62mm x 152mm` di CSS print, lalu sembunyikan panel kontrol & chrome aplikasi.
- **Ekspor PNG:** Gunakan `html-to-image` dengan `pixelRatio` tinggi dan tunggu `img.decode()` selesai sebelum menangkap kanvas.