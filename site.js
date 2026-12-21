// ZEKY tanıtım sitesi
// 1) Uygulama ekranları: uygulamanın kendi renkleri ve bileşenleriyle, DEMO verilerle yeniden çizilir.
//    Gerçek veli, çocuk ya da personel adı ve fotoğrafı kullanılmaz (KVKK).
// 2) Okul yolu: portaldaki "Portalda neler var" yolunun yatay ve dikey hâli.
//    ZEKY arabasıyla okula gider, okulda "puf" diye arabadan iner ve yürür, akşam arabasıyla eve döner.
{
const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];
const ik = (ad) => `<i data-lucide="${ad}"></i>`;
const Z = (ad) => `img/zeky/${ad}.webp`;
const SVG_NS = 'http://www.w3.org/2000/svg';
const UST = 76; // üst barın yüksekliği: yatay yol bunun altında sabitlenir

// ── Demo veri ──
const RENK = ['#4A7C59', '#C44569', '#2E5C8A', '#B8860B', '#6B4FB6', '#C77E20', '#2D7A2D', '#0E7490'];
const av = (ad, i = 0, cls = '') => `<span class="av ${cls}" style="background:${RENK[i % RENK.length]}">${ad.split(' ').map(s => s[0]).join('').slice(0, 2)}</span>`;
const SINIF = ['Ada Yılmaz', 'Kerem Aksoy', 'Defne Kaya', 'Mert Öztürk', 'Zeynep Sarı', 'Eymen Tunç', 'Lina Bozkurt', 'Aras Demir'];

// Galeri karelerinde fotoğraf yerine çizim (çocuk yüzü yok)
const SAHNE = [
  ['#BFE3F2', '<rect y="62" width="100" height="38" fill="#8CC56E"/><rect x="44" y="40" width="10" height="30" fill="#7A5A3A"/><circle cx="49" cy="34" r="22" fill="#3F9A49"/><circle cx="80" cy="20" r="9" fill="#F5C400"/>'],
  ['#F7EBDD', '<rect x="20" y="78" width="60" height="10" rx="2" fill="#C9A27A"/>' + [0, 1, 2, 3, 4, 5].map(i => `<rect x="${34 + i * 2.6}" y="${70 - i * 9}" width="${32 - i * 5.2}" height="8" fill="#EE8FB2"/>`).join('')],
  ['#E9F4E4', '<path d="M20 70c10-30 30-40 60-44-6 26-24 44-60 44z" fill="#3AA935"/><path d="M22 70 70 34" stroke="#1F6B2E" stroke-width="3"/><circle cx="78" cy="74" r="8" fill="#B7793A"/><path d="M72 68h12l-2 -5h-8z" fill="#6E4A23"/>'],
  ['#FFF4D6', '<circle cx="30" cy="40" r="12" fill="#E8832A"/><circle cx="55" cy="32" r="10" fill="#2F7FA6"/><circle cx="72" cy="52" r="12" fill="#D94C7F"/><circle cx="44" cy="62" r="10" fill="#3BA55C"/><rect x="10" y="80" width="80" height="6" rx="3" fill="#C9A27A"/>'],
  ['#E2EEF8', '<rect x="14" y="56" width="72" height="26" rx="4" fill="#D9B98C"/><rect x="24" y="38" width="20" height="18" fill="#E8832A"/><rect x="52" y="30" width="24" height="26" fill="#3BA55C"/><circle cx="30" cy="84" r="7" fill="#444"/><circle cx="70" cy="84" r="7" fill="#444"/>'],
  ['#DFF0DA', '<path d="M0 70q25-20 50 0t50 0v30H0z" fill="#8CC56E"/>' + [18, 40, 62, 84].map((x, i) => `<path d="M${x} 66v-16" stroke="#2D7A2D" stroke-width="2"/><circle cx="${x}" cy="${46 - (i % 2) * 4}" r="6" fill="${['#F5C400', '#fff', '#EE8FB2', '#fff'][i]}"/>`).join('')],
  ['#F3E9FF', '<rect x="18" y="22" width="64" height="56" rx="6" fill="#fff" stroke="#B9A6DE" stroke-width="3"/><path d="M28 64l14-16 10 10 8-6 12 12z" fill="#9C84CF"/><circle cx="64" cy="36" r="6" fill="#F5C400"/>'],
  ['#FCE8DA', '<rect x="16" y="30" width="68" height="44" rx="4" fill="#fff"/><path d="M50 30v44" stroke="#E0C9B4" stroke-width="2"/><path d="M24 40h20M24 48h20M24 56h16M56 40h20M56 48h20M56 56h14" stroke="#C9A27A" stroke-width="2"/>'],
  ['#E4F4F1', '<path d="M10 80c20-6 30-30 40-30s20 24 40 30z" fill="#E7C98C"/><path d="M40 60h20l-4 -18h-12z" fill="#D94C7F"/><rect x="47" y="30" width="6" height="12" fill="#7A5A3A"/>']
];
const sahne = (i, extra = '') => `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><rect width="100" height="100" fill="${SAHNE[i % SAHNE.length][0]}"/>${SAHNE[i % SAHNE.length][1]}${extra}</svg>`;

// ── Telefon iskeleti ──
const DURUM = `<div class="a-durum"><span>9:41</span><span>${ik('signal')}${ik('wifi')}${ik('battery-full')}</span></div>`;
const ALT = {
  veli: (aktif) => [['Ana Sayfa', 'house'], ['Mesajlar', 'message-circle'], ['zil'], ['Günlük', 'notebook-pen'], ['Menü', 'layout-grid']],
  ogretmen: () => [['Ana Sayfa', 'house'], ['Yoklama', 'clipboard-check'], ['Gözlem', 'sprout'], ['Mesajlar', 'message-circle'], ['Menü', 'layout-grid']],
  yonetim: () => [['Ana Sayfa', 'house'], ['Onaylar', 'badge-check'], ['Finans', 'wallet'], ['Mesajlar', 'message-circle'], ['Menü', 'layout-grid']]
};
function telefon(govde, { alt = 'veli', aktif = 'Ana Sayfa', tam = false, ek = '', o = 1 } = {}) {
  const bar = tam ? '' : `<div class="a-alt">${ALT[alt]().map(([ad, i]) => ad === 'zil'
    ? `<div><span class="zil">${ik('bell-ring')}</span>Okul Zili</div>`
    : `<div class="${ad === aktif ? 'aktif' : ''}">${ik(i)}${ad}</div>`).join('')}</div>`;
  return `<div class="tel" style="--o:${o}"><div class="tel-ekran"><div class="tel-kesik">${DURUM}<div class="a-govde${tam ? ' tam' : ''}">${govde}</div>${ek}${bar}</div></div></div>`;
}
const ust = (baslik, alt = '', sag = '') => `<div class="a-ust"><span class="geri">${ik('chevron-left')}</span><div><b>${baslik}</b>${alt ? `<small>${alt}</small>` : ''}</div>${sag ? `<span class="sag">${ik(sag)}</span>` : ''}</div>`;

function takvim(ay, ilkGun, gunSayisi, secili, noktalar, alt) {
  const g = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'].map(x => `<i>${x}</i>`).join('');
  let h = '';
  for (let i = 0; i < ilkGun; i++) h += '<span class="bos"></span>';
  for (let d = 1; d <= gunSayisi; d++) {
    const n = noktalar[d];
    h += `<span class="${d === secili ? 'secili ' : ''}${n ? 'n' : ''}" ${n ? `style="--dc:${n}"` : ''}>${d}</span>`;
  }
  return `<div class="takvim"><div class="t-ust">${ay}<span>${ik('chevron-left')} ${ik('chevron-right')}</span></div><div class="g">${g}${h}</div><div class="t-alt">${alt}</div></div>`;
}
const ARALIK = { 4: '#C44569', 11: '#2D7A2D', 18: '#2E5C8A', 21: '#2D7A2D', 24: '#B8860B', 31: '#6B4FB6' };

