# PRODUCT REQUIREMENTS DOCUMENT (PRD)

**Fitur:** Voucher Finder  
**Versi:** 1.0  
**Status:** Draft  
**Jenis Produk:** Fitur web pendukung pencarian produk berdasarkan voucher promo

## 🌐 Live Demo

Aplikasi Voucher Finder dapat diakses melalui link berikut:

**[Buka Voucher Finder](https://voucher-finder.vercel.app/)**

Deployment menggunakan Vercel.

---

## 1. Product Overview

### 1.1 Latar Belakang

Tokopedia merupakan salah satu platform marketplace yang menyediakan berbagai produk serta fitur voucher dan promo untuk membantu pengguna mendapatkan harga belanja yang lebih hemat. Pengguna dapat memanfaatkan voucher promo ketika membeli produk sesuai dengan syarat dan ketentuan yang berlaku.

Namun, berdasarkan hasil analisis pengguna pada worksheet sebelumnya, masih ditemukan kendala ketika pengguna ingin memanfaatkan voucher promo. Pengguna sering mengalami kesulitan untuk mengetahui produk apa saja yang memenuhi syarat voucher. Mereka harus mencari dan memeriksa produk satu per satu untuk memastikan apakah produk tersebut dapat menggunakan voucher yang dipilih.

Selain itu, pengguna juga mengalami kebingungan ketika voucher tidak dapat digunakan pada produk tertentu karena belum memahami persyaratan yang belum terpenuhi. Setelah memilih produk, pengguna masih perlu memeriksa kembali apakah voucher berhasil diterapkan dan apakah potongan harga sudah masuk ke dalam total pembayaran.

Permasalahan tersebut paling terlihat pada tahap during dalam User Journey Map, yaitu ketika pengguna berusaha menemukan produk yang sesuai dengan voucher. Tahap ini menjadi Moment of Truth karena pengguna harus melakukan pemeriksaan produk secara berulang dan belum memahami alasan voucher tidak dapat digunakan.

Oleh karena itu, dikembangkan Voucher Finder, yaitu aplikasi web pendukung yang dirancang untuk membantu pengguna menemukan produk berdasarkan persyaratan voucher yang dipilih. Aplikasi ini menyediakan informasi syarat voucher, daftar produk yang sesuai, penjelasan apabila produk tidak memenuhi persyaratan, serta informasi simulasi potongan harga dan total pembayaran.

Dengan adanya Voucher Finder, pengguna diharapkan dapat menemukan produk yang sesuai dengan voucher secara lebih praktis dan memahami informasi penggunaan voucher dengan lebih jelas.

### 1.2 Product Vision

Menyediakan aplikasi web pendukung yang membantu pengguna menemukan produk sesuai dengan persyaratan voucher promo, memahami ketentuan penggunaan voucher, serta mengetahui alasan voucher tidak dapat digunakan sehingga proses pencarian produk menjadi lebih mudah dan tidak membingungkan.

### 1.3 Target Pengguna

Target pengguna Voucher Finder adalah pembeli atau pengguna Tokopedia yang aktif berbelanja online dan tertarik menggunakan voucher atau promo untuk menghemat biaya belanja.

**Karakteristik target pengguna:**

- Terbiasa menggunakan Tokopedia untuk berbelanja online.
- Tertarik menggunakan voucher promo untuk mendapatkan harga yang lebih hemat.
- Memeriksa voucher sebelum atau ketika memilih produk.
- Membutuhkan informasi yang jelas mengenai produk yang memenuhi syarat voucher.
- Ingin menemukan produk yang sesuai tanpa harus memeriksa satu per satu.
- Membutuhkan penjelasan ketika voucher tidak dapat digunakan.

---

## 2. User Problem

Berdasarkan hasil Empathy Map, Persona, User Journey Map, dan UX Requirements pada worksheet sebelumnya, ditemukan beberapa permasalahan utama yang dialami pengguna ketika menggunakan voucher promo Tokopedia.

**Permasalahan tersebut meliputi:**

- Pengguna kesulitan mengetahui produk yang memenuhi syarat untuk menggunakan voucher tertentu.
- Pengguna harus mencari dan memeriksa produk satu per satu untuk menemukan produk yang sesuai dengan voucher.
- Pengguna belum memahami alasan voucher tidak dapat digunakan pada produk yang dipilih.
- Informasi mengenai syarat dan ketentuan voucher perlu disajikan secara lebih jelas dan mudah dipahami.
- Pengguna perlu memastikan apakah voucher berhasil diterapkan, berapa jumlah potongan harga, dan berapa total pembayaran setelah potongan.

### Problem Statement

Pengguna Tokopedia yang ingin berbelanja menggunakan voucher promo membutuhkan cara yang lebih praktis untuk menemukan produk yang sesuai dengan persyaratan voucher. Pengguna juga membutuhkan informasi persyaratan dan penjelasan yang mudah dipahami ketika voucher tidak dapat digunakan. Hal ini diperlukan agar pengguna tidak perlu memeriksa produk satu per satu dan dapat memahami penggunaan voucher dengan lebih jelas.

---

## 3. User Persona

**Nama:** Intan Salsabila  
**Usia:** 20 tahun  
**Pekerjaan:** Mahasiswa aktif

### Karakteristik

- Terbiasa menggunakan aplikasi Tokopedia untuk berbelanja online.
- Sering memeriksa voucher promo sebelum atau ketika memilih produk.
- Membaca syarat dan ketentuan voucher sebelum menggunakannya.
- Menginginkan harga produk yang lebih hemat dengan memanfaatkan voucher.
- Menggunakan aplikasi belanja untuk memenuhi kebutuhan sehari-hari.

### Goals

- Mendapatkan produk yang dibutuhkan dengan harga lebih hemat melalui voucher promo.
- Menemukan produk yang sesuai dengan voucher tanpa harus mencari satu per satu.
- Memahami persyaratan voucher sebelum menggunakannya.
- Mengetahui alasan voucher tidak dapat digunakan pada produk yang dipilih.
- Memastikan voucher berhasil diterapkan sebelum menyelesaikan transaksi.

### Pain Points

- Kesulitan menemukan produk yang memenuhi syarat voucher promo.
- Bingung ketika voucher tidak dapat digunakan pada produk yang dipilih.
- Harus memeriksa kembali ketentuan voucher dan mencari produk lain secara berulang.
- Membutuhkan kepastian apakah potongan harga sudah diterapkan.

---

## 4. Product Goals

Voucher Finder dikembangkan dengan tujuan sebagai berikut:

1. Memudahkan pengguna mengetahui syarat dan ketentuan voucher promo.
2. Membantu pengguna menemukan daftar produk yang sesuai dengan voucher yang dipilih.
3. Mengurangi kebutuhan pengguna untuk mencari dan memeriksa produk satu per satu.
4. Memberikan penjelasan mengenai alasan suatu produk tidak memenuhi persyaratan voucher.
5. Menampilkan informasi status penggunaan voucher, jumlah potongan harga, dan total pembayaran secara jelas.

### Success Metrics

| Indikator | Target Awal |
|---|---|
| Produk yang ditampilkan sesuai dengan persyaratan voucher | Sesuai dengan kriteria voucher pada data pengujian |
| Pengguna dapat menemukan produk yang sesuai dengan voucher | Dapat dilakukan melalui fitur pencarian produk |
| Alasan produk tidak memenuhi persyaratan voucher | Ditampilkan sesuai dengan ketentuan yang belum terpenuhi |
| Informasi syarat dan ketentuan voucher | Tersedia dan mudah dipahami |
| Informasi simulasi potongan harga dan total pembayaran | Ditampilkan berdasarkan perhitungan ketentuan voucher |

**Catatan:** Indikator dan target awal merupakan acuan keberhasilan pengembangan Voucher Finder. Pengukuran keberhasilan akan dilakukan setelah aplikasi selesai dikembangkan melalui pengujian fungsional dan pengujian kepada pengguna.

---

## 5. Functional Requirements

### FR-01: Manampilkan Daftar Voucher

Sistem harus menyediakan halaman yang menampilkan daftar voucher promo yang tersedia di dalam aplikasi.

**Informasi voucher meliputi:**

- Nama voucher.
- Jenis voucher.
- Nilai atau persentase diskon.
- Maksimal potongan harga jika tersedia.
- Minimum pembelian jika tersedia.
- Kategori atau produk yang memenuhi persyaratan.
- Syarat dan ketentuan voucher.

Pengguna dapat memilih salah satu voucher untuk melihat informasi lebih lanjut.

### FR-02: Menampilkan Detail dan Persyaratan Voucher

Sistem harus menyediakan halaman detail voucher yang menampilkan informasi persyaratan secara jelas.

**Ketentuan:**

- Menampilkan nama dan jenis voucher.
- Menampilkan nilai diskon dan batas maksimal potongan jika tersedia.
- Menampilkan minimum pembelian jika berlaku.
- Menampilkan kategori atau kriteria produk yang memenuhi syarat.
- Menggunakan bahasa yang mudah dipahami.
- Menyediakan tombol untuk melihat produk yang sesuai dengan voucher.

### FR-03: Menampilkan Daftar Produk yang Sesuai dengan Voucher

Sistem harus menyediakan daftar produk berdasarkan voucher yang dipilih pengguna.

**Ketentuan:**

- Produk ditampilkan berdasarkan kriteria voucher.
- Sistem mencocokkan informasi produk dengan persyaratan voucher yang tersedia pada data aplikasi.
- Produk yang memenuhi persyaratan ditampilkan dalam daftar produk yang sesuai.
- Informasi produk meliputi nama produk, gambar, harga, dan informasi diskon apabila tersedia.
- Pengguna dapat membuka detail produk untuk melihat informasi lebih lanjut.

### FR-04: Memeriksa Kesesuaian Produk dengan Voucher

Sistem harus memungkinkan pengguna memeriksa apakah suatu produk memenuhi persyaratan voucher.

**Ketentuan:**

- Sistem memeriksa kesesuaian produk berdasarkan kriteria voucher.
- Pemeriksaan dapat mempertimbangkan kategori produk, harga minimum pembelian, dan ketentuan lain yang tersedia pada data voucher.
- Sistem menampilkan status produk yang memenuhi atau tidak memenuhi persyaratan.
- Hasil pemeriksaan ditampilkan dengan informasi yang mudah dipahami.

### FR-05: Menampilkan Alasan Voucher Tidak Dapat Digunakan

Sistem harus memberikan penjelasan ketika suatu produk tidak memenuhi persyaratan voucher.

**Ketentuan:**

- Sistem menampilkan alasan produk tidak memenuhi syarat.
- Penjelasan disesuaikan dengan persyaratan voucher yang belum terpenuhi.
- Contoh alasan meliputi kategori produk tidak sesuai atau harga belum mencapai minimum pembelian.
- Sistem tidak hanya menampilkan status gagal, tetapi juga menjelaskan bagian persyaratan yang belum terpenuhi.

### FR-06: Simulasi Penggunaan Voucher

Sistem harus menyediakan simulasi penggunaan voucher pada produk yang dipilih pengguna.

**Ketentuan:**

- Pengguna dapat memilih produk yang memenuhi persyaratan voucher.
- Sistem menghitung estimasi potongan harga berdasarkan ketentuan voucher yang tersedia.
- Sistem menampilkan harga produk sebelum potongan.
- Sistem menampilkan jumlah potongan harga.
- Sistem menampilkan estimasi total pembayaran setelah potongan.
- Sistem menampilkan status apakah voucher dapat diterapkan pada produk tersebut.

Simulasi ini digunakan untuk memberikan gambaran potongan harga dan bukan merupakan proses pembayaran atau transaksi resmi di Tokopedia.

---

## 6. Non-Functional Requirements

### NFR-01: Performance

- Halaman aplikasi harus dapat dimuat dengan waktu yang wajar.
- Proses pencarian dan pencocokan produk harus berjalan dengan baik.
- Sistem harus memberikan respons setelah pengguna memilih voucher atau melakukan pemeriksaan produk.

### NFR-02: Usability

- Aplikasi harus mudah dipahami oleh pengguna.
- Informasi voucher dan produk harus mudah ditemukan.
- Syarat dan ketentuan voucher harus menggunakan bahasa yang jelas.
- Proses menemukan produk yang sesuai harus dibuat sederhana.
- Informasi alasan voucher tidak dapat digunakan harus mudah dipahami.

### NFR-03: Responsive

- Tampilan aplikasi harus dapat menyesuaikan ukuran layar perangkat.
- Informasi voucher dan produk harus tetap mudah dibaca pada ukuran layar yang berbeda.
- Komponen utama aplikasi harus dapat digunakan tanpa mengganggu proses pencarian produk.

### NFR-04: Reliability

- Informasi voucher dan produk harus ditampilkan sesuai dengan data yang tersimpan.
- Hasil pencocokan produk harus mengikuti persyaratan voucher yang ditentukan.
- Perhitungan simulasi potongan harga harus mengikuti ketentuan voucher yang digunakan.
- Sistem harus menampilkan informasi yang konsisten ketika pengguna memilih voucher dan produk.

### NFR-05: Security

- Data yang digunakan aplikasi harus dikelola dengan baik.
- Apabila aplikasi menggunakan fitur akun, informasi pengguna harus dilindungi.
- Pengguna tidak boleh dapat mengubah data sistem yang bukan menjadi hak aksesnya.

---

## 7. Business Rules

1. Setiap voucher harus memiliki informasi persyaratan yang digunakan sebagai dasar pencocokan produk.
2. Produk hanya dapat ditampilkan sebagai produk yang sesuai apabila memenuhi kriteria voucher yang tersedia pada sistem.
3. Produk yang tidak memenuhi persyaratan voucher tidak boleh ditampilkan sebagai produk yang memenuhi syarat.
4. Jika produk tidak memenuhi persyaratan voucher, sistem harus menampilkan alasan yang sesuai dengan ketentuan yang belum terpenuhi.
5. Jika voucher memiliki ketentuan minimum pembelian, harga produk atau nilai pembelian harus memenuhi ketentuan tersebut sebelum voucher dapat diterapkan.
6. Perhitungan potongan harga harus mengikuti jenis dan batas maksimal diskon yang tercantum pada data voucher.
7. Total pembayaran pada simulasi dihitung dari harga produk setelah dikurangi potongan voucher yang berlaku.
8. Voucher hanya dapat disimulasikan pada produk yang memenuhi persyaratan berdasarkan data yang tersedia.
9. Informasi yang ditampilkan merupakan hasil pengolahan data pada aplikasi dan bukan konfirmasi transaksi resmi dari Tokopedia.

---

## 8. User Stories

### US-01: Melihat Informasi Produk yang Memenuhi Syarat

Sebagai pengguna Tokopedia, saya ingin melihat informasi produk yang memenuhi syarat voucher, sehingga saya dapat mengetahui produk yang bisa dibeli menggunakan voucher tersebut.

### US-02: Menemukan Daftar Produk yang Sesuai

Sebagai pengguna Tokopedia, saya ingin menemukan daftar produk yang sesuai dengan voucher yang dipilih, sehingga saya tidak perlu mencari dan memeriksa produk satu per satu.

### US-03: Memahami Alasan Voucher Tidak Dapat Digunakan

Sebagai pengguna Tokopedia, saya ingin mengetahui alasan voucher tidak dapat digunakan pada produk yang dipilih, sehingga saya dapat memahami persyaratan yang belum terpenuhi.

### US-04: Melihat Status Voucher dan Potongan Harga

Sebagai pengguna Tokopedia, saya ingin melihat informasi status voucher dan jumlah potongan harga, sehingga saya dapat memastikan apakah voucher dapat diterapkan pada produk yang dipilih.

### US-05: Melihat Total Pembayaran Setelah Potongan

Sebagai pengguna Tokopedia, saya ingin melihat total pembayaran setelah potongan voucher diterapkan, sehingga saya dapat mengetahui estimasi biaya yang harus dibayar sebelum menyelesaikan transaksi.

---

## 9. Scope

### In Scope

Fitur yang termasuk dalam ruang lingkup pengembangan Voucher Finder adalah:

- Menampilkan daftar voucher promo.
- Menampilkan informasi syarat dan ketentuan voucher.
- Menyediakan daftar produk yang sesuai dengan voucher yang dipilih.
- Memeriksa kesesuaian produk berdasarkan persyaratan voucher.
- Menampilkan alasan apabila produk tidak memenuhi persyaratan voucher.
- Menampilkan status penggunaan voucher.
- Menampilkan simulasi jumlah potongan harga.
- Menampilkan estimasi total pembayaran setelah potongan voucher.

### Out of Scope

Fitur yang tidak termasuk dalam ruang lingkup pengembangan Voucher Finder adalah:

- Pengelolaan akun dan profil pengguna secara lengkap.
- Pengelolaan stok dan pengiriman produk.
- Pengelolaan pembayaran secara keseluruhan.
- Proses checkout dan transaksi resmi di Tokopedia.
- Pengelolaan program promo dari sisi penjual.
- Integrasi langsung dengan sistem internal atau API Tokopedia.
- Pengambilan data produk dan voucher secara otomatis dari Tokopedia.

---

## 10. Assumptions & Dependencies

### Assumptions

- Pengguna merupakan pembeli atau pengguna Tokopedia yang tertarik menggunakan voucher promo.
- Aplikasi dikembangkan sebagai aplikasi web pendukung untuk membantu pencarian produk berdasarkan persyaratan voucher.
- Data voucher dan produk pada tahap awal disediakan melalui data contoh atau dimasukkan ke dalam sistem.
- Informasi persyaratan voucher digunakan sebagai dasar proses pencocokan produk.
- Hasil pemeriksaan dan perhitungan potongan harga merupakan simulasi berdasarkan data yang tersedia.
- Aplikasi tidak melakukan transaksi atau pembayaran secara langsung melalui Tokopedia.
- Informasi yang ditampilkan belum tentu mencerminkan kondisi voucher dan produk Tokopedia secara real-time.

### Dependencies

Pengembangan Voucher Finder membutuhkan:

- Database untuk menyimpan informasi voucher dan produk.
- Data voucher yang memuat syarat dan ketentuan penggunaan.
- Data produk yang memuat nama, harga, kategori, dan informasi lain yang diperlukan untuk proses pencocokan.
- Mekanisme pencocokan produk dengan persyaratan voucher.
- Mekanisme perhitungan simulasi potongan harga.
- Antarmuka aplikasi web untuk menampilkan informasi voucher, produk, dan hasil pemeriksaan.

---

## 11. Expected Deliverables

Pengembangan Voucher Finder diharapkan menghasilkan:

1. Halaman utama aplikasi Voucher Finder.
2. Halaman daftar voucher promo.
3. Halaman detail voucher beserta syarat dan ketentuannya.
4. Halaman daftar produk yang sesuai dengan voucher yang dipilih.
5. Fitur pemeriksaan kesesuaian produk dengan persyaratan voucher.
6. Tampilan penjelasan alasan voucher tidak dapat digunakan.
7. Halaman atau bagian simulasi penggunaan voucher.
8. Tampilan jumlah potongan harga dan estimasi total pembayaran.
9. Database atau data contoh voucher dan produk.
10. Aplikasi web yang dapat dijalankan dan diuji oleh pengguna.

---

## 12. Product Acceptance Criteria

Voucher Finder dinyatakan memenuhi kebutuhan produk apabila:

1. Pengguna dapat melihat daftar voucher yang tersedia pada aplikasi.
2. Pengguna dapat membuka detail voucher dan membaca syarat serta ketentuannya.
3. Pengguna dapat memilih voucher untuk melihat daftar produk yang sesuai.
4. Sistem dapat menampilkan produk berdasarkan persyaratan voucher yang dipilih.
5. Sistem dapat membedakan produk yang memenuhi dan tidak memenuhi persyaratan voucher.
6. Sistem dapat menampilkan alasan ketika suatu produk tidak memenuhi persyaratan voucher.
7. Pengguna dapat melihat status penggunaan voucher pada produk yang dipilih.
8. Sistem dapat menghitung simulasi potongan harga berdasarkan ketentuan voucher.
9. Pengguna dapat melihat estimasi total pembayaran setelah potongan harga.
10. Informasi yang ditampilkan dapat dipahami pengguna dan sesuai dengan data yang tersedia pada aplikasi.
11. Aplikasi dapat digunakan melalui browser pada perangkat yang didukung.

---

**End of PRD v1.0**
