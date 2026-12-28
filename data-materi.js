// PERPUSTAKAAN: tiap materi ditulis sekali saja di sini.
const PERPUSTAKAAN = {
  "teks-laporan-observasi": { judul: "Teks Laporan Hasil Observasi", mapel: "Bahasa Indonesia", isi: `
    <p><b>Teks laporan hasil observasi</b> adalah teks yang menyajikan hasil pengamatan terhadap suatu objek secara faktual dan sistematis.</p>
    <h4>Struktur</h4>
    <p><b>1. Pernyataan Umum</b><br>Memperkenalkan objek yang diamati secara garis besar.</p>
    <p><b>2. Deskripsi Bagian</b><br>Menjelaskan bagian-bagian objek secara rinci berdasarkan hasil pengamatan.</p>
    <p><b>3. Deskripsi Manfaat</b><br>Menjelaskan manfaat atau kegunaan objek tersebut.</p>
    <h4>Ciri Kebahasaan</h4>
    <p>- Menggunakan kata benda dan kata sifat faktual<br>- Menggunakan kalimat definisi dan deskripsi<br>- Bersifat objektif, berdasarkan fakta</p>` },
  "teks-anekdot": { judul: "Teks Anekdot", mapel: "Bahasa Indonesia", isi: `<p>Tes rumus: $a^m \\times a^n = a^{m+n}$ dan $v = \\frac{s}{t}$ dan $H_2SO_4$</p>
    <p>Ini adalah sampel CDN, menggunakan unpkg.`},
  "teks-hikayat": { judul: "Teks Hikayat", mapel: "Bahasa Indonesia", isi: "<p>Materi segera hadir ya!</p>" },
  "teks-negosiasi": { judul: "Teks Negosiasi", mapel: "Bahasa Indonesia", isi: "<p>Materi segera hadir ya!</p>" },
  "teks-biografi": { judul: "Teks Biografi", mapel: "Bahasa Indonesia", isi: "<p>Materi segera hadir ya!</p>" },
  "puisi": { judul: "Puisi", mapel: "Bahasa Indonesia", isi: "<p>Materi segera hadir ya!</p>" },
  "teks-argumentasi": { judul: "Teks Argumentasi", mapel: "Bahasa Indonesia", isi: "<p>Materi segera hadir ya!</p>" },
  "teks-persuasi": { judul: "Teks Persuasi", mapel: "Bahasa Indonesia", isi: "<p>Materi segera hadir ya!</p>" },
  "teks-berita": { judul: "Teks Berita", mapel: "Bahasa Indonesia", isi: "<p>Materi segera hadir ya!</p>" },
  "cerita-pendek": { judul: "Cerita Pendek", mapel: "Bahasa Indonesia", isi: "<p>Materi segera hadir ya!</p>" },
  "teks-drama": { judul: "Teks Drama", mapel: "Bahasa Indonesia", isi: "<p>Materi segera hadir ya!</p>" },
  "teks-karya-ilmiah": { judul: "Teks Karya Ilmiah", mapel: "Bahasa Indonesia", isi: "<p>Materi segera hadir ya!</p>" },
  "eksponen": { judul: "Eksponen", mapel: "Matematika", isi: `<p>...</p>` }
};

// PETA KURIKULUM: materi apa saja yang dipelajari tiap kelas.
const KURIKULUM = {
  SMA: {
    "10": {
      "Bahasa Indonesia": ["teks-laporan-observasi", "teks-anekdot", "teks-hikayat", "teks-negosiasi", "teks-biografi", "puisi"],
      "Matematika": ["eksponen"]
      },
    "11": {
      "Bahasa Indonesia": ["teks-argumentasi", "teks-persuasi", "teks-berita", "cerita-pendek", "puisi", "teks-drama", "teks-karya-ilmiah"]
    }
  }
};