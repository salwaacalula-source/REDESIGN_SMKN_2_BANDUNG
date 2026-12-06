// Komponen yang dipakai semua halaman: header, footer, banner SPMB
(function () {
  const page = document.body.dataset.page;
  const nav = [['beranda','index.html','Beranda'],['jurusan','jurusan.html','Jurusan'],['layanan','#','Layanan'],['berita','#','Berita'],['tentang','#','Tentang']];
  document.getElementById('site-header').innerHTML = `
  <header><div class="wrap nav">
    <a class="brand" href="index.html"><div class="logo">2</div><div><b>SMK Negeri 2 Bandung</b><small>Vokasi Teknik &amp; Digital • Akreditasi A</small></div></a>
    <nav>${nav.map(n => `<a href="${n[1]}" class="${n[0] === page ? 'act' : ''}">${n[2]}</a>`).join('')}</nav>
    <a class="btn b-or" href="#">SPMB 2026 →</a>
  </div></header>`;
  document.getElementById('site-footer').innerHTML = `<footer><div class="wrap">
  <div class="fg">
    <div><div class="brand" style="margin-bottom:10px"><div class="logo" style="background:none;width:auto">2</div><b>SMK Negeri 2 Bandung</b></div>Jl. Ciliwung No. 4, Kel. Cihapit, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40114<br>Telp: (022) 7234285 • Email: humas@smkn2bandung.sch.id</div>
    <div><h4>Program Keahlian</h4><a>Teknik Pemesinan</a><a>Teknik Gambar Mesin</a><a>Teknik Pengelasan</a><a>TJKT &amp; PPLG</a><a>DKV &amp; Animasi</a></div>
    <div><h4>Layanan Siswa</h4><a>Pembelajaran Daring (LMS)</a><a>e-Rapor &amp; Dapodik</a><a>Perpustakaan Digital</a><a>BLUD &amp; Unit Produksi</a><a>Layanan Pengaduan</a></div>
    <div><h4>Informasi SPMB</h4><a>Jadwal Seleksi 2026</a><a>Daya Tampung Jurusan</a><a>Syarat &amp; Verifikasi</a><a>Kontak Panitia Humas</a></div>
  </div>
  <div class="copy">© 2026 SMK Negeri 2 Bandung — Redesign UI/UX Modern-Teknis (smkn2bandung.sch.id)</div>
</div></footer>`;
  document.querySelectorAll('[data-banner]').forEach(b => b.innerHTML = `
    <div><span class="pill" style="margin:0">Penerimaan Murid Baru • Jalur Resmi Disdik Jabar</span>
    <h2>Siap Bergabung di SMK Negeri 2 Bandung Tahun 2026?</h2>
    <p>Cek daya tampung 7 kompetensi keahlian, siapkan berkas verifikasi daring/luring di Jl. Ciliwung No. 4, dan pantau jadwal seleksi SPMB.</p></div>
    <div class="acts"><a class="btn b-or" href="#">Daftar SPMB Sekarang →</a><a class="btn b-wh" href="#">Cek Jadwal &amp; Syarat</a></div>`);
})();
