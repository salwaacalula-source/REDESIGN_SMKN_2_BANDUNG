// Halaman Beranda: render kartu 7 kompetensi keahlian
document.getElementById('homeMajors').innerHTML = MAJORS.map(m => `
  <div class="card">
    <div class="top"><div class="ico">${m.i}</div><span class="tag">Bidang Teknik</span></div>
    <div class="code">${m.k} • ${m.b}</div>
    <h3>${m.n}</h3><p>${m.d}</p>
    <a class="link" href="jurusan.html">Detail Jurusan →</a>
  </div>`).join('') + `
  <div class="card guide"><span class="tag">Panduan Memilih Jurusan</span>
    <h3 style="margin-top:12px">Bandingkan Kurikulum &amp; Prospek Karier</h3>
    <p>Lihat fasilitas bengkel, laboratorium, dan mitra industri dari ketujuh program keahlian.</p>
    <a class="btn b-te" style="width:100%;justify-content:center" href="jurusan.html">Buka Halaman Jurusan →</a>
  </div>`;