// ── Ekranlar (veli · öğretmen · yönetim) ──
const EKRANLAR = [
  { rol: 'veli', ad: 'Ana sayfa', zeky: 'karsilama', yazi: 'Çocuğun günü, aylık takvim ve yıldızladığınız kısayollar tek ekranda. Dokunulan gün büyür, o günün etkinliği altta yazar.',
    html: () => telefon(`
      <div class="a-ust" style="margin-top:2px">${av('Selin Yılmaz', 1)}<div><small style="font-size:10px">Günaydın</small><b style="color:#2D2D2D">Selin Yılmaz</b></div><span class="sag">${ik('bell')}<i></i></span></div>
      <div class="cocuk"><div class="ust-s"><span class="foto">A</span><div><small>ÇOCUĞUM</small><b>Ada Yılmaz</b><span>Lavanta Sınıfı · 4 yaş</span></div></div>
        <div class="ckg"><div><b>Hepsini</b><span>Öğle yemeği</span></div><div><b>1 sa 10 dk</b><span>Uyku</span></div><div><b>Neşeli</b><span>Ruh hâli</span></div></div></div>
      ${takvim('Aralık 2026', 1, 31, 21, ARALIK, `${ik('trees')}<span><b>Bugün</b> orman günü: yağmurluk ve yedek çorap</span>`)}
      <div class="a-baslik">Hızlı işlemler <a>Tümü</a></div>
      <div class="hizli">${[['Galeri', 'images', 'pembe'], ['Yemek', 'utensils', 'turuncu'], ['Randevu', 'calendar-clock', 'mavi'], ['İzin', 'calendar-x', 'mor'], ['Ödemeler', 'wallet', 'yesil']].map(([a, i, c]) => `<div><span class="ik ${c}">${ik(i)}</span>${a}</div>`).join('')}</div>`) },
  { rol: 'veli', ad: 'Okul zili ve teslim', zeky: 'zil', yazi: 'Almaya gelirken zile dokunursunuz; sınıfa haber gider, çocuğunuz hazırlanır. Teslim edilince bildirim gelir.',
    html: () => telefon(`
      ${ust('Okul Zili', 'Lavanta Sınıfı · Ada Yılmaz')}
      <div class="cocuk"><div class="ust-s"><span class="foto">A</span><div><small>ÇOCUĞUM</small><b>Ada Yılmaz</b><span>Bugün okulda · 08:41'de geldi</span></div></div>
        <div class="serit zil"><span class="ik">${ik('bell-ring')}</span><div><b>Zil çalındı</b>Ada hazırlanıyor</div><span class="sayac">02:14</span></div></div>
      <div class="satir"><span class="ik mavi">${ik('car')}</span><div class="m"><b>Okul Yolu</b><span>Araba · trafik akıcı</span></div><span class="deger" style="color:#15803D">20 dk</span></div>
      <div class="satir"><span class="ik sari">${ik('cloud-sun')}</span><div class="m"><b>12° parçalı bulutlu</b><span>Montunu ve beresini unutmayın</span></div></div>
      <div class="a-baslik">Bugün teslim alabilecekler</div>
      <div class="satir">${av('Selin Yılmaz', 1)}<div class="m"><b>Selin Yılmaz</b><span>Anne</span></div>${ik('badge-check')}</div>
      <div class="satir">${av('Hasan Yılmaz', 2)}<div class="m"><b>Hasan Yılmaz</b><span>Dede · onaylı</span></div>${ik('badge-check')}</div>`, { aktif: '' }) },
  { rol: 'veli', ad: 'Günlük', zeky: 'asci', yazi: 'Yemek, uyku ve ruh hâli; öğretmenin günün nasıl geçtiğini anlatan notu. Ay sonunda aylık özet hazır.',
    html: () => telefon(`
      ${ust('Günlük', 'Pazartesi, 21 Aralık', 'calendar')}
      <div class="istat"><div class="pembe">${ik('utensils')}<b>Hepsini</b><span>yedi</span></div><div class="mor">${ik('moon')}<b>1 sa 10 dk</b><span>uyudu</span></div><div style="background:#D4F5D4;color:#2D7A2D">${ik('smile')}<b>Neşeli</b><span>ruh hâli</span></div></div>
      <div class="cizgi-zaman">
        <div><time>08:41</time><b>Okula geldi</b><span>Danışma girişi onaylandı</span></div>
        <div style="--nk:#B8860B"><time>08:30</time><b>Kahvaltı</b><span>Peynir, zeytin, tam buğday ekmeği</span></div>
        <div style="--nk:#2D7A2D"><time>10:00</time><b>Neşe Ormanı</b><span>Bilge Ağaç'ın altında yaprak toplama</span></div>
        <div style="--nk:#C44569"><time>12:05</time><b>Öğle yemeği</b><span>Mercimek çorbası, sebzeli bulgur</span></div>
      </div>
      <div class="a-kart" style="font-size:11px">${ik('message-square-quote').replace('<i', '<i style="width:14px;height:14px;color:#4A7C59;float:left;margin:1px 6px 0 0"')}Bugün yaprakları büyükten küçüğe sıraladı ve arkadaşına yardım etti. — <b>Merve Öğretmen</b></div>`, { aktif: 'Günlük' }) },
  { rol: 'veli', ad: 'Galeri', zeky: 'kamera', yazi: 'Yalnız kendi çocuğunuzun fotoğrafları ve haftalık anı videosu. Fotoğraflar yönetim onayından geçer; indirme ilerlemesi görünür.',
    html: () => telefon(`
      ${ust('Galeri', 'Lavanta Sınıfı', 'download')}
      <div class="ani"><svg class="arka" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice"><rect width="200" height="120" fill="#5E9C63"/><circle cx="160" cy="30" r="40" fill="#7CB97C"/><path d="M0 95q50-30 100 0t100 0v25H0z" fill="#2D5E3E"/></svg><span class="oynat">${ik('play')}</span><b>Haftanın anı videosu</b><span>14–18 Aralık · 1 dk 12 sn</span></div>
      <div class="eylem"><span>${ik('heart')} Beğen</span><span>${ik('download')} İndir</span><span>${ik('share-2')} Paylaş</span></div>
      <div class="a-baslik" style="margin-top:4px">Bu hafta <a>38 fotoğraf</a></div>
      <div class="izgara">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<div class="${i === 4 ? 'v' : ''}">${sahne(i)}</div>`).join('')}</div>`, { aktif: '' }) },
  { rol: 'veli', ad: 'Gelişim', zeky: 'materyal', yazi: 'Montessori alanlarında alınan sunumlar ve aşamalar; değerler, İngilizce ve orman becerileri. Dönem sonunda gelişim raporu.',
    html: () => telefon(`
      ${ust('Gelişim', 'Ada Yılmaz · 2026–2027', 'file-chart-column')}
      <div class="ozet-kutu"><small>Bu dönem alınan sunum</small><b>46</b><div class="ilerleme"><i style="width:62%"></i></div></div>
      ${[['Pratik yaşam', 'hand-heart', 'pembe', 78, 'T'], ['Duyusal', 'shapes', 'turuncu', 64, 'U'], ['Matematik', 'calculator', 'mavi', 40, 'S'], ['Dil', 'book-a', 'mor', 52, 'T'], ['Kültür ve doğa', 'globe-2', 'yesil', 35, 'S']].map(([a, i, c, y, s]) => `
        <div class="satir"><span class="ik ${c}">${ik(i)}</span><div class="m"><b>${a}</b><div class="ilerleme"><i style="width:${y}%"></i></div></div><span class="stu">${['S', 'T', 'U'].map(x => `<span class="${x === s ? 'on' : ''}">${x}</span>`).join('')}</span></div>`).join('')}
      <div class="satir"><span class="ik sari">${ik('trees')}</span><div class="m"><b>Orman becerisi rozeti</b><span>Ateş güvenliği · Kasım</span></div>${ik('award')}</div>`, { aktif: '' }) },
  { rol: 'veli', ad: 'EGP: blog, podcast, Kitap Kulübü', zeky: 'podcast', yazi: 'Ebeveyn Geliştirme Programı: ayın önerileri, okulun sitelerindeki yazılar ve podcast. Bölümler ekran kapalıyken de çalar.',
    html: () => telefon(`
      ${ust('Ebeveyn Geliştirme Programı', 'Ayın önerileri · Aralık')}
      <div class="buyuk-oneri"><div class="resim"><svg viewBox="0 0 200 118" preserveAspectRatio="xMidYMid slice"><rect width="200" height="118" fill="#F2B33D"/><circle cx="150" cy="40" r="60" fill="#E8832A" opacity=".55"/><rect x="24" y="30" width="58" height="58" rx="12" fill="#1E4A33"/><path d="M44 46v26M53 40v38M62 50v18" stroke="#F9E5A0" stroke-width="5" stroke-linecap="round"/></svg></div>
        <div class="yazi"><small>PODCAST · 12 DK</small><b>Kelime sayısı değil, karşılıklı konuşma</b><div class="dug"><span>${ik('heart')} Beğen</span><span>${ik('bookmark')} Kaydet</span><span>${ik('share-2')} Paylaş</span></div></div></div>
      <div class="a-baslik">Blog yazıları <a>Tümü</a></div>
      <div class="kucuk-sira">${[['#CFE7BD', 'Banyoda bağımsızlık', 'Evde Montessori'], ['#F7E1C7', '1–3 yaşta kitap seçmek', 'Tuzla Kreş'], ['#DCEBF7', 'Yeni yıl oyuncakları', 'Montessori Okulu']].map(([r, b, s], i) => `<div><div class="r">${sahne(i + 5)}</div><b>${b}</b><span>${s}</span></div>`).join('')}</div>
      `,
      { aktif: '', ek: `<div class="calar"><span class="k"></span><div style="flex:1;min-width:0"><b>Çocuğu İzle Podcast</b><span>4:12 / 12:30</span><div class="ilerleme"><i style="width:34%"></i></div></div><span class="p">${ik('pause')}</span></div>` }) },
  { rol: 'veli', ad: 'Mesajlar', zeky: 'mesaj', yazi: 'Öğretmenle uygulama içinde yazışma; telefon numarası paylaşılmaz. Fotoğraf ve sesli not gönderilebilir.',
    html: () => telefon(`
      <div class="a-ust"><span class="geri">${ik('chevron-left')}</span>${av('Merve Öğretmen', 0)}<div><b style="color:#2D2D2D">Merve Öğretmen</b><small>Lavanta Sınıfı · çevrimiçi</small></div></div>
      <div class="sohbet">
        <div class="gun-ayrac">Bugün</div>
        <div class="b">Günaydın, Ada bu sabah biraz uykulu kalktı. Gün içinde nasıl olduğunu yazabilir misiniz?<time>08:52 ✓✓</time></div>
        <div class="o">Günaydın Selin Hanım, tabii. Kahvaltısını güzelce yaptı, şimdi ormana hazırlanıyoruz.<time>09:05</time></div>
        <div class="o foto-m">${sahne(0).replace('<svg', '<svg')}<time>10:40</time></div>
        <div class="o">Bilge Ağaç'ın yanında yaprak topladık, çok keyifliydi.<time>10:41</time></div>
        <div class="b">Ne güzel, teşekkür ederim!<time>10:45 ✓✓</time></div>
      </div>`, { aktif: 'Mesajlar', ek: `<div class="yaz" style="bottom:66px"><div>Mesaj yazın…</div><span>${ik('send')}</span></div>` }) },
  { rol: 'veli', ad: 'Ödemelerim', zeky: 'hesap', yazi: 'Hangi ayın ödendiği, ödeme bildirimi, sözleşme ve faturalar. Tutarlar göz simgesine basana kadar gizli kalır.',
    html: () => telefon(`
      ${ust('Ödemelerim', '2026–2027 eğitim yılı', 'eye')}
      <div class="ozet-kutu"><small>Ödenen aylar</small><b>4 / 10 ay</b><div class="ilerleme"><i style="width:40%"></i></div></div>
      ${['Eylül', 'Ekim', 'Kasım', 'Aralık'].map(a => `<div class="ay-kart">${ik('circle-check')}${a}<em>Ödendi</em></div>`).join('')}
      <div class="ay-kart">${ik('circle')}Ocak<em class="gizli">₺ ••••</em></div>
      <div class="ay-kart">${ik('circle')}Şubat<em class="gizli">₺ ••••</em></div>
      <div class="a-baslik">Belgelerim</div>
      <div class="satir"><span class="ik yesil">${ik('file-text')}</span><div class="m"><b>Sözleşme ve ödeme planı</b><span>Okulun paylaştığı kopya</span></div>${ik('chevron-right')}</div>`, { aktif: '' }) },
  { rol: 'veli', ad: 'Haftayı değerlendirelim', zeky: 'degerlendirme', yazi: 'Her cuma akşamı açılan kısa form: haftayı velinin gözünden görmek için. Sonuçlar sınıfları karşılaştıran raporda.',
    html: () => telefon(`
      ${ust('ZEKY ile haftayı değerlendirelim', '14–18 Aralık haftası')}
      <div class="form-s"><b>Ada bu hafta okula nasıl gitti?</b><div class="yuzler">${['frown', 'meh', 'smile', 'laugh'].map((x, i) => `<span class="${i === 3 ? 'on' : ''}">${ik(x)}</span>`).join('')}</div></div>
      <div class="form-s"><b>Öğretmenden haftalık bilgi aldınız mı?</b><div class="secenek"><span class="on">Evet, düzenli</span><span>Kısmen</span><span>Hayır</span></div></div>
      <div class="form-s"><b>Bu hafta en çok neyi beğendiniz?</b><div class="secenek"><span class="on">Orman günü</span><span>Galeri</span><span class="on">Günlük notları</span><span>Etkinlik</span></div></div>
      <div class="form-s"><b>Eklemek istedikleriniz</b><div style="font-size:10.5px;color:#8E8E93;border:1px solid #E5E5EA;border-radius:9px;padding:8px">Orman günlerinin fotoğrafları çok güzel…</div></div>`,
      { tam: true, ek: `<img class="zeky-kose" style="bottom:58px" src="${Z('degerlendirme')}" alt=""><div class="alt-dug">Gönder</div>` }) },
  { rol: 'ogretmen', ad: 'Öğretmen ana sayfası', zeky: 'ogretmen', yazi: 'Sınıfın günü, takvimde okul etkinlikleri, veli randevuları ve sınıftaki doğum günleri; yıldızlı kısayollar.',
    html: () => telefon(`
      <div class="a-ust" style="margin-top:2px">${av('Merve Öğretmen', 0)}<div><small style="font-size:10px">Günaydın</small><b style="color:#2D2D2D">Merve Öğretmen</b></div><span class="sag">${ik('bell')}<i></i></span></div>
      <div class="sayi-iz"><div><small>${ik('users')}Lavanta</small><b>18 / 20</b><span>okulda</span></div><div><small>${ik('calendar-clock')}Randevu</small><b>2</b><span>bugün</span></div></div>
      ${takvim('Aralık 2026', 1, 31, 21, { ...ARALIK, 23: '#C44569' }, `${ik('cake')}<span><b>23 Aralık</b> Kerem 5 yaşında</span>`)}
      <div class="a-baslik">Kısayollar <a>Tümü</a></div>
      <div class="hizli">${[['Yoklama', 'clipboard-check', 'yesil'], ['Gözlem', 'sprout', 'turuncu'], ['Galeri', 'camera', 'pembe'], ['Günlük', 'notebook-pen', 'sari'], ['Çıkış', 'door-open', 'mavi']].map(([a, i, c]) => `<div><span class="ik ${c}">${ik(i)}</span>${a}</div>`).join('')}</div>`, { alt: 'ogretmen' }) },
  { rol: 'ogretmen', ad: 'Yoklama', zeky: 'takvim', yazi: 'Yoklama birkaç dokunuşla alınır. Gelmeyen çocuğun velisine haber gider; veli bildirimden izin bildirebilir.',
    html: () => telefon(`
      ${ust('Yoklama', 'Lavanta Sınıfı · 21 Aralık', 'search')}
      <div class="sayi-iz"><div><small>${ik('check')}Geldi</small><b style="color:#2D7A2D">18</b></div><div><small>${ik('x')}Gelmedi</small><b style="color:#C44569">1</b><span>1 izinli</span></div></div>
      <div class="liste-y">${SINIF.map((ad, i) => {
        const d = i === 3 ? 'yok' : i === 6 ? 'izin' : 'var';
        return `<div>${av(ad, i)}${ad}<span class="d"><span class="${d === 'var' ? 'var' : ''}">${ik('check')}</span><span class="${d === 'yok' ? 'yok' : ''}">${ik('x')}</span><span class="${d === 'izin' ? 'izin' : ''}">${ik('calendar-x')}</span></span></div>`;
      }).join('')}</div>`, { alt: 'ogretmen', aktif: 'Yoklama' }) },
  { rol: 'ogretmen', ad: 'Hızlı gözlem', zeky: 'orman', yazi: 'Çocukları seçer, alanı ve kazanımı işaretler, fotoğraf eklersiniz. Gözlem veliye günlükte, gelişim ekranında görünür.',
    html: () => telefon(`
      ${ust('Hızlı gözlem', 'Neşe Ormanı · 10:20')}
      <div class="cip-s">${SINIF.slice(0, 4).map((ad, i) => `<span class="${i < 2 ? 'on' : ''}">${av(ad, i)}${ad.split(' ')[0]}</span>`).join('')}</div>
      <div class="form-s"><b>Alan</b><div class="secenek"><span>Pratik yaşam</span><span>Duyusal</span><span class="on">Orman becerisi</span><span>Değerler</span></div></div>
      <div class="form-s"><b>Kazanım</b>
        ${[['Doğadaki nesneleri büyüklüğüne göre sıralar', 1], ['Ormanda güvenlik kurallarına uyar', 1], ['Arkadaşıyla iş birliği yapar', 0]].map(([k, o]) => `<div style="display:flex;gap:7px;align-items:center;font-size:10.5px;margin:5px 0"><span style="width:16px;height:16px;border-radius:5px;display:grid;place-items:center;${o ? 'background:#2D5E3E;color:#fff' : 'border:1.5px solid #C9D3CC'}">${o ? '✓' : ''}</span>${k}</div>`).join('')}</div>
      <div class="form-s"><b>Fotoğraf</b><div class="foto-ekle"><div>${sahne(2)}</div><div>${sahne(5)}</div><div class="ekle">${ik('camera')}</div></div></div>`,
      { tam: true, ek: `<img class="zeky-kose" style="bottom:58px" src="${Z('orman')}" alt=""><div class="alt-dug">Kaydet ve günlüğe ekle</div>` }) },
  { rol: 'yonetim', ad: 'Yönetim özeti', zeky: 'yonetici', yazi: 'Okulda kaç çocuk var, kim gelmedi, onay bekleyen ne var: izin, ödeme bildirimi, fotoğraf ve diğer talepler bir arada.',
    html: () => telefon(`
      <div class="a-ust" style="margin-top:2px">${av('Okul Müdürü', 4)}<div><small style="font-size:10px">Bugün, 21 Aralık</small><b style="color:#2D2D2D">Yönetim</b></div><span class="sag">${ik('bell')}<i></i></span></div>
      <div class="sayi-iz">
        <div><small>${ik('school')}Okulda</small><b>52</b><span>58 öğrenciden</span></div>
        <div><small>${ik('user-x')}Gelmedi</small><b style="color:#C44569">4</b><span>2 izinli</span></div>
        <div><small>${ik('badge-check')}Onay bekliyor</small><b style="color:#B8860B">7</b><span>3 fotoğraf · 2 izin</span></div>
        <div><small>${ik('id-card')}Personel</small><b>14 / 15</b><span>QR ile girdi</span></div></div>
      <div class="a-baslik">Onay merkezi <a>Tümü</a></div>
      ${[['images', 'pembe', 'Galeri: 12 fotoğraf', 'Lavanta · fotoğraf izinleri kontrol edildi'], ['calendar-x', 'mor', 'İzin talebi', 'Defne Kaya · 22–23 Aralık'], ['receipt', 'yesil', 'Ödeme bildirimi', 'Aralık · dekont eklendi']].map(([i, c, b, s]) => `<div class="satir"><span class="ik ${c}">${ik(i)}</span><div class="m"><b>${b}</b><span>${s}</span></div>${ik('chevron-right')}</div>`).join('')}`, { alt: 'yonetim' }) },
  { rol: 'yonetim', ad: 'Finans', zeky: 'hesap', yazi: 'Ödeme planları, tahsilat, gider ve fatura. Aylık tahsilat ve geciken ödemeler tek bakışta.',
    html: () => telefon(`
      ${ust('Finans', '2026–2027 eğitim yılı', 'filter')}
      <div class="ozet-kutu"><small>Aralık tahsilatı (örnek)</small><b>%86</b><div class="ilerleme"><i style="width:86%"></i></div></div>
      <div class="a-kart"><div style="font-size:11px;font-weight:700;margin-bottom:4px">Aylık tahsilat oranı</div>
        <div class="cubuk">${[['Eyl', 98], ['Eki', 95], ['Kas', 93], ['Ara', 86]].map(([a, y], i) => `<div><i class="${i === 3 ? 'son' : ''}" style="height:${y * .8}%"></i>${a}</div>`).join('')}</div></div>
      <div class="a-baslik">Geciken ödemeler <a>3 aile</a></div>
      ${['Aile 1 · Kasım', 'Aile 2 · Aralık', 'Aile 3 · Aralık'].map((a, i) => `<div class="satir"><span class="ik sari">${ik('clock')}</span><div class="m"><b>${a}</b><span>Hatırlatma gönderildi</span></div><em style="font-style:normal;font-size:10px;font-weight:700;color:#B8860B">${4 + i * 3} gün</em></div>`).join('')}`, { alt: 'yonetim', aktif: 'Finans' }) },
  { rol: 'yonetim', ad: 'Duyuru ve okunma', zeky: 'megafon', yazi: 'Okula ya da sınıfa duyuru; kimin okuduğu görünür. Anketler ve veli memnuniyeti raporu da burada.',
    html: () => telefon(`
      ${ust('Duyurular', 'Tüm okul · 58 aile', 'plus')}
      <div class="a-kart"><div style="display:flex;gap:9px;align-items:center"><span class="ik pembe" style="width:34px;height:34px;border-radius:10px;display:grid;place-items:center">${ik('party-popper')}</span><div><b style="font-size:12px">Yeni yıl şenliği</b><div style="font-size:10px;color:#8E8E93">31 Aralık · 15:00 · okul bahçesi</div></div></div>
        <div style="font-size:10.5px;margin:8px 0">Çocuklarımızla birlikte yeni yıla merhaba diyoruz. Katılım durumunuzu uygulamadan bildirin.</div>
        <div style="display:flex;justify-content:space-between;font-size:10px;font-weight:700"><span>Okundu 49 / 58</span><span style="color:#4A7C59">%84</span></div><div class="ilerleme"><i style="width:84%"></i></div>
        <div style="display:flex;gap:6px;margin-top:8px;font-size:10px"><span class="cip-app" style="font-size:10px;padding:3px 9px">${ik('check')}Katılıyor 41</span><span class="cip-app" style="font-size:10px;padding:3px 9px">Katılamıyor 3</span></div></div>
      <div class="a-baslik">Önceki duyurular</div>
      ${[['trees', 'yesil', 'Orman günü kıyafetleri', 'Okundu %96'], ['utensils', 'turuncu', 'Ocak yemek listesi', 'Okundu %91'], ['book-open', 'sari', 'Kitap Kulübü buluşması', 'Okundu %78']].map(([i, c, b, s]) => `<div class="satir"><span class="ik ${c}">${ik(i)}</span><div class="m"><b>${b}</b><span>${s}</span></div></div>`).join('')}`, { alt: 'yonetim' }) }
];

// ── Okul yolu durakları (yatay ve dikey aynı listeyi kullanır) ──
// Akış: evden çıkış (araba) → okul kapısı (puf, ZEKY iner) → okulda bir gün (yürür) →
// okul zili, okul binasından çıkış (puf, arabaya biner) → eve dönüş yolu → evde akşam.
const OKUL_SVG = $('#okulSvg')?.content.querySelector('svg')?.innerHTML || '';
const EV_SVG = `<ellipse cx="140" cy="222" rx="118" ry="7" fill="rgba(23,38,29,.10)"/>
<path d="M30 216c-2-20 4-34 12-48 8 14 14 28 12 48Z" fill="#3F9A49" stroke="#17261D" stroke-width="3" stroke-linejoin="round"/>
<rect x="66" y="96" width="148" height="112" rx="4" fill="#FFF6E3" stroke="#17261D" stroke-width="4"/>
<path d="M48 104 140 34l92 70Z" fill="#E8832A" stroke="#17261D" stroke-width="4" stroke-linejoin="round"/>
<rect x="182" y="46" width="18" height="34" fill="#C9653A" stroke="#17261D" stroke-width="4"/>
<rect x="84" y="118" width="34" height="30" rx="3" fill="#F9E5A0" stroke="#17261D" stroke-width="4"/><path d="M101 118v30M84 133h34" stroke="#17261D" stroke-width="3"/>
<rect x="162" y="118" width="34" height="30" rx="3" fill="#F9E5A0" stroke="#17261D" stroke-width="4"/><path d="M179 118v30M162 133h34" stroke="#17261D" stroke-width="3"/>
<rect x="122" y="148" width="36" height="60" rx="3" fill="#2F7FA6" stroke="#17261D" stroke-width="4"/><circle cx="150" cy="180" r="2.6" fill="#fff"/>
<circle cx="140" cy="76" r="9" fill="#fff" stroke="#17261D" stroke-width="3"/>
<path d="M120 208h40l12 12h-64Z" fill="#E7C98C" stroke="#17261D" stroke-width="3" stroke-linejoin="round"/>`;
const BINA = {
  okul: { svg: () => OKUL_SVG, kapi: 204, tabela: 'Okul' },
  ev: { svg: () => EV_SVG, kapi: 218, tabela: 'Ev' }
};
const DURAKLAR = [
  { yol: 'okul', bina: 'ev', saat: '07:45', ne: 'Sabah, evden çıkmadan', ad: 'Bugün ne giysin?', zeky: 'semsiye', yazi: 'ZEKY okul saatlerinin havasına bakar, ne giyileceğini söyler. Orman günü yağmur varsa yağmurluk ve yedek çorap unutulmaz.', cip: `${ik('cloud-rain')}<b>12°</b> yağmurluk + yedek çorap` },
  { yol: 'okul', saat: '08:10', ikon: 'route', ne: 'Yolda', ad: 'Okul Yolu', yazi: 'Bulunduğunuz yerden okula kaç dakika sürer: arabayla, yürüyerek ya da otobüsle, o anki trafikle.', cip: `${ik('car')}<b>20 dk</b> trafik akıcı` },
  { yol: 'okul', saat: '08:35', ikon: 'send', ne: 'Okula yaklaşırken', ad: 'Yola çıktık, geliyoruz', zeky: 'davet', yazi: 'Sabah "yola çıktık" dersiniz; danışma sizi bekler, giriş onaylanınca bildirim gelir.', cip: `${ik('circle-check')}<b>08:41</b> giriş onaylandı` },
  { yol: 'okul', bina: 'okul', giris: true, saat: '08:45', ne: 'Okul kapısında', ad: 'Günaydın!', zeky: 'karsilama', yazi: 'Okulun ve sınıfın duyuruları, randevular ve mesajlar. Yeni duyuru gelince bildirim alırsınız.' },
  { yol: 'gun', saat: '09:15', ikon: 'clipboard-check', ne: 'Sınıfta', ad: 'Yoklama', zeky: 'ogretmen', yazi: 'Öğretmen yoklamayı alır. Gelmeyen çocuğun velisine haber gider; veli bildirimden izin bildirebilir.', cip: `${ik('users')}<b>18/20</b> Lavanta okulda` },
  { yol: 'gun', saat: '10:00', ikon: 'trees', ne: 'Ormanda', ad: 'Orman okulu', zeky: 'orman', yazi: 'Orman günleri, yapılan çalışmalar ve kazanılan orman beceri rozetleri gelişim ekranına işlenir.' },
  { yol: 'gun', saat: '11:00', ikon: 'sprout', ne: 'Sınıfta', ad: 'Gelişim takibi', zeky: 'materyal', yazi: 'Montessori alanlarında alınan sunumlar ve aşamalar; değerler, İngilizce ve branş dersleri.' },
  { yol: 'gun', saat: '12:05', ikon: 'utensils', ne: 'Öğle yemeği', ad: 'Yemek, uyku, günlük', zeky: 'asci', yazi: 'Ne yedi, ne kadar uyudu, günü nasıl geçti. Ayın yemek listesi de günü gününe uygulamada.', cip: `${ik('soup')}<b>Hepsini</b> yedi` },
  { yol: 'gun', saat: '14:30', ikon: 'camera', ne: 'Gün boyu', ad: 'Galeri', zeky: 'kamera', yazi: 'Yalnız kendi çocuğunuzun fotoğrafları ve haftalık anı videoları. Fotoğraf izni olmayan çocuk yayınlanmaz.' },
  { yol: 'gun', saat: '15:30', ikon: 'calendar-clock', ne: 'Öğleden sonra', ad: 'Randevu', zeky: 'randevu', yazi: 'Öğretmen, rehberlik ya da yönetimle randevu; görüşmeden sonra notlar uygulamada.' },
  { yol: 'gun', bina: 'okul', cikis: true, saat: '16:45', ne: 'Almaya gelince', ad: 'Okul zili ve teslim', zeky: 'zil', yazi: 'Zile dokunursunuz; sınıfa haber gider, çocuğunuz hazırlanır. Okul kapısında teslim edilince bildirim gelir.', cip: `${ik('bell-ring')}<b>02:14</b> hazırlanıyor`, amber: true },
  { yol: 'veli', saat: '17:10', ikon: 'headphones', ne: 'Eve dönerken', ad: 'Yolda dinlemelik', zeky: 'podcast', yazi: 'Ebeveyn Geliştirme Programı: Çocuğu İzle ve Evde Montessori podcast bölümleri, blog yazıları ve Kitap Kulübü.', cip: `${ik('headphones')}<b>12 dk</b> yeni bölüm` },
  { yol: 'veli', bina: 'ev', saat: '19:00', ne: 'Akşam, evde', ad: 'Günün özeti ve hafta', zeky: 'degerlendirme', yazi: 'Günlüğe ve galeriye birlikte bakarsınız. Cuma akşamı haftayı değerlendirme formu açılır; ödemeler ve belgeler de uygulamada.', cip: `${ik('heart-handshake')}<b>Cuma 19:00</b> form açıldı` }
];
const YOL_ADI = { okul: 'OKUL YOLU', gun: 'OKULDA BİR GÜN', veli: 'EVE DÖNÜŞ' };
const YOL_RENK = { okul: ['#3A4A40', '#fff'], gun: ['#E7C98C', '#5A3E0E'], veli: ['#3A4A40', '#fff'] };
const binaSvg = (b, cls = '') => `<svg class="${cls}" viewBox="0 0 280 230" aria-hidden="true">${BINA[b].svg()}</svg>`;

function egriYolu(p) {
  if (!p.length) return '';
  let d = `M${p[0].x.toFixed(1)},${p[0].y.toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    d += ` C${(p1.x + (p2.x - p0.x) / 6).toFixed(1)},${(p1.y + (p2.y - p0.y) / 6).toFixed(1)} ${(p2.x - (p3.x - p1.x) / 6).toFixed(1)},${(p2.y - (p3.y - p1.y) / 6).toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return d;
}
function kivrim(p, genlik, yon = 1) {
  const s = [];
  p.forEach((n, i) => { s.push(n); const m = p[i + 1]; if (m) { const yatay = Math.abs(m.x - n.x) >= Math.abs(m.y - n.y); s.push({ x: (n.x + m.x) / 2 + (yatay ? 0 : genlik * yon), y: (n.y + m.y) / 2 + (yatay ? genlik * yon : 0) }); yon = -yon; } });
  return s;
}
// Yolu renkli parçalar olarak çizer, arabanın izleyeceği örnek noktaları döner.
function yolCiz(svg, parcalar, genlik) {
  svg.textContent = '';
  const ornek = [];
  let yon = 1;
  for (const [ad, noktalar] of parcalar) {
    if (noktalar.length < 2) continue;
    const d = egriYolu(kivrim(noktalar, genlik, yon));
    if ((noktalar.length - 1) % 2) yon = -yon;
    const yap = (cls, ek = {}) => { const e = document.createElementNS(SVG_NS, 'path'); e.setAttribute('d', d); e.setAttribute('class', cls); for (const k in ek) e.setAttribute(k, ek[k]); svg.append(e); return e; };
    yap('kenar');
    const z = yap('zemin', { id: 'yol-' + ad + '-' + svg.id });
    z.style.stroke = YOL_RENK[ad][0];
    if (ad !== 'gun') yap('serit');
    const L = z.getTotalLength();
    const t = document.createElementNS(SVG_NS, 'text'); t.setAttribute('class', 'yazi'); t.style.fill = YOL_RENK[ad][1];
    const tp = document.createElementNS(SVG_NS, 'textPath'); tp.setAttribute('href', '#' + z.id); tp.setAttribute('startOffset', '60');
    const et = YOL_ADI[ad] + '   ·   ';
    tp.textContent = et.repeat(Math.max(1, Math.ceil(L / (et.length * 7.4))));
    if (ad !== 'gun') t.setAttribute('dy', '-11');
    t.append(tp); svg.append(t);
    const n = Math.max(80, Math.round(L / 8));
    for (let i = 0; i <= n; i++) { const q = z.getPointAtLength(L * i / n); ornek.push({ x: q.x, y: q.y, yol: ad }); }
  }
  return ornek;
}

// ── Araba / yürüyen ZEKY / puf ──
// Yürüyen ZEKY'nin resmi sola bakıyor: sağa giderken aynalanır (--yon:-1).
function aracKur(sahne, sag) {
  const a = document.createElement('img'); a.className = 'yol-arac araba gizli'; a.src = Z(sag ? 'araba-sag' : 'araba'); a.alt = ''; a.setAttribute('aria-hidden', 'true');
  const y = document.createElement('img'); y.className = 'yol-arac yuruyen gizli'; y.src = Z('yuruyen'); y.alt = ''; y.setAttribute('aria-hidden', 'true');
  const p = document.createElement('div'); p.className = 'puf'; p.innerHTML = '<span></span>'.repeat(6);
  sahne.append(p, y, a);
  let onceki = null, sayac = 0;
  return function yerlestir(n, egim = 0, ileri = true, kapi = null) {
    const yuru = n.yol === 'gun';
    for (const e of [a, y]) { e.style.left = n.x + 'px'; e.style.top = n.y + 'px'; }
    a.style.setProperty('--egim', egim.toFixed(1) + 'deg');
    a.classList.toggle('gizli', yuru); y.classList.toggle('gizli', !yuru);
    if (sag) y.style.setProperty('--yon', ileri ? -1 : 1);
    if (onceki !== null && onceki !== yuru) {
      const k = kapi || n;
      p.style.left = k.x + 'px'; p.style.top = k.y + 'px'; p.classList.remove('pat'); void p.offsetWidth; p.classList.add('pat');
    }
    if (yuru) { y.classList.add('yuruyor'); clearTimeout(sayac); sayac = setTimeout(() => y.classList.remove('yuruyor'), 260); }
    onceki = yuru;
  };
}

// ── YATAY ──
function yatayKur() {
  const kap = $('#yatayKap'), pin = $('#yatayPin'), iz = $('#yatayIz'), svg = $('#yatayYol'), ilerleme = $('#yolIlerleme'), saat = $('#yolSaat b');
  if (!kap) return {};
  const kartY = (d) => `<div class="kart-y"><img src="${Z(d.zeky || 'araba-sag')}" alt="" loading="lazy"${d.zeky ? '' : ' style="object-fit:contain;height:70px;align-self:center"'}><div><p class="ne">${d.ne}</p><h3>${d.ad}</h3><p>${d.yazi}</p>${d.cip ? `<span class="cip-app${d.amber ? ' amber' : ''}">${d.cip}</span>` : ''}</div></div>`;
  iz.insertAdjacentHTML('beforeend', DURAKLAR.map((d, i) => d.bina
    ? `<div class="bina-y" data-i="${i}" data-bina="${d.bina}"><span class="okul-tabela">${BINA[d.bina].tabela}</span>${binaSvg(d.bina)}</div><div class="durak-y" data-i="${i}" data-yol="${d.yol}" data-bina="1">${kartY(d)}</div>`
    : `<div class="durak-y" data-i="${i}" data-yol="${d.yol}"><span class="nokta">${ik(d.ikon)}</span>${kartY(d)}</div>`).join(''));
  ilerleme.innerHTML = DURAKLAR.map((d, i) => `<button type="button" data-i="${i}" aria-label="${d.ad}" title="${d.ad}"><span>${d.ad}</span></button>`).join('');
  const arac = aracKur(iz, true);
  let ornek = [], olcu = {}, dekor = false;

  function ciz() {
    const vw = pin.clientWidth, H = pin.clientHeight;
    if (!vw) return;
    const dar = vw < 700;
    const kartW = Math.min(370, vw - 32);
    const ara = dar ? kartW + 40 : Math.max(380, Math.min(440, vw * .36)), bas = vw * .5;
    const yolY = Math.round(H * (dar ? .78 : .74));
    const W = bas + ara * (DURAKLAR.length - 1) + vw * .5 + 60;
    iz.style.width = W + 'px';
    pin.style.setProperty('--kart-w', kartW + 'px');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H);
    pin.style.background = `linear-gradient(180deg,#D9EEF6 0px,#EEF8F0 ${yolY - 90}px,#CDE6BA ${yolY - 90}px,#B6D99D ${H}px)`;
    const noktalar = DURAKLAR.map((d, i) => ({ x: bas + ara * i, y: yolY + (d.bina ? 0 : (i % 2 ? 18 : -14)), d }));
    const giris = noktalar.find(n => n.d.giris), cikis = noktalar.find(n => n.d.cikis);
    const P = {
      okul: [{ x: -40, y: yolY }, ...noktalar.filter(n => n.d.yol === 'okul')],
      gun: [giris, ...noktalar.filter(n => n.d.yol === 'gun')],
      veli: [cikis, ...noktalar.filter(n => n.d.yol === 'veli'), { x: W + 40, y: yolY }]
    };
    ornek = yolCiz(svg, [['okul', P.okul], ['gun', P.gun], ['veli', P.veli]], dar ? 16 : 26).sort((a, b) => a.x - b.x);
    $$('.durak-y', iz).forEach(el => {
      const n = noktalar[+el.dataset.i];
      el.style.left = n.x + 'px'; el.style.height = H + 'px';
      const nokta = $('.nokta', el); if (nokta) nokta.style.top = (n.y - 28) + 'px';
      const kart = $('.kart-y', el);
      const alt = n.d.bina ? yolY - (n.d.bina === 'ev' ? 272 : 252) : yolY - (dar ? 128 : 140);
      kart.style.top = Math.max(56, alt - kart.offsetHeight) + 'px';
    });
    $$('.bina-y', iz).forEach(el => {
      const n = noktalar[+el.dataset.i], b = BINA[el.dataset.bina];
      el.style.left = n.x + 'px'; el.style.top = (yolY - b.kapi - 1) + 'px';
    });
    if (!dekor) {
      dekor = true;
      for (let i = 0; i < DURAKLAR.length * 2; i++) {
        const b = document.createElement('div'); b.className = 'bulut'; b.dataset.k = i; iz.prepend(b);
      }
      for (let i = 0; i < DURAKLAR.length * 3; i++) {
        const a = document.createElement('div'); a.className = 'agac agac-d'; a.dataset.k = i; iz.prepend(a);
      }
    }
    $$('.bulut', iz).forEach(b => { const i = +b.dataset.k, w = 60 + (i * 37) % 70; Object.assign(b.style, { width: w + 'px', height: w * .32 + 'px', left: (i * ara * .55 + 90) + 'px', top: (20 + (i * 53) % 90) + 'px' }); });
    $$('.agac-d', iz).forEach(a => {
      const i = +a.dataset.k, x = 60 + i * ara / 3 + ((i * 29) % 40);
      // binaların önüne ağaç dikilmez
      const yakin = noktalar.some(n => n.d.bina && Math.abs(n.x - x) < 170);
      a.style.display = yakin ? 'none' : '';
      a.style.left = x + 'px'; a.style.top = (yolY - (i % 2 ? 150 : 128) - ((i * 13) % 12)) + 'px'; a.style.transform = `scale(${.7 + (i % 3) * .18})`;
    });
    olcu = { vw, H, W, yolY, noktalar, giris, cikis };
    kap.style.height = (W - vw + H) + 'px';
    guncelle();
  }

  let sonX = 0;
  function guncelle() {
    if (!olcu.W || !kap.offsetParent) return;
    const r = kap.getBoundingClientRect();
    const toplam = olcu.W - olcu.vw;
    const p = Math.min(1, Math.max(0, (UST - r.top) / Math.max(1, kap.offsetHeight - olcu.H)));
    const tx = p * toplam;
    iz.style.transform = `translate3d(${-tx}px,0,0)`;
    const x = tx + olcu.vw * .5;
    let j = ornek.findIndex(o => o.x >= x); if (j < 0) j = ornek.length - 1;
    const n = ornek[j], o1 = ornek[Math.max(0, j - 3)], o2 = ornek[Math.min(ornek.length - 1, j + 3)];
    const egim = Math.max(-10, Math.min(10, Math.atan2(o2.y - o1.y, o2.x - o1.x) * 180 / Math.PI));
    const kapi = n.yol === 'gun' || x < olcu.cikis.x ? olcu.giris : olcu.cikis;
    arac({ x, y: n.y, yol: n.yol }, egim, x >= sonX, kapi);
    sonX = x;
    let akt = 0; olcu.noktalar.forEach((m, i) => { if (Math.abs(m.x - x) < Math.abs(olcu.noktalar[akt].x - x)) akt = i; });
    $$('.kart-y', iz).forEach(k => k.classList.toggle('aktif', +k.parentElement.dataset.i === akt));
    $$('button', ilerleme).forEach((b, i) => b.classList.toggle('gecti', i <= akt));
    saat.textContent = DURAKLAR[akt].saat;
  }

  ilerleme.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const m = olcu.noktalar[+b.dataset.i];
    const p = (m.x - olcu.vw * .5) / (olcu.W - olcu.vw);
    const hedef = kap.getBoundingClientRect().top + scrollY - UST + p * (kap.offsetHeight - olcu.H);
    scrollTo({ top: hedef, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  return { ciz, guncelle };
}

// ── DİKEY ──
function dikeyKur() {
  const sahneEl = $('#dikeySahne'), svg = $('#dikeyYol');
  if (!sahneEl) return {};
  sahneEl.insertAdjacentHTML('beforeend', DURAKLAR.map((d, i) => {
    const taraf = d.bina ? 'bina-d' : (i % 2 ? 'sag' : 'sol');
    const nokta = d.bina ? `<div class="nokta bina" data-bina="${d.bina}">${binaSvg(d.bina)}</div>` : `<div class="nokta">${ik(d.ikon)}</div>`;
    return `<div class="durak-d ${taraf}" data-yol="${d.yol}" data-i="${i}">${nokta}<div class="icerik">${d.zeky ? `<img src="${Z(d.zeky)}" alt="" loading="lazy">` : ''}<div><p class="ne">${d.saat} · ${d.ne}</p><h3>${d.ad}</h3><p>${d.yazi}</p>${d.cip ? `<p style="margin-top:10px"><span class="cip-app${d.amber ? ' amber' : ''}">${d.cip}</span></p>` : ''}</div></div></div>`;
  }).join(''));
  const arac = aracKur(sahneEl, false);
  let ornek = [], giris = null, cikis = null;
  const dar = () => matchMedia('(max-width: 900px)').matches;
  function merkez(el) {
    const s = sahneEl.getBoundingClientRect(), r = el.getBoundingClientRect();
    const b = el.dataset.bina;
    return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height * (b ? BINA[b].kapi / 230 : .5) };
  }
  function ciz() {
    if (!sahneEl.offsetParent) return;
    svg.setAttribute('viewBox', `0 0 ${sahneEl.clientWidth} ${sahneEl.clientHeight}`);
    const n = $$('.durak-d', sahneEl).map(el => ({ ...merkez($('.nokta', el)), d: DURAKLAR[+el.dataset.i] }));
    giris = n.find(m => m.d.giris); cikis = n.find(m => m.d.cikis);
    ornek = yolCiz(svg, [
      ['okul', n.filter(m => m.d.yol === 'okul')],
      ['gun', [giris, ...n.filter(m => m.d.yol === 'gun')]],
      ['veli', [cikis, ...n.filter(m => m.d.yol === 'veli')]]
    ], dar() ? 10 : 56);
    guncelle();
  }
  function guncelle() {
    if (!ornek.length || !sahneEl.offsetParent) return;
    const s = sahneEl.getBoundingClientRect();
    const cizgi = innerHeight * (dar() ? .6 : .5) - s.top;
    let j = ornek.findIndex(o => o.y >= cizgi); if (j < 0) j = ornek.length - 1;
    const h = cizgi < ornek[0].y ? ornek[0] : ornek[j];
    const o1 = ornek[Math.max(0, j - 2)], o2 = ornek[Math.min(ornek.length - 1, j + 2)];
    const dy = o2.y - o1.y;
    const egim = dy > 0 ? Math.max(-12, Math.min(12, -Math.atan2(o2.x - o1.x, dy) * 90 / Math.PI)) : 0;
    const yarim = dar() ? 44 : 90;
    const kapi = h.yol === 'gun' || h.y < cikis.y ? giris : cikis;
    arac({ x: Math.max(h.x, yarim), y: h.y, yol: h.yol }, egim, true, kapi);
  }
  return { ciz, guncelle };
}

// ── Giriş: yukarı süzülüp kaybolan özellik baloncukları ──
const BALONCUK = [
  ['bell-ring', '#F9E5A0', '#8A6300', 'Zil çalındı', 'Ada hazırlanıyor · 02:14'],
  ['car', '#DCFCE7', '#15803D', 'Okul Yolu · 20 dk', 'trafik akıcı'],
  ['clipboard-check', '#C5E1B5', '#2D7A2D', 'Yoklama alındı', 'Ada bugün okulda'],
  ['images', '#F4C2C2', '#C44569', 'Galeriye 12 fotoğraf', "Neşe Ormanı'ndan"],
  ['utensils', '#FFD4A8', '#C77E20', 'Öğle yemeği', 'Hepsini yedi'],
  ['message-circle', '#B8D4E8', '#2E5C8A', 'Merve Öğretmen', 'Yeni mesajınız var'],
  ['sprout', '#C5E1B5', '#2D7A2D', 'Yeni kazanım', 'Pratik yaşam: su dökme'],
  ['headphones', '#D4C4E8', '#6B4FB6', 'Yeni podcast bölümü', 'Çocuğu İzle · 12 dk'],
  ['calendar-clock', '#B8D4E8', '#2E5C8A', 'Randevu onaylandı', 'Perşembe 15:30'],
  ['megaphone', '#F4C2C2', '#C44569', 'Yeni duyuru', 'Yeni yıl şenliği · 31 Aralık'],
  ['cloud-rain', '#DCEBF7', '#2E5C8A', 'Yarın yağmur var', 'Yağmurluk ve yedek çorap'],
  ['heart-handshake', '#F9E5A0', '#8A6300', 'Haftayı değerlendirelim', 'Form açıldı · Cuma 19:00'],
  ['wallet', '#C5E1B5', '#2D7A2D', 'Ödeme bildiriminiz alındı', 'Aralık']
];
function baloncukKur() {
  const sahne = $('.giris-sahne'); if (!sahne) return;
  const az = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const yap = (b, ek = '') => `<i style="background:${b[1]};color:${b[2]}">${ik(b[0])}</i><span><b>${b[3]}</b>${b[4]}</span>`;
  if (az) { // hareketsiz: iki sabit baloncuk
    [[0, 'left:0;top:40px'], [1, 'right:0;top:200px']].forEach(([i, st]) => { const e = document.createElement('div'); e.className = 'baloncuk sabit'; e.style.cssText = st; e.innerHTML = yap(BALONCUK[i]); sahne.append(e); });
    window.lucide?.createIcons(); return;
  }
  let i = 0, taraf = 0;
  const cikar = () => {
    if (document.hidden) return;
    const w = sahne.clientWidth, dar = w < 560;
    const b = BALONCUK[i++ % BALONCUK.length];
    const e = document.createElement('div'); e.className = 'baloncuk';
    e.innerHTML = yap(b);
    const sol = taraf++ % 2 === 0;
    // Sol: ZEKY'nin üstü, sağ: telefonun sağ kenarı. Baloncuk sahneden taşmaz.
    const bw = dar ? 195 : 235;
    const alanSol = dar ? [0, w * .15] : [Math.max(0, w * .5 - 350), Math.max(0, w * .5 - 230)];
    const alanSag = dar ? [w - bw - w * .15, w - bw] : [w * .5 + 60, w - bw];
    const [a, z] = sol ? alanSol : alanSag;
    e.style.left = Math.min(w - bw, a + Math.random() * Math.max(0, z - a)) + 'px';
    e.style.bottom = (dar ? 120 : 150) + Math.random() * 70 + 'px';
    sahne.append(e);
    window.lucide?.createIcons();
    e.addEventListener('animationend', () => e.remove());
  };
  cikar(); setTimeout(cikar, 900);
  setInterval(cikar, 1900);
}

// ── Demo: telefonda gör (yatay/dikey kararı için) ──
function mobilOnizlemeKur() {
  const dugme = $('#mobilGor'), kap = $('#mobilKap');
  if (!dugme || !kap) return;
  if (self !== top && new URLSearchParams(location.search).has('mobil')) { document.documentElement.classList.add('mobil-ic'); return; }
  const cerceve = $('iframe', kap);
  const ac = (mod) => {
    cerceve.src = 'index.html?mobil=' + mod + '&t=' + Date.now();
    kap.hidden = false; document.body.style.overflow = 'hidden';
    $$('#mobilKap [data-mod]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mod === mod));
  };
  dugme.addEventListener('click', () => ac(bolumMod()));
  kap.addEventListener('click', e => {
    const m = e.target.closest('[data-mod]'); if (m) { ac(m.dataset.mod); return; }
    if (e.target.closest('[data-kapat]') || e.target === kap) { kap.hidden = true; cerceve.src = 'about:blank'; document.body.style.overflow = ''; }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !kap.hidden) kap.querySelector('[data-kapat]').click(); });
}
let bolumMod = () => 'yatay';

// ── Kurulum ──
function ekranlariKur() {
  const galeri = $('#galeri'), sek = $('#sekmeler');
  const ROL = [['veli', 'Veli', 'karsilama'], ['ogretmen', 'Öğretmen', 'ogretmen'], ['yonetim', 'Yönetim', 'yonetici']];
  sek.innerHTML = ROL.map(([k, a, z], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-rol="${k}"><img src="${Z(z)}" alt="">${a} <span style="opacity:.7;font-weight:600">${EKRANLAR.filter(e => e.rol === k).length}</span></button>`).join('');
  const goster = (rol) => {
    galeri.innerHTML = EKRANLAR.filter(e => e.rol === rol).map(e => `<figure>${e.html()}<figcaption><img src="${Z(e.zeky)}" alt="" loading="lazy"><div><b>${e.ad}</b><span>${e.yazi}</span></div></figcaption></figure>`).join('');
    galeri.scrollLeft = 0;
    window.lucide?.createIcons();
  };
  sek.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', sek).forEach(x => x.setAttribute('aria-selected', x === b));
    goster(b.dataset.rol);
  });
  const kay = (yon) => galeri.scrollBy({ left: yon * 328, behavior: 'smooth' });
  $('#galeriGeri').addEventListener('click', () => kay(-1));
  $('#galeriIleri').addEventListener('click', () => kay(1));
  galeri.addEventListener('keydown', e => { if (e.key === 'ArrowRight') kay(1); if (e.key === 'ArrowLeft') kay(-1); });
  goster('veli');
  $('#girisTel').innerHTML = EKRANLAR[0].html().replace('style="--o:1"', 'style="--o:1.06"');
}

function baslat() {
  ekranlariKur();
  const bolum = $('#okul-yolu');
  const Y = yatayKur(), D = dikeyKur();
  baloncukKur();
  mobilOnizlemeKur();
  window.lucide?.createIcons();
  const dar = () => matchMedia('(max-width: 900px)').matches;
  // Yön: önizlemeden gelen ?mobil=yatay|dikey, yoksa son seçim, yoksa masaüstünde yatay, telefonda dikey
  const q = new URLSearchParams(location.search).get('mobil');
  let tercih = q === 'yatay' || q === 'dikey' ? q : null;
  if (!tercih) { try { tercih = localStorage.getItem('zeky-yol-mod'); } catch (_) { } }
  const mod = () => tercih || (dar() ? 'dikey' : 'yatay');
  bolumMod = mod;
  const modUygula = () => {
    const m = mod();
    bolum.dataset.mod = m;
    $$('#modSec button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mod === m));
    requestAnimationFrame(() => (m === 'yatay' ? Y.ciz : D.ciz)?.());
  };
  $('#modSec').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    tercih = b.dataset.mod; try { localStorage.setItem('zeky-yol-mod', tercih); } catch (_) { }
    modUygula();
  });
  modUygula();
  let bekle = false;
  addEventListener('scroll', () => {
    if (bekle) return; bekle = true;
    requestAnimationFrame(() => { bekle = false; (bolum.dataset.mod === 'yatay' ? Y.guncelle : D.guncelle)?.(); });
  }, { passive: true });
  let zam = 0;
  const yeniden = () => { clearTimeout(zam); zam = setTimeout(modUygula, 120); };
  addEventListener('resize', yeniden);
  $$('#okul-yolu img').forEach(i => { if (!i.complete) i.addEventListener('load', yeniden, { once: true }); });
  document.fonts?.ready?.then(yeniden);
  // e-posta kopyala
  $('#kopyala')?.addEventListener('click', async (e) => {
    try { await navigator.clipboard.writeText('info@zeky.com.tr'); e.currentTarget.textContent = 'Kopyalandı'; } catch (_) { e.currentTarget.textContent = 'info@zeky.com.tr'; }
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', baslat); else baslat();
}
