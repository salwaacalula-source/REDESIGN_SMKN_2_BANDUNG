// Halaman Jurusan: pencarian, filter, tab, dan form konsultasi
const $ = id => document.getElementById(id);
const TABS = [['', 'Semua (7)'], ['Teknik Mesin', 'Teknik Mesin (3)'], ['Teknologi Informasi', 'Teknologi Info (2)'], ['Desain & Kreatif', 'Desain & Animasi (2)']];
let tab = '';

function render() {
  const q = $('q').value.toLowerCase();
  const bidang = $('bidang').value || tab;
  $('tabs').innerHTML = TABS.map(t => `<button class="${t[0] === tab ? 'on' : ''}" data-t="${t[0]}">${t[1]}</button>`).join('');
  const list = MAJORS.filter(m => (!bidang || m.b === bidang) && (!q || (m.k + m.n).toLowerCase().includes(q)));
  $('jurGrid').innerHTML = list.map(m => `
    <div class="card">
      <div class="top"><div class="ico">${m.i}</div><span class="tag">Bidang Teknik</span></div>
      <div class="code">${m.k} • ${m.b}</div>
      <h3>${m.n}</h3><p>${m.j}</p>
      <div class="prospek">Prospek Karier: ${m.p}</div>
      <a class="link" href="#">Detail Jurusan →</a>
    </div>`).join('') + (list.length ? `
    <div class="card guide"><span class="tag">Konsultasi Jurusan</span>
      <h3 style="margin-top:12px">Masih Bingung Memilih Kompetensi Keahlian?</h3>
      <p>Gunakan formulir konsultasi di bawah ini untuk bertanya langsung kepada tim Kurikulum &amp; BK SMKN 2 Bandung.</p>
      <a class="btn b-na" href="#konsultasi">Konsultasi Sekarang →</a>
    </div>` : '<div class="empty">Tidak ada jurusan yang cocok. Coba kata kunci lain.</div>');
}

$('tabs').onclick = e => { const b = e.target.closest('button'); if (b) { tab = b.dataset.t; $('bidang').value = ''; render(); } };
$('q').oninput = render;
$('bidang').onchange = () => { tab = ''; render(); };
$('minat').innerHTML = MAJORS.map(m => `<option>${m.n} (${m.k})</option>`).join('');
$('minat').selectedIndex = 4;
$('kform').onsubmit = e => { e.preventDefault(); $('toast').style.display = 'block'; };
render();
