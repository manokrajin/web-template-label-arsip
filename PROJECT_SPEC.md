# PROJECT_SPEC — Generator Label Punggung Ordner BULOG Kanwil Aceh

## Tujuan
Aplikasi web client-side berbasis Next.js App Router + Tailwind CSS untuk membuat, meninjau, mengekspor, dan mencetak label punggung ordner kustom Perum BULOG Kanwil Aceh (mengacu pada kantong label ordner Combo No. 401).

## Spesifikasi Ukuran & Cetak
- Ukuran fisik label: `44 mm x 172 mm`
- Referensi resolusi cetak: `520 x 2031 px` (300 DPI)
- Padding aman konten dari tepi potong: `5 mm`
- Mode lembar cetak:
  - `1 Label Punggung` (pratinjau tunggal skala asli)
  - `Grid A4 (4-up)` (maksimal 4 label per lembar A4 `210 x 297 mm`, skala cetak 100% / Actual Size, kertas brief card / karton manila 150–200 gsm)

## Tata Letak & Urutan Blok (`SpineLabelCard`)
Susunan dari atas ke bawah dalam satu tumpukan vertikal yang kohesif:
1. **Logo BULOG (client-side upload):** tampil di paling atas jika aktif; tidak ada aset logo bawaan di `public/` atau repo.
2. **Kategori / Unit Kerja:** tepat di bawah logo dengan aksen warna biru korporat (`#14487F`) dan garis aksen kuning/emas (`#F0A51E`), ukuran tegas agar terbaca dari rak arsip (maksimal 2 baris / `line-clamp-2`).
3. **Judul Utama & Subjudul:** dikelompokkan rapat di bawah kategori (`flex-col` top-aligned, hindari `justify-between` yang melebarkan jarak kategori ke judul).
4. **Footer Bulan, Tahun & Kode Arsip:** menempel di bagian bawah di atas garis oranye; sisa ruang kosong mengumpul di antara blok judul/subjudul dan footer.

## Kontrol Panel Kiri
- Toggle `Tampilkan Logo BULOG`
- Upload berkas logo (`PNG`, `JPG`, `SVG`) + tombol `Hapus`
- Input `Kategori / Unit Kerja`
- Preset tata letak: `Template Terisi` dan `Template Kosong`
- Input `Judul Utama`, `Subjudul`, `Bulan`, `Tahun`, dan `Kode Arsip` (opsional, default `ORD-01` pada template terisi)
- Toggle mode cetak: `1 Label Punggung` dan `Grid A4 (4-up)`
- Aksi: `Ekspor PDF` (`window.print()`), `PNG (300 DPI)`, dan `Spek Figma` (copy `520 x 2031 px`)

## Non-Goals (Dilarang Dilakukan Tanpa Persetujuan)
- Jangan menambah backend, database server, atau autentikasi.
- Jangan mengubah urutan blok label atau warna utama (`#14487F` & `#F0A51E`).
- Jangan menambah dependensi baru tanpa alasan teknis yang jelas.