/* TOE KART BÖLÜMLERİ
   Yeni ülke eklemek = bu listeye bir kayıt eklemek. Sayfanın geri kalanı (sayılar, duraklar, en yeni video bağlantısı) buradan kendisi kurulur.

   Zorunlu:  id, durum ('yayinda' ya da 'sirada'), ad, yer, espri, ayaklar, sur, renk, kapak, youtube
             ('sirada' için yalnız id, durum ve ad yeter)
   İsteğe bağlı:
     dalga  : kapaktaki parmakları oynatan kareler (klasör ve kare sayısı). Yoksa kapak sabit durur.
     etek   : bölümün üst kenarı. Hazır olanlar: 'kot', 'kurdele', 'puantiye'. Yoksa düz renkli kenar çıkar.
     terlik : çizgi parmakların önündeki sandalet bandı {renk, dikis, biye}. Yoksa yalın ayak.
     ada    : son bölümde bulutların arasında duran ada resmi
     dugme  : 'krem' yazılırsa düğme krem olur (kırmızı zeminde kırmızı düğme kaybolmasın diye)
   oje: herhangi bir CSS arka planı olabilir (düz renk, desen ya da resim). */
window.TOEKART={
  instagram:'https://www.instagram.com/toekart/',
  kanal:'https://www.youtube.com/@toekart',
  bolumler:[
    {
      id:'italy',durum:'yayinda',
      ad:{en:'ITALY',tr:'İTALYA'},
      yer:{en:'Stelvio Pass, 48 hairpins',tr:'Stelvio Geçidi, 48 keskin viraj'},
      nida:'MARMOTS!!',
      espri:{en:'You take the last five hairpins of the Stelvio Pass barefoot. Then a family of marmots crosses the road, and one of them stops to stare at you.',
             tr:'Stelvio Geçidi\'nin son beş virajını yalın ayak dönüyorsun. Derken bir dağ sıçanı ailesi karşıya geçiyor, biri de durup sana bakıyor.'},
      ayaklar:{en:'Glossy red polish, bare feet, rolled-up jeans.',tr:'Parlak kırmızı oje, yalın ayak, paçası kıvrık kot.'},
      ezgi:{en:'Funiculì, Funiculà, 1880',tr:'Funiculì, Funiculà, 1880'},
      sur:{en:'Drive Italy',tr:"İtalya'yı sür"},
      renk:{zemin:'#17633f',koyu:'#0f4a2e',vurgu:'#ffc531'},
      oje:'linear-gradient(150deg,#ff5a4a,#d3141d 60%,#b30d16)',
      etek:'kot',
      kapak:'resim/italy-cover.webp',
      dalga:{yol:'ayak/italy/',kare:14,ust:1056},
      ada:'resim/italy-island.webp',
      youtube:'https://youtube.com/shorts/-5mxXma3fgE'
    },
    {
      id:'nicaragua',durum:'yayinda',
      ad:{en:'NICARAGUA',tr:'NİKARAGUA'},
      yer:{en:'Masaya Volcano, 635 m',tr:'Masaya Yanardağı, 635 m'},
      nida:'SLOTH!!',
      espri:{en:'On the way up Masaya Volcano, a giant sloth crosses the road at 0.24 km/h. That is full speed. Keep your toes on the brake for three hours.',
             tr:'Masaya Yanardağı yolunda kocaman bir tembel hayvan saatte 0,24 km ile karşıya geçiyor. Son hızı bu. Üç saat frende bekliyorsun.'},
      ayaklar:{en:'Glossy red polish, teal sandals and a ribbon skirt inspired by folk dance.',tr:'Parlak kırmızı oje, turkuaz sandalet ve halk danslarından esinli kurdeleli etek.'},
      ezgi:{en:'El Güegüense, traditional',tr:'El Güegüense, geleneksel'},
      sur:{en:'Drive Nicaragua',tr:"Nikaragua'yı sür"},
      renk:{zemin:'#43195a',koyu:'#2c0e3e',vurgu:'#ff8a3c'},
      oje:'linear-gradient(150deg,#ff5a4a,#d3141d 60%,#b30d16)',
      terlik:{renk:'#0f8a7b',dikis:'#7fd6c8'},
      etek:'kurdele',
      kapak:'resim/nicaragua-cover.webp',
      dalga:{yol:'ayak/nicaragua/',kare:14,ust:1080},
      ada:'resim/nicaragua-island.webp',
      youtube:'https://youtube.com/shorts/HSKdgb5Z254'
    },
    {
      id:'spain',durum:'yayinda',
      ad:{en:'SPAIN',tr:'İSPANYA'},
      yer:{en:'Ronda, New Bridge from 1793',tr:"Ronda, 1793'ten kalma Yeni Köprü"},
      nida:'TOE-RO!!',
      espri:{en:'A giant bull blocks the road to Ronda. He is not angry. He wants the same nails, so you stop and paint his hooves.',
             tr:'Ronda yolunu kocaman bir boğa kesiyor. Kızgın değil, aynı ojeden istiyor. Durup toynaklarını boyuyorsun.'},
      ayaklar:{en:'Red polish with white dots, black flamenco sandals, a gold anklet and a polka-dot skirt.',tr:'Kırmızı üstüne beyaz puantiyeli oje, siyah flamenko sandaleti, altın halhal, puantiyeli etek.'},
      ezgi:{en:'Isaac Albéniz, 1892',tr:'Isaac Albéniz, 1892'},
      sur:{en:'Drive Spain',tr:"İspanya'yı sür"},
      renk:{zemin:'#c5161f',koyu:'#8f0c14',vurgu:'#ffc531'},
      dugme:'krem',
      oje:'radial-gradient(circle,#fff 0 24%,transparent 27%) 0 0/44% 40%,radial-gradient(circle,#fff 0 24%,transparent 27%) 22% 20%/44% 40%,linear-gradient(150deg,#ff5a4a,#d3141d 60%,#b30d16)',
      terlik:{renk:'#23201f',dikis:'#e9d9bd',biye:'#e0232b'},
      etek:'puantiye',
      kapak:'resim/spain-cover.webp',
      dalga:{yol:'ayak/ilk/wave',kare:14,ust:1080,adim:2},
      ada:'resim/spain-island.webp',
      youtube:'https://youtube.com/shorts/fxc5GoJx9-g'
    },
    {
      id:'japan',durum:'sirada',
      ad:{en:'JAPAN',tr:'JAPONYA'}
    }
  ]
};
