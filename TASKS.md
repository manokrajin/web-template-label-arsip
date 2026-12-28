# TASKS

- [x] **Step 1 — State & Client-Side Logo Upload**
  - Buat tipe data label & 4-slot array untuk mode `4-up`.
  - Implementasi `localStorage` untuk teks dan memori/`IndexedDB` untuk upload/hapus/toggle logo.
  - Pastikan tidak ada aset logo di `public/`.
- [x] **Step 2 — `SpineLabelCard` & Panel Kontrol**
  - Bangun tata letak sesuai `PROJECT_SPEC.md` (logo -> kategori besar -> judul/subjudul rapat -> footer bulan/tahun/kode).
  - Hubungkan preset `Template Terisi` / `Template Kosong` dan sembunyikan placeholder saat cetak.
- [x] **Step 3 — `Grid A4 (4-up)` & `@media print`**
  - Tambah dukungan edit/duplikasi 4 label dalam satu lembar A4.
  - Konfigurasi CSS print `44mm x 172mm` tanpa terpotong ke halaman kedua.
- [ ] **Step 4 — Ekspor PNG (300 DPI) & Copy Spek Figma**
  - Sambungkan ekspor PNG dengan `img.decode()` guard.
  - Sambungkan tombol `Spek Figma` (`520 x 2031 px`, `4.4 x 17.2 cm`, padding aman `5 mm`) + notifikasi salin.