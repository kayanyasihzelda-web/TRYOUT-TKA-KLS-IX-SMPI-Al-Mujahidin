// BANK SOAL TKA MATEMATIKA SMP/MTs 2026 (30 SOAL)
const SOAL_MATEMATIKA = [
  {
    "id": "MAT-SMP-01",
    "mapel": "Matematika",
    "kategori": "Bilangan Real",
    "tipe": "PG",
    "judulStimulus": "Operasi Bilangan Berpangkat",
    "stimulusTeks": "<p>Perhatikan bentuk operasi bilangan berpangkat berikut ini:</p><div style='text-align:center;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;font-size:18px;'><b>(7<sup>3</sup> × 7<sup>-4</sup>) / 7<sup>2</sup></b></div>",
    "pertanyaan": "Hasil dari operasi bilangan berpangkat tersebut adalah ....",
    "opsi": [
      "7<sup>-9</sup>",
      "7<sup>-6</sup>",
      "7<sup>-3</sup>",
      "7<sup>0</sup>"
    ],
    "kunci": 2,
    "pembahasanSD": "Pada perkalian pangkat dengan basis sama, pangkatnya dijumlahkan: 7<sup>3</sup> × 7<sup>-4</sup> = 7<sup>3 + (-4)</sup> = 7<sup>-1</sup>. Pada pembagian pangkat dengan basis sama, pangkatnya dikurangkan: 7<sup>-1</sup> / 7<sup>2</sup> = 7<sup>-1 - 2</sup> = 7<sup>-3</sup>. Pilihan yang tepat adalah C."
  },
  {
    "id": "MAT-SMP-02",
    "mapel": "Matematika",
    "kategori": "Bilangan Real",
    "tipe": "MCMA",
    "judulStimulus": "Layanan Film Berbayar",
    "stimulusTeks": "<p>Setiap aplikasi layanan film berbayar memiliki tarif bulanan dan jumlah pengguna yang berbeda. Data awal sebelum promo:</p><ul><li><b>Aplikasi M:</b> Rp120.000/bulan • 2,2 juta pengguna (kenaikan setelah promo: <b>50%</b>)</li><li><b>Aplikasi Y:</b> Rp39.000/bulan • 4,2 juta pengguna (kenaikan setelah promo: <b>10%</b>)</li><li><b>Aplikasi W:</b> Rp33.000/bulan • 4 juta pengguna (kenaikan setelah promo: <b>10%</b>)</li><li><b>Aplikasi D:</b> Rp119.000/bulan • 3,9 juta pengguna (kenaikan setelah promo: <b>20%</b>)</li></ul>",
    "pertanyaan": "Rara ingin berlangganan aplikasi yang jumlah penggunanya setelah promo <b>lebih dari 4,5 juta</b>. Aplikasi apa saja yang mungkin dipilih Rara?",
    "opsi": [
      "Aplikasi M",
      "Aplikasi Y",
      "Aplikasi W",
      "Aplikasi D"
    ],
    "kunci": [
      1,
      3
    ],
    "pembahasanSD": "Hitung jumlah pengguna setelah promo: Aplikasi M = 2,2 + (50% × 2,2) = 3,3 juta; Aplikasi Y = 4,2 + (10% × 4,2) = 4,62 juta (> 4,5 juta); Aplikasi W = 4 + (10% × 4) = 4,4 juta; Aplikasi D = 3,9 + (20% × 3,9) = 4,68 juta (> 4,5 juta). Jadi Aplikasi Y dan Aplikasi D."
  },
  {
    "id": "MAT-SMP-03",
    "mapel": "Matematika",
    "kategori": "Bilangan Real",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Mungkin",
      "Tidak Mungkin"
    ],
    "judulStimulus": "Potongan Harga Langganan Film",
    "stimulusTeks": "<p>Tarif bulanan normal: Aplikasi M = Rp120.000; Aplikasi D = Rp119.000; Aplikasi Y = Rp39.000; Aplikasi W = Rp33.000.</p><p>Freya dan Denis berlangganan dua aplikasi berbeda. Salah satu aplikasi sedang diskon <b>40%</b> (bayar 60%-nya). Total pembayaran mereka berada di antara <b>Rp130.000 sampai Rp140.000</b>, dengan harga normal Denis lebih mahal daripada Freya.</p>",
    "pertanyaan": "Tentukan <b>Mungkin</b> atau <b>Tidak Mungkin</b> untuk setiap pernyataan berikut!",
    "pernyataan": [
      "Denis berlangganan aplikasi yang memberikan potongan harga.",
      "Freya berlangganan aplikasi Y.",
      "Denis berlangganan aplikasi M."
    ],
    "kunci": [
      0,
      0,
      1
    ],
    "pembahasanSD": "Coba kombinasi harga dengan total Rp130.000–Rp140.000 dan harga normal Denis > Freya (misalnya Denis di D harga normal Rp119.000 dan Freya di W diskon 40% menjadi Rp19.800, total Rp138.800; atau Denis di M harga normal Rp120.000 dan Freya di W diskon 40% menjadi Rp19.800, total Rp139.800). Sesuaikan tiap pernyataan dengan syarat total dan selisih harga."
  },
  {
    "id": "MAT-SMP-04",
    "mapel": "Matematika",
    "kategori": "Bilangan Real",
    "tipe": "MCMA",
    "judulStimulus": "Voucher Cashback Belanja Online",
    "stimulusTeks": "<p>Rina mengirim dua hadiah seharga masing-masing <b>Rp50.000</b> (dua kali transaksi terpisah, satu voucher per transaksi). Pilihan voucher:</p><ul><li><b>Voucher A:</b> Cashback 25% s/d Rp100.000</li><li><b>Voucher B:</b> Cashback 5% s/d Rp200.000</li><li><b>Voucher C:</b> Cashback 10% s/d Rp20.000</li><li><b>Voucher D:</b> Cashback 40% s/d Rp20.000</li></ul>",
    "pertanyaan": "Jika Rina menginginkan cashback <b>lebih dari Rp10.000</b> untuk transaksi Rp50.000, voucher mana sajakah yang bisa dipilih?",
    "opsi": [
      "Voucher A",
      "Voucher B",
      "Voucher C",
      "Voucher D"
    ],
    "kunci": [
      0,
      3
    ],
    "pembahasanSD": "Untuk belanja Rp50.000: Voucher A = 25% × Rp50.000 = Rp12.500 (> Rp10.000); Voucher B = 5% × Rp50.000 = Rp2.500; Voucher C = 10% × Rp50.000 = Rp5.000; Voucher D = 40% × Rp50.000 = Rp20.000 (> Rp10.000)."
  },
  {
    "id": "MAT-SMP-05",
    "mapel": "Matematika",
    "kategori": "Bilangan Real",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Benar",
      "Salah"
    ],
    "judulStimulus": "Memilih Cashback Terbesar",
    "stimulusTeks": "<p>Rina memiliki Voucher A (25% s/d Rp100.000), Voucher B (5% s/d Rp200.000), dan Voucher D (40% s/d Rp20.000).</p>",
    "pertanyaan": "Tentukan <b>Benar</b> atau <b>Salah</b> pernyataan berikut terkait pilihan voucher untuk mendapatkan cashback terbesar!",
    "pernyataan": [
      "Total belanja Rp50.000 paling besar menggunakan Voucher D (Rp20.000).",
      "Total belanja Rp200.000 paling besar menggunakan Voucher B.",
      "Total belanja Rp2.500.000 menggunakan Voucher A mendapat cashback maksimal Rp100.000."
    ],
    "kunci": [
      0,
      1,
      0
    ],
    "pembahasanSD": "Belanja Rp50.000 dengan Voucher D menghasilkan Rp20.000 (terbesar di antara A, B, D). Belanja Rp200.000 dengan Voucher A menghasilkan Rp50.000, lebih besar dari Voucher B (Rp10.000). Belanja Rp2.500.000 dengan Voucher A terpotong batas maksimal Rp100.000."
  },
  {
    "id": "MAT-SMP-06",
    "mapel": "Matematika",
    "kategori": "Bilangan Real",
    "tipe": "PG",
    "judulStimulus": "Pengujian Kandungan Air dan Berat Buah",
    "stimulusTeks": "<p>Hasil pengukuran empat buah uji:</p><ul><li><b>Buah A:</b> Berat 118,4 gram • Kandungan air 96,3 mL</li><li><b>Buah B:</b> Berat 130,7 gram • Kandungan air 150 mL</li><li><b>Buah C:</b> Berat 130,55 gram • Kandungan air 140 mL</li><li><b>Buah D:</b> Berat 96,255 gram • Kandungan air 118,15 mL</li></ul>",
    "pertanyaan": "Buah yang memiliki <b>berat terbesar</b> sekaligus <b>kandungan air paling banyak</b> adalah ....",
    "opsi": [
      "Buah A",
      "Buah B",
      "Buah C",
      "Buah D"
    ],
    "kunci": 1,
    "pembahasanSD": "Bandingkan berat desimal: 130,7 paling besar (lebih besar dari 130,55; 118,4; dan 96,255). Kandungan air Buah B (150 mL) juga paling banyak. Jadi jawabannya Buah B."
  },
  {
    "id": "MAT-SMP-07",
    "mapel": "Matematika",
    "kategori": "Bilangan Real",
    "tipe": "PG",
    "judulStimulus": "Rekomendasi Suhu Menyimpan Makanan",
    "stimulusTeks": "<p>Rekomendasi suhu penyimpanan makanan menurut acuan keamanan pangan:</p><ul><li>Daging merah: &le; -18&deg;C</li><li>Makanan laut: -18&deg;C</li><li>Daging unggas (termasuk ayam): <b>-19&deg;C</b></li><li>Buah dan sayur: &le; 4&deg;C</li></ul>",
    "pertanyaan": "Suhu penyimpanan daging ayam sebesar <b>-19&deg;C</b> berarti ....",
    "opsi": [
      "18 derajat di bawah 0&deg;C",
      "18 derajat di atas 0&deg;C",
      "19 derajat di bawah 0&deg;C",
      "19 derajat di atas 0&deg;C"
    ],
    "kunci": 2,
    "pembahasanSD": "Tanda negatif pada suhu -19&deg;C menunjukkan 19 derajat di bawah 0&deg;C. Pilihan yang tepat adalah C."
  },
  {
    "id": "MAT-SMP-08",
    "mapel": "Matematika",
    "kategori": "Aljabar",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Benar",
      "Salah"
    ],
    "judulStimulus": "Unsur-Unsur Bentuk Aljabar",
    "stimulusTeks": "<p>Perhatikan bentuk aljabar berikut:</p><div style='text-align:center;padding:10px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;font-size:17px;'><b>2ab - b<sup>2</sup> + 3a<sup>2</sup>b + ab<sup>2</sup> - 5</b></div>",
    "pertanyaan": "Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
    "pernyataan": [
      "Terdapat 2 variabel yaitu a dan b.",
      "Konstanta pada bentuk aljabar tersebut adalah 5.",
      "Bilangan 2, -1, 3, dan 1 merupakan koefisien."
    ],
    "kunci": [
      0,
      1,
      0
    ],
    "pembahasanSD": "Variabelnya hanya a dan b (Benar). Konstantanya adalah -5 (karena bertanda minus), bukan 5 (Salah). Koefisien tiap suku bervariabel adalah 2, -1, 3, dan 1 (Benar)."
  },
  {
    "id": "MAT-SMP-09",
    "mapel": "Matematika",
    "kategori": "Aljabar",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Fungsi",
      "Bukan Fungsi"
    ],
    "judulStimulus": "Relasi dan Fungsi pada Diagram Panah",
    "stimulusTeks": "<p>Suatu relasi dari himpunan A ke himpunan B disebut <b>fungsi</b> jika setiap anggota A dipasangkan dengan <b>tepat satu</b> anggota B.</p><svg viewBox='0 0 420 120' style='width:100%;max-width:420px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;margin:8px auto;display:block;'><rect x='15' y='15' width='115' height='90' rx='6' fill='#f8fafc' stroke='#94a3b8'/><text x='72' y='34' font-size='11' font-weight='bold' text-anchor='middle' fill='#1e293b'>Diagram 1 (Fungsi)</text><line x1='45' y1='52' x2='100' y2='52' stroke='#2563eb' stroke-width='2'/><line x1='45' y1='72' x2='100' y2='72' stroke='#2563eb' stroke-width='2'/><line x1='45' y1='90' x2='100' y2='52' stroke='#2563eb' stroke-width='2'/><rect x='152' y='15' width='116' height='90' rx='6' fill='#fef2f2' stroke='#fca5a5'/><text x='210' y='34' font-size='11' font-weight='bold' text-anchor='middle' fill='#991b1b'>Diagram 2 (Bercabang)</text><line x1='180' y1='52' x2='240' y2='52' stroke='#dc2626' stroke-width='2'/><line x1='180' y1='52' x2='240' y2='82' stroke='#dc2626' stroke-width='2'/><line x1='180' y1='76' x2='240' y2='76' stroke='#dc2626' stroke-width='2'/><rect x='290' y='15' width='115' height='90' rx='6' fill='#f8fafc' stroke='#94a3b8'/><text x='347' y='34' font-size='11' font-weight='bold' text-anchor='middle' fill='#1e293b'>Diagram 3 (Fungsi)</text><line x1='318' y1='52' x2='375' y2='52' stroke='#16a34a' stroke-width='2'/><line x1='318' y1='72' x2='375' y2='72' stroke='#16a34a' stroke-width='2'/><line x1='318' y1='90' x2='375' y2='90' stroke='#16a34a' stroke-width='2'/></svg>",
    "pertanyaan": "Tentukan apakah masing-masing diagram merupakan <b>Fungsi</b> atau <b>Bukan Fungsi</b>!",
    "pernyataan": [
      "Diagram 1",
      "Diagram 2",
      "Diagram 3"
    ],
    "kunci": [
      0,
      1,
      0
    ],
    "pembahasanSD": "Pada Diagram 2 terdapat anggota domain yang memiliki dua cabang panah ke kodomain, sehingga bukan fungsi. Diagram 1 dan Diagram 3 memenuhi syarat fungsi."
  },
  {
    "id": "MAT-SMP-10",
    "mapel": "Matematika",
    "kategori": "Aljabar",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Benar",
      "Salah"
    ],
    "judulStimulus": "Tarif Pemakaian Air PDAM",
    "stimulusTeks": "<p>Biaya pemasangan awal PDAM adalah <b>Rp800.000</b>, dengan tarif pemakaian air <b>Rp2.000 per m<sup>3</sup></b>. Jadi total tagihan bulan pertama dengan pemasangan baru adalah <b>y = 800.000 + 2.000x</b>. Seseorang membayar <b>Rp920.000</b> pada bulan pertama pemasangan baru.</p>",
    "pertanyaan": "Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
    "pernyataan": [
      "Jumlah pemakaian air mencapai 60 m<sup>3</sup>.",
      "Biaya pemakaian air saja (tanpa biaya pemasangan baru) adalah Rp120.000.",
      "Tarif dapat mencapai Rp1.000.000 jika pemakaian air kurang dari 90 m<sup>3</sup> dengan pemasangan baru."
    ],
    "kunci": [
      0,
      0,
      1
    ],
    "pembahasanSD": "Jika tagihan Rp920.000, biaya air = Rp920.000 - Rp800.000 = Rp120.000. Banyak air = Rp120.000 / Rp2.000 = 60 m<sup>3</sup>. Untuk 90 m<sup>3</sup>, tagihannya Rp800.000 + (90 × Rp2.000) = Rp980.000, belum mencapai Rp1.000.000."
  },
  {
    "id": "MAT-SMP-11",
    "mapel": "Matematika",
    "kategori": "Aljabar",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Bisa Ditanami",
      "Tidak Bisa"
    ],
    "judulStimulus": "Pekarangan Rumah pada Bidang Koordinat",
    "stimulusTeks": "<p>Ayunda akan menanam pohon mangga pada lahan kosong di kuadran/lokasi yang diperbolehkan sesuai denah koordinat pekarangan (titik (9, -2) berada pada area lahan kosong yang diizinkan, sedangkan (-2, 9) dan (-9, -9) berada di luar area/sudah terisi).</p>",
    "pertanyaan": "Tentukan <b>Bisa Ditanami</b> atau <b>Tidak Bisa</b> untuk titik koordinat berikut!",
    "pernyataan": [
      "Koordinat (9, -2)",
      "Koordinat (-2, 9)",
      "Koordinat (-9, -9)"
    ],
    "kunci": [
      0,
      1,
      1
    ],
    "pembahasanSD": "Perhatikan absis (x) dan ordinat (y) masing-masing titik pada denah koordinat. Titik (9, -2) berada pada petak kosong yang diperbolehkan."
  },
  {
    "id": "MAT-SMP-12",
    "mapel": "Matematika",
    "kategori": "Aljabar",
    "tipe": "PG",
    "judulStimulus": "Pertidaksamaan Linear Satu Variabel",
    "stimulusTeks": "<p>Diketahui pertidaksamaan linear satu variabel:</p><div style='text-align:center;padding:10px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;font-size:17px;'><b>3x + 17 &le; 7 - 2x</b></div>",
    "pertanyaan": "Grafik garis bilangan yang menunjukkan himpunan penyelesaian pertidaksamaan tersebut adalah ....",
    "opsi": [
      "Noktah penuh di -2 dan arsiran ke kiri",
      "Noktah kosong di -10 dan arsiran ke kiri",
      "Noktah kosong di -2 dan arsiran ke kiri",
      "Noktah penuh di -2 dan arsiran ke kanan"
    ],
    "kunci": 0,
    "pembahasanSD": "3x + 2x &le; 7 - 17 &rarr; 5x &le; -10 &rarr; x &le; -2. Karena ada tanda sama dengan (&le;), lingkaran di -2 penuh dan arahnya ke kiri (&le;). Jawabannya A."
  },
  {
    "id": "MAT-SMP-13",
    "mapel": "Matematika",
    "kategori": "Aljabar",
    "tipe": "PG",
    "judulStimulus": "Sistem Persamaan Linear Dua Variabel (Jajanan)",
    "stimulusTeks": "<p>Di sebuah bazar:</p><ul><li>Paket 1: 3 kotak kue putu mayang + 2 kotak kue pancong = <b>Rp58.000</b></li><li>Paket 2: 2 kotak kue putu mayang + 3 kotak kue pancong = <b>Rp62.000</b></li></ul>",
    "pertanyaan": "Berapakah harga <b>3 kotak kue putu mayang dan 1 kotak kue pancong</b>?",
    "opsi": [
      "Rp10.000",
      "Rp14.000",
      "Rp44.000",
      "Rp52.000"
    ],
    "kunci": 2,
    "pembahasanSD": "Jumlahkan kedua paket: 5 putu mayang + 5 pancong = Rp120.000 &rarr; 1 putu mayang + 1 pancong = Rp24.000. Selisih paket 2 dan 1: 1 pancong - 1 putu mayang = Rp4.000. Diperoleh putu mayang = Rp10.000 dan pancong = Rp14.000. Jadi (3 × Rp10.000) + Rp14.000 = Rp44.000."
  },
  {
    "id": "MAT-SMP-14",
    "mapel": "Matematika",
    "kategori": "Aljabar",
    "tipe": "PG",
    "judulStimulus": "Pembelian Buku Tulis dan Pulpen",
    "stimulusTeks": "<p>Harga 1 buku tulis = <b>x</b> dan 1 pulpen = <b>y</b>.</p><ul><li>Rino membeli <b>4x + 3y</b></li><li>Tiko membeli 2 kali lipat Rino = <b>8x + 6y</b></li><li>Bayu membeli 3 kali lipat Rino = <b>12x + 9y</b></li></ul>",
    "pertanyaan": "Bentuk aljabar yang menyatakan <b>total harga</b> pembelian ketiga anak tersebut adalah ....",
    "opsi": [
      "24x + 18y",
      "20x + 15y",
      "12x + 9y",
      "4x + 3y"
    ],
    "kunci": 0,
    "pembahasanSD": "Jumlahkan semuanya: (4 + 8 + 12)x + (3 + 6 + 9)y = 24x + 18y. Pilihan yang tepat adalah A."
  },
  {
    "id": "MAT-SMP-15",
    "mapel": "Matematika",
    "kategori": "Aljabar",
    "tipe": "PG",
    "judulStimulus": "Rumus Fungsi Linear Paket Kuota",
    "stimulusTeks": "<p>Data pasangan (kuota x dalam GB, harga f(x) dalam rupiah): (5, 14.000), (10, 23.000), (20, 41.000), dan (25, 50.000).</p>",
    "pertanyaan": "Rumus fungsi <b>f(x)</b> yang sesuai dengan data tersebut adalah ....",
    "opsi": [
      "f(x) = 2.000x + 4.000",
      "f(x) = 2.000x + 1.000",
      "f(x) = 1.800x + 9.000",
      "f(x) = 1.800x + 5.000"
    ],
    "kunci": 3,
    "pembahasanSD": "Setiap kenaikan 5 GB, harga naik Rp9.000 (Rp1.800 per GB). Cek x = 5: 1.800(5) + 5.000 = 9.000 + 5.000 = 14.000. Cocok untuk semua titik! Jawabannya D."
  },
  {
    "id": "MAT-SMP-16",
    "mapel": "Matematika",
    "kategori": "Aljabar",
    "tipe": "PG",
    "judulStimulus": "Pola Susunan Batu Bata",
    "stimulusTeks": "<p>Susunan bata per tingkat:</p><ul><li>Tingkat 1: 1 segitiga + 2 persegi panjang = 3 buah</li><li>Tingkat 2: 2 segitiga + 3 persegi panjang = 5 buah</li><li>Tingkat 3: 3 segitiga + 4 persegi panjang = 7 buah</li></ul>",
    "pertanyaan": "Jumlah total batu bata (segitiga dan persegi panjang) pada <b>tingkat ke-10</b> adalah ....",
    "opsi": [
      "10 batu bata",
      "11 batu bata",
      "20 batu bata",
      "21 batu bata"
    ],
    "kunci": 3,
    "pembahasanSD": "Pada tingkat ke-n, banyaknya n + (n + 1) = 2n + 1. Untuk tingkat ke-10: 2(10) + 1 = 21 batu bata. Jawabannya D."
  },
  {
    "id": "MAT-SMP-17",
    "mapel": "Matematika",
    "kategori": "Aljabar",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Benar",
      "Salah"
    ],
    "judulStimulus": "Kebutuhan Bata Dua Pagar (9 Tingkat)",
    "stimulusTeks": "<p>Akan dibuat <b>2 pagar</b> masing-masing 9 tingkat. Persediaan yang ada: <b>60 batu bata segitiga</b> dan <b>80 batu bata persegi panjang</b>.</p><p>Untuk 1 pagar (9 tingkat): segitiga = 1+2+...+9 = 45 buah; persegi panjang = 2+3+...+10 = 54 buah. Untuk 2 pagar: butuh 90 segitiga dan 108 persegi panjang.</p>",
    "pertanyaan": "Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan kebutuhan bata berikut!",
    "pernyataan": [
      "Diperlukan tambahan 15 batu bata segitiga.",
      "Diperlukan tambahan 28 batu bata persegi panjang.",
      "Diperlukan tambahan total sebanyak 43 batu bata."
    ],
    "kunci": [
      0,
      0,
      1
    ],
    "pembahasanSD": "Kebutuhan 2 pagar adalah 90 segitiga (kurang 30) dan 108 persegi panjang (kurang 28), dengan total kekurangan 58 buah. Cek tiap pernyataan berdasarkan perhitungan tersebut."
  },
  {
    "id": "MAT-SMP-18",
    "mapel": "Matematika",
    "kategori": "Geometri & Pengukuran",
    "tipe": "PG",
    "judulStimulus": "Sudut Berpelurus",
    "stimulusTeks": "<p>Dua sudut saling berpelurus memiliki jumlah <b>180&deg;</b>. Diketahui besar sudut pertama <b>72&deg;</b> dan sudut pelurusnya <b>(4x + 12)&deg;</b>.</p>",
    "pertanyaan": "Nilai <b>x</b> yang tepat adalah ....",
    "opsi": [
      "15&deg;",
      "24&deg;",
      "69&deg;",
      "96&deg;"
    ],
    "kunci": 1,
    "pembahasanSD": "72 + (4x + 12) = 180 &rarr; 84 + 4x = 180 &rarr; 4x = 96 &rarr; x = 24. Jawabannya B."
  },
  {
    "id": "MAT-SMP-19",
    "mapel": "Matematika",
    "kategori": "Geometri & Pengukuran",
    "tipe": "PG",
    "judulStimulus": "Jaring-Jaring Prisma Segitiga",
    "stimulusTeks": "<p>Sebuah jaring-jaring prisma segitiga dilipat menjadi bangun ruang dengan tutup segitiga ABC dan sisi tegak bernomor 1, 2, 3, 4.</p><svg viewBox='0 0 320 120' style='width:100%;max-width:320px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;margin:8px auto;display:block;'><rect x='60' y='35' width='55' height='50' fill='#e0f2fe' stroke='#0284c7' stroke-width='2'/><text x='87' y='64' font-size='13' font-weight='bold' text-anchor='middle'>1</text><rect x='115' y='35' width='55' height='50' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><text x='142' y='64' font-size='13' font-weight='bold' text-anchor='middle'>2</text><rect x='170' y='35' width='55' height='50' fill='#dcfce7' stroke='#16a34a' stroke-width='2'/><text x='197' y='64' font-size='13' font-weight='bold' text-anchor='middle'>3</text><polygon points='115,35 170,35 142,8' fill='#ede9fe' stroke='#7c3aed' stroke-width='2'/><text x='142' y='26' font-size='11' font-weight='bold' text-anchor='middle'>ABC</text></svg>",
    "pertanyaan": "Rusuk AC pada tutup segitiga ABC akan berhimpit dengan sisi tegak nomor ....",
    "opsi": [
      "1",
      "2",
      "3",
      "4"
    ],
    "kunci": 2,
    "pembahasanSD": "Ketika jaring-jaring dilipat membentuk prisma segitiga, rusuk AC menempel/berhimpit dengan sisi tegak nomor 3. Jawabannya C."
  },
  {
    "id": "MAT-SMP-20",
    "mapel": "Matematika",
    "kategori": "Geometri & Pengukuran",
    "tipe": "PG",
    "judulStimulus": "Sudut pada Garis Sejajar",
    "stimulusTeks": "<p>Garis p sejajar dengan garis q dipotong garis transversal, membentuk sudut bersesuaian/sehadap dengan sudut <b>68&deg;</b>.</p>",
    "pertanyaan": "Berapakah nilai <b>b</b> pada sudut yang bersesuaian dengan 68&deg; tersebut?",
    "opsi": [
      "46",
      "68",
      "112",
      "134"
    ],
    "kunci": 1,
    "pembahasanSD": "Sudut-sudut yang sehadap pada dua garis sejajar besarnya sama, sehingga b = 68. Jawabannya B."
  },
  {
    "id": "MAT-SMP-21",
    "mapel": "Matematika",
    "kategori": "Geometri & Pengukuran",
    "tipe": "PG",
    "judulStimulus": "Rancangan Pagar Tangga",
    "stimulusTeks": "<p>Tangga memiliki panjang datar 150 cm (1,5 m) dan 6 anak tangga setinggi 25 cm (total tinggi 150 cm = 1,5 m). Bahan tersedia: kayu jati (6 m), kayu meranti (4 m), besi (5,5 m), dan aluminium (4,5 m).</p>",
    "pertanyaan": "Bahan yang cukup dan memiliki <b>sisa paling sedikit</b> untuk membuat pagar tangga tersebut adalah ....",
    "opsi": [
      "Pagar kayu jati",
      "Pagar kayu meranti",
      "Pagar besi",
      "Pagar aluminium"
    ],
    "kunci": 1,
    "pembahasanSD": "Panjang sisi miring/rancangan pagar lebih dari 2 m (sekitar 2,12 m). Di antara bahan yang cukup, kayu meranti (4 m) paling pendek sehingga sisanya paling sedikit."
  },
  {
    "id": "MAT-SMP-22",
    "mapel": "Matematika",
    "kategori": "Geometri & Pengukuran",
    "tipe": "PG",
    "judulStimulus": "Translasi Bangun Datar",
    "stimulusTeks": "<p>Segitiga PQR ditranslasikan oleh T = (-4, -2) menjadi bayangan P'Q'R' pada bidang koordinat yang juga memuat segitiga KLM.</p>",
    "pertanyaan": "Posisi bayangan segitiga PQR dan segitiga KLM akan saling ....",
    "opsi": [
      "tegak lurus",
      "berpotongan",
      "sejajar",
      "berhimpit"
    ],
    "kunci": 1,
    "pembahasanSD": "Setelah digeser sejauh (-4, -2), posisi segitiga bayangan P'Q'R' menyilang/memotong bagian segitiga KLM. Jawabannya B."
  },
  {
    "id": "MAT-SMP-23",
    "mapel": "Matematika",
    "kategori": "Geometri & Pengukuran",
    "tipe": "PG",
    "judulStimulus": "Perbandingan Luas Juring Lingkaran",
    "stimulusTeks": "<p>Pada sebuah lingkaran berjari-jari 14 cm terdapat juring A (sudut pusat <b>70&deg;</b>), juring B (sudut pusat <b>90&deg;</b>), dan juring C (sudut pusat <b>35&deg;</b>).</p>",
    "pertanyaan": "Pernyataan yang benar terkait luas juring tersebut adalah ....",
    "opsi": [
      "Luas juring B dua kali luas juring C",
      "Luas juring C setengah dari luas juring A",
      "Luas juring A tiga kali luas juring B",
      "Luas juring B dua kali luas juring A"
    ],
    "kunci": 1,
    "pembahasanSD": "Luas juring berbanding lurus dengan sudut pusatnya. Karena 35&deg; adalah setengah dari 70&deg;, maka luas juring C sama dengan setengah luas juring A. Jawabannya B."
  },
  {
    "id": "MAT-SMP-24",
    "mapel": "Matematika",
    "kategori": "Geometri & Pengukuran",
    "tipe": "PG",
    "judulStimulus": "Kesebangunan Persegi Panjang",
    "stimulusTeks": "<p>Persegi panjang besar memiliki panjang <b>20 cm</b> dan luas <b>320 cm<sup>2</sup></b>. Persegi panjang kecil sebangun dengannya dan memiliki panjang <b>5 cm</b>.</p>",
    "pertanyaan": "Berapakah <b>keliling</b> persegi panjang yang lebih kecil?",
    "opsi": [
      "9 cm",
      "18 cm",
      "20 cm",
      "72 cm"
    ],
    "kunci": 1,
    "pembahasanSD": "Lebar persegi panjang besar = 320 / 20 = 16 cm. Skala ke persegi panjang kecil = 5 / 20 = 1/4, sehingga lebar kecil = 1/4 × 16 = 4 cm. Keliling kecil = 2 × (5 + 4) = 18 cm. Jawabannya B."
  },
  {
    "id": "MAT-SMP-25",
    "mapel": "Matematika",
    "kategori": "Geometri & Pengukuran",
    "tipe": "MCMA",
    "judulStimulus": "Pengemasan Minyak Tangki Jenis B",
    "stimulusTeks": "<p>Tangki Jenis B berukuran 8 dm &times; 2,2 m &times; 1 m = 8 dm &times; 22 dm &times; 10 dm = <b>1.760 liter</b>. Sebanyak 300 botol (masing-masing 2 liter) sudah terisi (600 liter), dan sisanya (1.160 liter) dimasukkan ke jeriken 5 liter (232 jeriken).</p>",
    "pertanyaan": "Pernyataan mana sajakah yang <b>benar</b> mengenai pengemasan minyak tangki Jenis B?",
    "opsi": [
      "Jumlah kemasan botol lebih banyak daripada jeriken.",
      "Total kemasan botol dan jeriken yang terisi adalah 532.",
      "Sisa minyak di tangki cukup untuk mengisi 1 kemasan botol.",
      "Banyak kemasan jeriken yang terisi minyak adalah 332."
    ],
    "kunci": [
      0,
      1
    ],
    "pembahasanSD": "Botol terisi = 300 buah; jeriken 5 liter = 1.160 / 5 = 232 buah. Botol (300) > jeriken (232), dan totalnya 300 + 232 = 532 kemasan."
  },
  {
    "id": "MAT-SMP-26",
    "mapel": "Matematika",
    "kategori": "Geometri & Pengukuran",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Mungkin",
      "Tidak Mungkin"
    ],
    "judulStimulus": "Pembelian Minyak Tangki A dan B",
    "stimulusTeks": "<p>Volume tangki Jenis A = <b>960 liter</b> dan Jenis B = <b>1.760 liter</b>. Pak Angga membawa jeriken 25 liter dan Bu Susi membawa jeriken 30 liter.</p>",
    "pertanyaan": "Tentukan <b>Mungkin</b> atau <b>Tidak Mungkin</b> untuk kemungkinan jumlah jeriken berikut!",
    "pernyataan": [
      "Bu Susi membawa 32 jeriken minyak jenis A dan 22 jeriken jenis B.",
      "Pak Angga membawa 24 jeriken minyak jenis A dan 44 jeriken jenis B.",
      "Bu Susi membawa 21 jeriken minyak jenis A dan Pak Angga membawa 40 jeriken jenis B."
    ],
    "kunci": [
      1,
      0,
      1
    ],
    "pembahasanSD": "Cek total volume tiap jenis minyak (Jenis A = 960 L dan Jenis B = 1.760 L) agar tidak melebihi kapasitas tangki."
  },
  {
    "id": "MAT-SMP-27",
    "mapel": "Matematika",
    "kategori": "Data & Peluang",
    "tipe": "PG",
    "judulStimulus": "Produksi Karet dan Kelapa (2018–2024)",
    "stimulusTeks": "<p>Produksi karet (juta ton): 2018 (3,68), 2019 (3,50), 2020 (3,30), 2021 (3,12), 2022 (2,95), 2023 (2,75), 2024 (2,60).</p>",
    "pertanyaan": "Grafik garis yang menggambarkan data produksi karet dari tahun 2018 ke 2024 adalah grafik yang ....",
    "opsi": [
      "menurun konsisten dari sekitar 3,68 ke 2,60",
      "naik tajam sejak tahun 2020",
      "konstan mendatar di angka 3,50",
      "naik turun tidak beraturan di atas 4,0"
    ],
    "kunci": 0,
    "pembahasanSD": "Angka produksi karet turun bertahap dari 3,68 juta ton pada 2018 menjadi 2,60 juta ton pada 2024. Jawabannya A."
  },
  {
    "id": "MAT-SMP-28",
    "mapel": "Matematika",
    "kategori": "Data & Peluang",
    "tipe": "PG",
    "judulStimulus": "Durasi Bermain Game Online Selama 12 Minggu",
    "stimulusTeks": "<p>Data durasi per minggu (jam): Minggu 1 = 22, Minggu 2 = 20, Minggu 3 = 18, Minggu 4 = 20, Minggu 5 = 14, Minggu 6 = 16, Minggu 7 = 14, Minggu 8 = 14, Minggu 9 = 12, Minggu 10 = 10, Minggu 11 = 14, Minggu 12 = 12.</p>",
    "pertanyaan": "<b>Modus</b> (waktu yang paling sering muncul) dari data 12 minggu tersebut adalah ....",
    "opsi": [
      "10 jam",
      "14 jam",
      "20 jam",
      "22 jam"
    ],
    "kunci": 1,
    "pembahasanSD": "Durasi 14 jam muncul paling banyak (4 kali pada minggu ke-5, 7, 8, dan 11). Jawabannya B."
  },
  {
    "id": "MAT-SMP-29",
    "mapel": "Matematika",
    "kategori": "Data & Peluang",
    "tipe": "MCMA",
    "judulStimulus": "Rata-Rata Durasi Mingguan Tory",
    "stimulusTeks": "<p>Data 12 minggu: [22, 20, 18, 20, 14, 16, 14, 14, 12, 10, 14, 12]. Rata-rata 4 minggu pertama = (22+20+18+20)/4 = 20 jam; 4 minggu kedua = (14+16+14+14)/4 = 14,5 jam (turun 5,5 jam).</p>",
    "pertanyaan": "Pilih semua pernyataan yang sesuai dengan pola penurunan durasi mingguan pada soal!",
    "opsi": [
      "Fase pertama berkurang 5,5 jam.",
      "Fase kedua berkurang 2,25 jam.",
      "Fase akhir berkurang 5,25 jam.",
      "Fase penyembuhan berkurang 8 jam."
    ],
    "kunci": [
      0,
      1,
      2
    ],
    "pembahasanSD": "Dari rata-rata 4 minggu pertama (20 jam) ke 4 minggu kedua (14,5 jam) berkurang 5,5 jam. Perhatikan pula keterangan fase lanjutan pada soal."
  },
  {
    "id": "MAT-SMP-30",
    "mapel": "Matematika",
    "kategori": "Data & Peluang",
    "tipe": "PG",
    "judulStimulus": "Peluang Kotak Misteri Saka dan Kirana",
    "stimulusTeks": "<p>Awalnya terdapat 20 kotak misteri: <b>8 berisi Saka</b> dan <b>12 berisi Kirana</b>. Riana mengambil 3 kotak dan mendapat <b>1 Saka</b> dan <b>2 Kirana</b>. Berikutnya Santi mengambil 1 kotak.</p>",
    "pertanyaan": "Berapakah peluang Santi mendapatkan <b>Saka</b>?",
    "opsi": [
      "7/20",
      "8/20",
      "8/17",
      "7/17"
    ],
    "kunci": 3,
    "pembahasanSD": "Sisa kotak = 20 - 3 = 17 kotak. Sisa Saka = 8 - 1 = 7 kotak. Jadi peluangnya adalah 7/17. Jawabannya D."
  }
];
