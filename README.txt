E-RAPORT MDT PRO 1.1 - PROYEK SIAP BUILD EXE (WINDOWS 64-BIT)
=============================================================
FITUR BARU
- Penilaian olahraga dan kesehatan telah dihapus dari aspek bakat.
- Setiap mata pelajaran memiliki kolom Bakat Mapel: Belum dinilai, Berpotensi, Berbakat.
- Tanda berbakat per mata pelajaran muncul dalam raport.
- Logo lembaga bisa diunggah sebagai JPG/PNG (maksimal 500 KB); tampil di header dan raport.
- Nama lembaga, jenjang, alamat, semester, pengajar, KKM dan lainnya bisa diubah.
- PDF: pada aplikasi EXE tombol Simpan PDF langsung membuka kotak dialog simpan.
- Pada browser, tombol yang sama membuka dialog cetak; pilih Simpan sebagai PDF.

CARA MENJALANKAN DI BROWSER
Buka index.html di Chrome/Edge. Lakukan pendaftaran akun lokal pada penggunaan pertama.

CARA BUILD WINDOWS DI GITHUB (TANPA INSTALL NODE DI KOMPUTER)
1. Login https://github.com dan buat repositori baru, disarankan PRIVATE untuk pekerjaan sekolah.
2. Ekstrak ZIP yang diberikan. Buka folder mdt_e_raport.
3. Unggah ISI folder mdt_e_raport ke AKAR repository, jangan unggah folder induknya saja.
   Pastikan package.json, app.js, index.html, dan .github/workflows/build-windows.yml ada.
   Folder .github tersembunyi di sebagian file manager. Pastikan seluruh folder terunggah.
4. Buka tab Actions, pilih "Build E-Raport MDT Windows EXE", pilih Run workflow.
   Atau: push ke branch main akan memicu build otomatis.
5. Setelah selesai, buka run berhasil > bagian Artifacts > unduh E-Raport-MDT-Windows-x64.
6. Ekstrak ZIP hasilnya, lalu jika perlu ekstrak ZIP di dalamnya. Jalankan
   ERaportMDT.exe di folder ERaportMDT-win32-x64.
7. JANGAN hanya pindahkan file exe; sertakan semua file pendampingnya dalam folder build.

CARA BUILD DI WINDOWS SENDIRI
- Install Node.js LTS (https://nodejs.org/).
- Ekstrak ZIP lengkap lalu jalankan BUILD_WINDOWS.bat, atau `npm install` dan `npm run build:win`.
- Hasil di dist/ERaportMDT-win32-x64/ERaportMDT.exe.

PERINGATAN KEAMANAN DAN DATA
- Jangan unggah JSON cadangan berisi data nyata santri ke GitHub atau repo publik.
- Contoh santri dan lembaga dalam kode bukan data resmi. Ubah sebelum dipakai.
- Data tersimpan lokal di profil browser atau Electron, dan tidak otomatis disinkronkan.
- Silakan backup JSON rutin terutama sebelum pindah komputer, reinstall, atau update.
- Akun wali kelas adalah login lokal sederhana, bukan proteksi kelas enterprise/cloud.
- Sandinya tidak dapat direset otomatis. Jangan bagikan password.
- Grafik dan peringkat menggunakan hanya nilai yang sudah diisi; peringkat hanya yang lengkap.
- Bakat dipilih dari observasi guru, bukan otomatis disimpulkan dari skor mapel.
- Jika jumlah mapel atau catatan banyak, raport dapat menjadi lebih dari satu halaman PDF.
- GitHub Actions memerlukan koneksi internet pada server build dan ketentuan kuota GitHub.
- Output belum ditandatangani digital, sehingga Windows mungkin menampilkan peringatan keamanan.
