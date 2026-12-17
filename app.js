(() => {
  'use strict';

  const STORAGE_KEY = 'pdpguru-nor-raffarina-v1';
  const PROFILE_DEFAULT = {
    name: 'Nor Raffarina Binti Musa',
    school: 'SMK Convent Klang',
    subjects: '',
    classes: ''
  };
  const sections = [
    { key: 'profil', tab: 'Profil Guru', title: 'Pembelajaran, dengan lebih bermakna.', desc: 'Ruang pembelajaran, perancangan dan perkembangan murid.', kicker: 'LAMAN PdP INDIVIDU', stickers: ['apple','book','pencil','bulb'] },
    { key: 'dskp', tab: 'DSKP', title: 'Dokumen Standard Kurikulum dan Pentaksiran', desc: 'Rujukan kurikulum dan pentaksiran bagi setiap subjek.', kicker: 'DOKUMEN KURIKULUM', stickers: ['book','document','folder','link'] },
    { key: 'rpt', tab: 'RPT', title: 'Rancangan Pengajaran Tahunan', desc: 'Perancangan pengajaran tahunan mengikut subjek.', kicker: 'PERANCANGAN TAHUNAN', stickers: ['calendar','checklist','planner','link'] },
    { key: 'rph', tab: 'RPH', title: 'Rancangan Pengajaran Harian', desc: 'Pautan RPH yang disusun mengikut minggu.', kicker: 'PERANCANGAN HARIAN', stickers: ['notebook','calendar','document','cloud'] },
    { key: 'jadual', tab: 'Jadual Kelas', title: 'Jadual Kelas', desc: 'Paparan jadual kelas untuk rujukan dan pembelajaran.', kicker: 'JADUAL PENGAJARAN', stickers: ['calendar','clock','calendarDots','photo'] },
    { key: 'kelas', tab: 'Senarai Kelas & Murid', title: 'Senarai Kelas & Murid', desc: 'Senarai kelas di bawah setiap subjek, dengan pautan murid bagi setiap kelas.', kicker: 'SUBJEK DAN KELAS', stickers: ['stack','people','folder','link'] },
    { key: 'hasil', tab: 'Hasil Kerja Murid', title: 'Hasil Kerja Murid', desc: 'Pautan hasil kerja murid mengikut subjek dan kelas.', kicker: 'HASIL PEMBELAJARAN', stickers: ['folder','photo','pencil','brush'] },
    { key: 'pentaksiran', tab: 'Pentaksiran', title: 'Pentaksiran', desc: 'Rekod dan bahan pentaksiran mengikut subjek dan kelas.', kicker: 'REKOD PEMBELAJARAN', stickers: ['clipboard','rubric','chart','stamp'] }
  ];
  const palettes = ['profil','dskp','rpt','rph','jadual','kelas','hasil','pentaksiran'];
  const stickerArt = {
    apple: '<path d="M51 31c-6-12-1-21 12-25 1 12-3 20-12 25Z" fill="#7cae57" stroke="#fff" stroke-width="8"/><path d="M50 36c-12-11-31-7-34 9-4 17 9 37 23 39 6 1 8-3 12-3s7 4 13 3c15-3 28-22 24-39-4-16-24-20-38-9Z" fill="#ed6262" stroke="#fff" stroke-width="8"/><path d="M50 34c1-7 5-12 12-15" fill="none" stroke="#715044" stroke-width="4" stroke-linecap="round"/>',
    book: '<path d="M12 25c15-8 29-5 38 4v49c-11-9-24-12-38-5V25Z" fill="#fffaf1" stroke="#fff" stroke-width="9"/><path d="M88 25c-15-8-29-5-38 4v49c11-9 24-12 38-5V25Z" fill="#fffaf1" stroke="#fff" stroke-width="9"/><path d="M50 29v49M21 37c9-3 17-2 23 2M21 48c8-3 16-2 23 2M79 37c-9-3-17-2-23 2M79 48c-8-3-16-2-23 2" fill="none" stroke="#7260b6" stroke-width="4" stroke-linecap="round"/>',
    pencil: '<path d="m22 72 11-5 41-44 12 12-42 43-5 11-17-17Z" fill="#f2bd47" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="m69 28 9-10 14 14-10 10M22 72l17 17-18 5 1-22Z" fill="#ee8d69" stroke="#fff" stroke-width="8" stroke-linejoin="round"/><path d="m23 92 13-13" stroke="#65564d" stroke-width="4"/>',
    bulb: '<path d="M50 12c-19 0-31 14-30 31 1 10 7 17 13 23 4 4 5 8 5 14h24c0-6 1-10 5-14 7-7 13-14 13-24 0-17-12-30-30-30Z" fill="#ffd75e" stroke="#fff" stroke-width="9"/><path d="M40 82h20M42 90h16M50 28v22M38 39l9 9M63 39l-9 9" fill="none" stroke="#7e5d2b" stroke-width="4" stroke-linecap="round"/>',
    document: '<path d="M27 13h32l19 19v55H27V13Z" fill="#fffdf8" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="M59 14v20h19M38 47h28M38 58h28M38 69h20" fill="none" stroke="#7869c7" stroke-width="4" stroke-linecap="round"/>',
    folder: '<path d="M12 29c0-5 4-9 9-9h23l9 10h26c5 0 9 4 9 9v34c0 6-4 10-10 10H22c-6 0-10-4-10-10V29Z" fill="#f6c56b" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="M14 40h72" stroke="#d48d3d" stroke-width="4"/>',
    link: '<g transform="rotate(-38 50 50)"><rect x="11" y="39" width="39" height="23" rx="11" fill="none" stroke="#fff" stroke-width="19"/><rect x="11" y="39" width="39" height="23" rx="11" fill="none" stroke="#4a9e9c" stroke-width="8"/><rect x="50" y="39" width="39" height="23" rx="11" fill="none" stroke="#fff" stroke-width="19"/><rect x="50" y="39" width="39" height="23" rx="11" fill="none" stroke="#4a9e9c" stroke-width="8"/></g>',
    calendar: '<rect x="16" y="23" width="68" height="62" rx="9" fill="#fffaf2" stroke="#fff" stroke-width="9"/><path d="M17 40h66" stroke="#71a958" stroke-width="15"/><path d="M33 15v19M67 15v19" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M33 53h8m11 0h8m11 0h8M33 68h8m11 0h8" stroke="#779e5b" stroke-width="5" stroke-linecap="round"/>',
    checklist: '<rect x="22" y="13" width="57" height="74" rx="8" fill="#fffaf4" stroke="#fff" stroke-width="9"/><path d="m31 37 5 5 8-10M31 57l5 5 8-10M51 38h17M51 58h17M31 74h37" fill="none" stroke="#6e9f51" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    planner: '<path d="M18 23h64v61H18z" fill="#d9e6bd" stroke="#fff" stroke-width="9"/><path d="M18 37h64M30 15v18M49 15v18M68 15v18" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M31 51h10m11 0h10m11 0h7M31 67h10m11 0h10" stroke="#638849" stroke-width="4" stroke-linecap="round"/>',
    notebook: '<rect x="25" y="15" width="56" height="72" rx="7" fill="#fff9f1" stroke="#fff" stroke-width="9"/><path d="M24 28h8m-8 14h8m-8 14h8m-8 14h8m5-33h32m-32 13h32m-32 13h23" stroke="#8f69bb" stroke-width="4" stroke-linecap="round"/><path d="M20 20v60" stroke="#70508d" stroke-width="4" stroke-dasharray="2 7" stroke-linecap="round"/>',
    clock: '<circle cx="50" cy="52" r="35" fill="#fffdf9" stroke="#fff" stroke-width="10"/><circle cx="50" cy="52" r="29" fill="none" stroke="#239e9b" stroke-width="4"/><path d="M50 31v23l16 10" fill="none" stroke="#216e70" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="52" r="4" fill="#216e70"/>',
    cloud: '<path d="M30 70h43c13 0 20-9 19-19-1-9-8-15-17-15-4-14-17-22-30-18-10 3-16 12-16 22-11-1-19 5-20 14-1 9 7 16 21 16Z" fill="#fffdf9" stroke="#fff" stroke-width="9"/><path d="M44 57h12m-6-6 6 6-6 6" fill="none" stroke="#8b65bd" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
    calendarDots: '<rect x="15" y="24" width="70" height="60" rx="9" fill="#fffaf4" stroke="#fff" stroke-width="9"/><path d="M16 41h68" stroke="#35aaa5" stroke-width="14"/><path d="M31 16v17m38-17v17" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="34" cy="55" r="3" fill="#21908c"/><circle cx="50" cy="55" r="3" fill="#21908c"/><circle cx="66" cy="55" r="3" fill="#21908c"/><circle cx="34" cy="69" r="3" fill="#21908c"/><circle cx="50" cy="69" r="3" fill="#21908c"/><circle cx="66" cy="69" r="3" fill="#21908c"/>',
    photo: '<rect x="14" y="22" width="72" height="57" rx="8" fill="#fffdf6" stroke="#fff" stroke-width="10"/><circle cx="66" cy="38" r="7" fill="#f0b94d"/><path d="m22 69 20-22 13 13 9-10 16 19H22Z" fill="#65a98f" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>',
    stack: '<path d="m17 37 33-18 34 18-34 18-33-18Z" fill="#f0a0a0" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="m17 51 33 18 34-18M17 65l33 18 34-18" fill="none" stroke="#fff" stroke-width="11" stroke-linejoin="round"/><path d="m17 51 33 18 34-18M17 65l33 18 34-18" fill="none" stroke="#c75f67" stroke-width="4" stroke-linejoin="round"/>',
    people: '<circle cx="50" cy="30" r="13" fill="#ef9b9e" stroke="#fff" stroke-width="8"/><circle cx="24" cy="41" r="10" fill="#f5c278" stroke="#fff" stroke-width="7"/><circle cx="76" cy="41" r="10" fill="#8cbb9d" stroke="#fff" stroke-width="7"/><path d="M26 79c0-15 10-25 24-25s24 10 24 25M7 77c0-12 6-19 17-19m69 19c0-12-6-19-17-19" fill="#c87989" stroke="#fff" stroke-width="9" stroke-linecap="round"/>',
    brush: '<path d="m24 71 39-42 15 14-41 40-17 4 4-16Z" fill="#f2bd47" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="m61 32 9-11c6-7 17-3 13 5l-7 15" fill="#e77d72" stroke="#fff" stroke-width="8" stroke-linejoin="round"/><path d="m20 86 17-4" stroke="#865d39" stroke-width="4"/>',
    clipboard: '<rect x="21" y="21" width="59" height="68" rx="8" fill="#fffaf5" stroke="#fff" stroke-width="9"/><rect x="37" y="12" width="27" height="17" rx="6" fill="#d483b9" stroke="#fff" stroke-width="7"/><path d="m32 48 5 5 8-10m8 5h17m-38 14 5 5 8-10m8 5h17" fill="none" stroke="#955588" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    rubric: '<rect x="16" y="20" width="68" height="66" rx="7" fill="#fffaf5" stroke="#fff" stroke-width="9"/><path d="M16 42h68M16 64h68M39 20v66M62 20v66" stroke="#bb72a6" stroke-width="3"/><path d="m22 32 4 4 7-9m24 31 4 4 7-9" fill="none" stroke="#884978" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    chart: '<path d="M16 83V18" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M16 83h70" stroke="#fff" stroke-width="11" stroke-linecap="round"/><rect x="29" y="56" width="13" height="27" rx="4" fill="#da83b6" stroke="#fff" stroke-width="6"/><rect x="50" y="40" width="13" height="43" rx="4" fill="#b477c8" stroke="#fff" stroke-width="6"/><rect x="71" y="25" width="13" height="58" rx="4" fill="#8367be" stroke="#fff" stroke-width="6"/>',
    stamp: '<path d="m50 12 9 10 14-2 2 14 12 8-7 12 4 14-14 4-8 12-12-8-13 5-5-13-13-7 7-13-4-14 14-4 7-13 12 8 11-3Z" fill="#df98be" stroke="#fff" stroke-width="8" stroke-linejoin="round"/><path d="m36 51 10 10 20-23" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  function stickerSvg(type) { return `<svg class="sticker-art" viewBox="0 0 100 100" aria-hidden="true">${stickerArt[type] || stickerArt.document}</svg>`; }
  const readStored = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
    catch { return {}; }
  };
  let data = readStored();
  let current = 0;
  let toastTimer;
  let editContext = null;
  const card = document.getElementById('carouselCard');
  const detail = document.getElementById('detailSection');
  const tabs = [...document.querySelectorAll('.tab')];
  const dialog = document.getElementById('editDialog');
  const dialogFields = document.getElementById('dialogFields');
  const editForm = document.getElementById('editForm');
  const toastBox = document.getElementById('toast');

  const esc = (value = '') => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const currentSection = () => sections[current];
  const profile = () => ({ ...PROFILE_DEFAULT, ...(data.profile || {}) });
  const saveData = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); return true; }
    catch { showToast('Ruang simpanan pelayar penuh. Cuba gambar yang lebih kecil.'); return false; }
  };
  function showToast(message) {
    toastBox.textContent = message;
    toastBox.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastBox.classList.remove('show'), 2600);
  }
  function schoolVector() {
    return `<svg class="school-vector" viewBox="0 0 420 220" role="img" aria-label="Ilustrasi vektor sekolah"><defs><linearGradient id="schoolFill" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fffdf8"/><stop offset="1" stop-color="#ead9bd"/></linearGradient></defs><path d="M22 196h376" stroke="#9e775b" stroke-width="5" stroke-linecap="round"/><path d="M48 194V101l162-65 163 65v93" fill="url(#schoolFill)" stroke="#916a4c" stroke-width="4"/><path d="M33 104 210 27l177 77" fill="#b87558" stroke="#885843" stroke-width="4" stroke-linejoin="round"/><path d="M62 108h296v86H62z" fill="#fffaf0" stroke="#987858" stroke-width="3"/><path d="M84 120h45v28H84zm69 0h45v28h-45zm72 0h45v28h-45zm70 0h42v28h-42z" fill="#bdd8d0" stroke="#8a7662" stroke-width="2"/><path d="M183 153h54v41h-54z" fill="#d0a77a" stroke="#8a694e" stroke-width="3"/><path d="M75 157h24v37H75zm248 0h24v37h-24z" fill="#d9e7e2" stroke="#8a7662" stroke-width="2"/><rect x="139" y="79" width="143" height="22" rx="4" fill="#fff8ec" stroke="#987858" stroke-width="2"/><text x="210" y="95" text-anchor="middle" font-size="12" font-family="Arial,sans-serif" fill="#664635" font-weight="700">SMK CONVENT KLANG</text><path d="M30 195c8-20 17-27 25-20 7-22 21-23 27 0 12-13 21-5 24 20M310 195c8-24 18-29 28-15 4-24 20-25 26-1 9-16 21-12 26 16" fill="#84a86f" stroke="#668b58" stroke-width="2"/></svg>`;
  }
  function renderCarousel(direction = 'next') {
    const section = currentSection();
    document.body.dataset.theme = section.key;
    document.title = `${section.tab} | Nor Raffarina Binti Musa`;
    const p = profile();
    document.querySelector('.teacher-name').textContent = p.name || PROFILE_DEFAULT.name;
    document.querySelector('.school-name').textContent = (p.school || PROFILE_DEFAULT.school).toUpperCase();
    const visual = section.key === 'profil'
      ? `<div class="hero-visual"><img class="teacher-cutout" src="assets/guru-nor-raffarina.png" alt="Nor Raffarina Binti Musa"></div>`
      : '<div class="hero-visual" aria-hidden="true"></div>';
    card.dataset.direction = direction;
    card.classList.toggle('profile-slide', section.key === 'profil');
    card.classList.remove('slide-in-next', 'slide-in-previous');
    void card.offsetWidth;
    card.classList.add(direction === 'previous' ? 'slide-in-previous' : 'slide-in-next');
    card.innerHTML = `<div class="hero-copy"><span class="hero-kicker">${esc(section.kicker)}</span><h1 class="hero-title">${esc(section.title)}</h1><p class="hero-subtitle">${esc(section.desc)}</p><span class="slide-badge"><span></span>${esc(section.tab)}</span></div>${visual}`;
    const left = sections[(current + sections.length - 1) % sections.length];
    const right = sections[(current + 1) % sections.length];
    const makePeek = item => `<span class="peek-index">${String(sections.indexOf(item) + 1).padStart(2, '0')}</span><strong>${esc(item.tab)}</strong><span class="peek-desc">${esc(item.desc)}</span>`;
    document.getElementById('peekLeft').innerHTML = makePeek(left);
    document.getElementById('peekLeft').dataset.theme = left.key;
    document.getElementById('peekRight').innerHTML = makePeek(right);
    document.getElementById('peekRight').dataset.theme = right.key;
    tabs.forEach((tab, i) => { tab.classList.toggle('active', i === current); if (i === current) tab.setAttribute('aria-current','page'); else tab.removeAttribute('aria-current'); });
    document.getElementById('carouselDots').innerHTML = sections.map((item, i) => `<button type="button" class="carousel-dot ${i === current ? 'active' : ''}" data-slide="${i}" aria-label="Papar ${esc(item.tab)}" ${i === current ? 'aria-current="true"' : ''}></button>`).join('');
    renderDetails();
  }
  const sectionHeading = (title, desc, action = '') => `<div class="section-heading"><div><h2>${esc(title)}</h2><p>${esc(desc)}</p></div>${action}</div>`;
  const note = () => '<p class="surface-note"><span aria-hidden="true">ⓘ</span> Disimpan dalam pelayar ini sahaja</p>';
  const actionButton = (label, action, extra = '') => `<button class="button ${extra}" type="button" data-action="${action}">${label}</button>`;
  function renderDetails() {
    const section = currentSection();
    if (section.key === 'profil') return renderProfile();
    if (section.key === 'dskp' || section.key === 'rpt') return renderDocuments(section.key);
    if (section.key === 'rph') return renderRph();
    if (section.key === 'jadual') return renderSchedule();
    if (['kelas','hasil','pentaksiran'].includes(section.key)) return renderHierarchy(section.key);
  }
  function renderProfile() {
    const p = profile();
    const saved = Boolean(data.profileSaved);
    detail.innerHTML = `${sectionHeading('Profil Guru','Kenali guru anda: latar belakang, peranan di sekolah dan maklumat pengajaran.',actionButton(saved ? '✎ Kemaskini' : '+ Tambah','edit-profile','button-small button-soft'))}<div class="surface"><dl class="profile-rows"><div class="profile-row"><dt>Nama</dt><dd>${esc(p.name || 'Belum dilengkapkan')}</dd></div><div class="profile-row"><dt>Sekolah</dt><dd>${esc(p.school || 'Belum dilengkapkan')}</dd></div><div class="profile-row"><dt>Subjek Diajar</dt><dd>${esc(p.subjects || 'Akan dilengkapkan')}</dd></div><div class="profile-row"><dt>Kelas Diajar</dt><dd>${esc(p.classes || 'Akan dilengkapkan')}</dd></div></dl>${note()}</div>`;
  }
  const docTitle = key => key === 'dskp' ? 'DSKP' : 'RPT';
  const docFull = key => key === 'dskp' ? 'Dokumen Standard Kurikulum dan Pentaksiran' : 'Rancangan Pengajaran Tahunan';
  function renderDocuments(key) {
    const list = data[key] || [];
    const title = docTitle(key);
    const action = actionButton(list.length ? '✎ Kemaskini' : '+ Tambah Subjek',`edit-${key}`,'button-small button-soft');
    const content = list.length ? `<div class="section-list">${list.map((item, i) => `<article class="subject-card"><div class="subject-head"><span>${esc(item.subject || 'Subjek')}</span><div class="subject-tools"><button class="icon-button" data-action="edit-${key}" data-index="${i}" aria-label="Kemaskini ${esc(item.subject || 'subjek')}">✎</button></div></div><div class="subject-body">${item.url ? `<a class="saved-link" href="${esc(validUrl(item.url) || '#')}" target="_blank" rel="noopener">Buka pautan Google Drive ${esc(title)} ↗</a>` : '<div class="empty-state">Pautan belum ditambah.</div>'}</div></article>`).join('')}</div>` : `<div class="empty-state"><strong>Belum ada pautan ${esc(title)}.</strong>Tambah subjek dan pautan Google Drive untuk mula menyusun dokumen.</div>`;
    detail.innerHTML = `${sectionHeading(title,`Urus pautan ${docFull(key)} bagi setiap subjek.`,action)}<div class="surface">${content}${note()}</div>`;
  }
  const weekLink = i => (data.rph || [])[i]?.url || '';
  function renderRph() {
    const weeks = Array.from({length:43}, (_,i) => `<div class="week-row"><span class="week-label">MINGGU ${i+1}</span><input class="text-input week-url" data-week="${i}" type="url" inputmode="url" placeholder="Tampal pautan Google Drive RPH Minggu ${i+1}" value="${esc(weekLink(i))}" aria-label="Pautan Google Drive RPH Minggu ${i+1}"><button class="button button-small button-soft" type="button" data-action="paste-week" data-week="${i}">⎘ Tampal</button></div>`).join('');
    detail.innerHTML = `${sectionHeading('RPH','Urus pautan Rancangan Pengajaran Harian mengikut minggu.')}<div class="surface"><div class="week-list" aria-label="Pautan RPH Minggu 1 hingga 43">${weeks}</div><div class="surface-actions">${actionButton(data.rphSaved ? '✓ Kemaskini' : '✓ Simpan','save-rph','button-solid')}</div>${note()}</div>`;
  }
  function renderSchedule() {
    const img = data.scheduleImage || '';
    const hasImage = Boolean(img);
    detail.innerHTML = `${sectionHeading('Jadual Kelas','Muat naik satu gambar jadual kelas untuk dipaparkan di laman ini.')}<div class="surface"><div class="schedule-layout"><div class="upload-box">${hasImage ? `<img class="schedule-preview" src="${img}" alt="Gambar jadual kelas">` : '<span class="upload-symbol" aria-hidden="true">▧</span><strong>Gambar Jadual Kelas</strong><p>Belum ada gambar jadual dimuat naik.</p>'}<label class="button button-soft" for="scheduleUpload">${hasImage ? '↻ Kemaskini Gambar Jadual' : '↑ Muat Naik Gambar Jadual'}</label><input class="file-input" id="scheduleUpload" type="file" accept="image/*" aria-label="Muat naik gambar jadual kelas"></div><div><div class="empty-state"><strong>Gambar sahaja</strong>Tiada medan subjek atau pautan diperlukan untuk bahagian ini.</div>${hasImage ? `<div class="surface-actions">${actionButton('✕ Buang Gambar','remove-schedule','button-quiet')}</div>` : ''}</div></div>${note()}</div>`;
    document.getElementById('scheduleUpload').addEventListener('change', handleScheduleUpload);
  }
  const hierarchyLabel = key => key === 'kelas' ? 'Senarai Kelas & Murid' : key === 'hasil' ? 'Hasil Kerja Murid' : 'Pentaksiran';
  const hierarchyLinkLabel = key => key === 'kelas' ? 'Pautan Google Drive Senarai Murid' : key === 'hasil' ? 'Pautan Google Drive Hasil Kerja Murid' : 'Pautan Google Drive Pentaksiran';
  function renderHierarchy(key) {
    const items = data[key] || [];
    const content = items.length ? `<div class="section-list">${items.map((subject, i) => `<article class="subject-card"><div class="subject-head"><span>${esc(subject.subject || 'Nama Subjek')}</span><div class="subject-tools"><button class="icon-button" type="button" data-action="edit-hierarchy" data-key="${key}" aria-label="Kemaskini ${esc(subject.subject || 'subjek')}">✎</button></div></div><div class="subject-body">${(subject.classes || []).length ? subject.classes.map(cls => `<div class="class-card"><div class="class-head"><strong>${esc(cls.name || 'Nama Kelas')}</strong></div>${cls.url ? `<div class="field-label">${esc(hierarchyLinkLabel(key))}</div><a class="saved-link" href="${esc(validUrl(cls.url) || '#')}" target="_blank" rel="noopener">Buka pautan Google Drive ↗</a>` : '<div class="empty-state">Pautan kelas belum ditambah.</div>'}</div>`).join('') : '<div class="empty-state">Belum ada kelas di bawah subjek ini.</div>'}</div></article>`).join('')}</div>` : `<div class="empty-state"><strong>Belum ada ${esc(hierarchyLabel(key).toLowerCase())}.</strong>Tambah subjek, kemudian susun kelas dan pautan setiap kelas.</div>`;
    const action = actionButton(items.length ? '✎ Kemaskini' : '+ Tambah Subjek','edit-hierarchy','button-small button-soft');
    detail.innerHTML = `${sectionHeading(hierarchyLabel(key),`Urus kandungan mengikut subjek dan kelas.`,action)}<div class="surface">${content}${note()}</div>`;
  }

  function field(label, name, value = '', placeholder = '', type = 'text') {
    return `<div class="form-field"><label for="field-${name}">${esc(label)}</label><input class="text-input" id="field-${name}" name="${esc(name)}" type="${type}" value="${esc(value)}" placeholder="${esc(placeholder)}" ${type === 'url' ? 'inputmode="url"' : ''}></div>`;
  }
  function renderSubjectForm(key, items = []) {
    const title = docTitle(key);
    const rows = (items.length ? items : [{subject:'',url:''}]).map((item, i) => `<div class="subject-entry" data-entry="${i}">${field('Subjek',`subject-${i}`,item.subject || '','Masukkan nama subjek')}<div class="form-field"><label for="drive-${i}">Pautan Google Drive ${title}</label><div class="link-field"><input class="text-input" id="drive-${i}" name="url-${i}" type="url" value="${esc(item.url || '')}" placeholder="Tampal pautan Google Drive di sini"><button class="button button-small button-soft" type="button" data-action="paste-input" data-target="drive-${i}">⎘ Tampal</button></div></div><button class="icon-button remove-entry" type="button" data-action="remove-entry" aria-label="Buang subjek">×</button></div>`).join('');
    return `<div class="form-stack" data-form-kind="documents" data-key="${key}" data-link-label="${title}">${rows}<button class="button button-soft" type="button" data-action="append-document">+ Tambah Subjek</button></div>`;
  }
  function renderHierarchyForm(key, items = []) {
    const groups = (items.length ? items : [{subject:'',classes:[{name:'',url:''}]}]).map((subject, i) => `<div class="subject-entry hierarchy-entry" data-entry="${i}">${field('Subjek',`subject-${i}`,subject.subject || '','Masukkan nama subjek')}<div class="nested-classes">${(subject.classes?.length ? subject.classes : [{name:'',url:''}]).map((cls,j) => `<div class="class-entry" data-class="${j}">${field('Kelas',`class-${i}-${j}`,cls.name || '','Masukkan nama kelas')}<div class="form-field"><label for="class-url-${i}-${j}">${esc(hierarchyLinkLabel(key))}</label><div class="link-field"><input class="text-input" id="class-url-${i}-${j}" name="class-url-${i}-${j}" type="url" value="${esc(cls.url || '')}" placeholder="Tampal pautan Google Drive di sini"><button class="button button-small button-soft" type="button" data-action="paste-input" data-target="class-url-${i}-${j}">⎘ Tampal</button></div></div><button class="icon-button remove-class" type="button" data-action="remove-class" aria-label="Buang kelas">×</button></div>`).join('')}</div><button class="button button-soft" type="button" data-action="append-class">+ Tambah Kelas</button><button class="icon-button remove-entry" type="button" data-action="remove-entry" aria-label="Buang subjek">×</button></div>`).join('');
    return `<div class="form-stack" data-form-kind="hierarchy" data-key="${key}">${groups}<button class="button button-soft" type="button" data-action="append-subject">+ Tambah Subjek</button></div>`;
  }
  function openEditor(kind, mode = 'edit') {
    editContext = { kind, mode };
    const titles = { profile:'Profil Guru',dskp:'DSKP',rpt:'RPT',kelas:'Senarai Kelas & Murid',hasil:'Hasil Kerja Murid',pentaksiran:'Pentaksiran' };
    document.getElementById('dialogEyebrow').textContent = titles[kind] || kind.toUpperCase();
    document.getElementById('dialogTitle').textContent = mode === 'edit' && ((kind === 'profile' && data.profileSaved) || (Array.isArray(data[kind]) && data[kind].length)) ? 'Kemaskini maklumat' : 'Tambah maklumat';
    if (kind === 'profile') {
      const p = profile();
      dialogFields.innerHTML = `<div class="form-stack">${field('Nama','name',p.name,'Masukkan nama guru')}${field('Sekolah','school',p.school,'Masukkan nama sekolah')}${field('Subjek Diajar','subjects',p.subjects,'Contoh: Subjek 1, Subjek 2')}${field('Kelas Diajar','classes',p.classes,'Contoh: Kelas 1, Kelas 2')}</div>`;
    } else if (kind === 'dskp' || kind === 'rpt') {
      const items = mode === 'edit' ? (data[kind] || []) : [];
      dialogFields.innerHTML = renderSubjectForm(kind, items);
    } else if (['kelas','hasil','pentaksiran'].includes(kind)) {
      const items = mode === 'edit' ? (data[kind] || []) : [];
      dialogFields.innerHTML = renderHierarchyForm(kind, items);
    }
    dialog.showModal();
  }
  function addDocumentRow() {
    const form = dialogFields.querySelector('.form-stack');
    const key = form.dataset.key;
    const i = form.querySelectorAll('.subject-entry').length;
    const item = document.createElement('div');
    item.className = 'subject-entry'; item.dataset.entry = i;
    item.innerHTML = `<div class="form-field">${field('Subjek',`subject-${i}`,'','Masukkan nama subjek')}</div><div class="form-field"><label for="drive-${i}">Pautan Google Drive ${esc(docTitle(key))}</label><div class="link-field"><input class="text-input" id="drive-${i}" name="url-${i}" type="url" placeholder="Tampal pautan Google Drive di sini"><button class="button button-small button-soft" type="button" data-action="paste-input" data-target="drive-${i}">⎘ Tampal</button></div></div><button class="icon-button remove-entry" type="button" data-action="remove-entry" aria-label="Buang subjek">×</button>`;
    form.insertBefore(item, form.querySelector('[data-action="append-document"]'));
  }
  function addHierarchySubject() {
    const key = dialogFields.querySelector('.form-stack').dataset.key;
    const currentItems = [...dialogFields.querySelectorAll('.hierarchy-entry')].map(readHierarchyEntry);
    currentItems.push({subject:'',classes:[{name:'',url:''}]});
    dialogFields.innerHTML = renderHierarchyForm(key, currentItems);
  }
  function readHierarchyEntry(group) {
    const subject = group.querySelector('[name^="subject-"]')?.value.trim() || '';
    const classes = [...group.querySelectorAll('.class-entry')].map(row => ({name:row.querySelector('[name^="class-"]')?.value.trim() || '',url:row.querySelector('[name^="class-url-"]')?.value.trim() || ''}));
    return {subject,classes};
  }
  function addHierarchyClass(group) {
    const groups = [...dialogFields.querySelectorAll('.hierarchy-entry')].map(readHierarchyEntry);
    const index = [...dialogFields.querySelectorAll('.hierarchy-entry')].indexOf(group);
    if (index < 0) return;
    groups[index].classes.push({name:'',url:''});
    const key = dialogFields.querySelector('.form-stack').dataset.key;
    const focused = groups[index].subject;
    dialogFields.innerHTML = renderHierarchyForm(key, groups);
    const subjectInput = [...dialogFields.querySelectorAll('.hierarchy-entry')][index]?.querySelector('[name^="subject-"]');
    if (subjectInput) { subjectInput.focus(); subjectInput.setSelectionRange(focused.length,focused.length); }
  }
  function collectHierarchy() {
    return [...dialogFields.querySelectorAll('.hierarchy-entry')].map(readHierarchyEntry).filter(item => item.subject || item.classes.some(cls => cls.name || cls.url));
  }
  function validUrl(value) {
    if (!value) return '';
    try { const u = new URL(value); return ['drive.google.com','docs.google.com'].includes(u.hostname) ? u.href : ''; }
    catch { return ''; }
  }
  async function pasteInto(input) {
    try {
      const text = await navigator.clipboard.readText();
      if (text) { input.value = text.trim(); input.dispatchEvent(new Event('input',{bubbles:true})); showToast('Pautan ditampal.'); }
      else { input.focus(); showToast('Salin pautan dahulu, kemudian tampal pada ruang ini.'); }
    } catch {
      input.focus();
      showToast('Gunakan Tampal (⌘V atau Ctrl+V) pada ruang pautan.');
    }
  }
  async function handleScheduleUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { showToast('Pilih fail gambar untuk jadual.'); return; }
    try {
      const compressed = await compressImage(file);
      data.scheduleImage = compressed;
      if (saveData()) { showToast('Gambar jadual disimpan pada pelayar ini.'); renderDetails(); }
    } catch { showToast('Gambar tidak dapat diproses. Cuba fail gambar lain.'); }
  }
  function compressImage(file) {
    return new Promise((resolve,reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const scale = Math.min(1, 1800 / Math.max(img.width,img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
          resolve(canvas.toDataURL('image/jpeg',.82));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  editForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!editContext) return;
    const {kind} = editContext;
    if (kind === 'profile') {
      const formData = new FormData(editForm);
      data.profile = Object.fromEntries(['name','school','subjects','classes'].map(key => [key,String(formData.get(key) || '').trim()]));
      data.profileSaved = true;
    } else if (kind === 'dskp' || kind === 'rpt') {
      data[kind] = [...dialogFields.querySelectorAll('.subject-entry')].map(row => ({subject:row.querySelector('[name^="subject-"]')?.value.trim() || '',url:row.querySelector('[name^="url-"]')?.value.trim() || ''})).filter(item => item.subject || item.url);
      for (const item of data[kind]) { if (item.url && !validUrl(item.url)) { showToast('Gunakan pautan Google Drive yang sah.'); return; } }
    } else if (['kelas','hasil','pentaksiran'].includes(kind)) {
      data[kind] = collectHierarchy();
      for (const subject of data[kind]) for (const cls of subject.classes) { if (cls.url && !validUrl(cls.url)) { showToast('Gunakan pautan Google Drive yang sah.'); return; } }
    }
    if (saveData()) { dialog.close(); editContext = null; if (kind === 'profile') renderCarousel(); else renderDetails(); showToast('Maklumat disimpan dalam pelayar ini.'); }
  });
  document.addEventListener('click', event => {
    if (event.target.closest('#dialogFields')) return;
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    if (action === 'edit-profile') openEditor('profile');
    else if (action === 'edit-dskp' || action === 'edit-rpt') openEditor(action.slice(5));
    else if (action === 'edit-hierarchy') openEditor(target.dataset.key || currentSection().key);
    else if (action === 'add-subject') openEditor(currentSection().key,'add');
    else if (action === 'append-document') addDocumentRow();
    else if (action === 'append-subject') addHierarchySubject();
    else if (action === 'append-class') addHierarchyClass(target.closest('.hierarchy-entry'));
    else if (action === 'remove-entry') target.closest('.subject-entry')?.remove();
    else if (action === 'remove-class') {
      const row = target.closest('.class-entry');
      const group = row.closest('.hierarchy-entry');
      if (group.querySelectorAll('.class-entry').length > 1) row.remove(); else row.querySelectorAll('input').forEach(input => input.value = '');
    }
    else if (action === 'paste-input') { const input = document.getElementById(target.dataset.target); if (input) pasteInto(input); }
    else if (action === 'paste-week') { const input = detail.querySelector(`[data-week="${target.dataset.week}"].week-url`); if (input) pasteInto(input); }
    else if (action === 'save-rph') {
      data.rph = [...detail.querySelectorAll('.week-url')].map(input => ({url:input.value.trim()}));
      if (data.rph.some(item => item.url && !validUrl(item.url))) { showToast('Gunakan pautan Google Drive yang sah.'); return; }
      data.rphSaved = true;
      if (saveData()) { showToast('Pautan RPH disimpan dalam pelayar ini.'); renderDetails(); }
    }
    else if (action === 'remove-schedule') { data.scheduleImage = ''; if (saveData()) { renderDetails(); showToast('Gambar jadual dibuang.'); } }
  });
  document.getElementById('mainTabs').addEventListener('click', event => {
    const tab = event.target.closest('[data-slide]');
    if (tab) setSlide(Number(tab.dataset.slide));
  });
  document.getElementById('carouselDots').addEventListener('click', event => {
    const dot = event.target.closest('[data-slide]');
    if (dot) setSlide(Number(dot.dataset.slide));
  });
  function setSlide(index) {
    const direction = index < current ? 'previous' : 'next';
    current = (index + sections.length) % sections.length;
    renderCarousel(direction);
    document.getElementById('mainTabs').classList.remove('open');
    document.getElementById('menuToggle').setAttribute('aria-expanded','false');
    document.getElementById('menuToggle').setAttribute('aria-label','Buka menu');
  }
  document.getElementById('previousSlide').addEventListener('click', () => setSlide(current - 1));
  document.getElementById('nextSlide').addEventListener('click', () => setSlide(current + 1));
  document.getElementById('menuToggle').addEventListener('click', event => {
    const nav = document.getElementById('mainTabs');
    const open = nav.classList.toggle('open');
    event.currentTarget.setAttribute('aria-expanded',String(open));
    event.currentTarget.setAttribute('aria-label',open ? 'Tutup menu' : 'Buka menu');
  });
  document.getElementById('closeDialog').addEventListener('click',() => { dialog.close(); editContext = null; });
  document.getElementById('cancelDialog').addEventListener('click',() => { dialog.close(); editContext = null; });
  dialogFields.addEventListener('click', event => {
    const btn = event.target.closest('[data-action]');
    if (!btn) return;
    if (btn.dataset.action === 'append-document') addDocumentRow();
    if (btn.dataset.action === 'append-subject') addHierarchySubject();
    if (btn.dataset.action === 'append-class') addHierarchyClass(btn.closest('.hierarchy-entry'));
    if (btn.dataset.action === 'remove-entry') btn.closest('.subject-entry')?.remove();
    if (btn.dataset.action === 'remove-class') {
      const row = btn.closest('.class-entry'); const group = row.closest('.hierarchy-entry');
      if (group.querySelectorAll('.class-entry').length > 1) row.remove(); else row.querySelectorAll('input').forEach(input => input.value = '');
    }
    if (btn.dataset.action === 'paste-input') { const input = document.getElementById(btn.dataset.target); if (input) pasteInto(input); }
  });
  let pointerX = null;
  card.addEventListener('pointerdown', event => { pointerX = event.clientX; });
  card.addEventListener('pointerup', event => { if (pointerX === null) return; const delta = event.clientX - pointerX; if (Math.abs(delta) > 65) setSlide(current + (delta < 0 ? 1 : -1)); pointerX = null; });
  card.addEventListener('pointercancel',() => { pointerX = null; });
  document.addEventListener('keydown',event => {
    if (dialog.open || ['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (event.key === 'ArrowLeft') setSlide(current - 1);
    if (event.key === 'ArrowRight') setSlide(current + 1);
  });

  renderCarousel();
})();
