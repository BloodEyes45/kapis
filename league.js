document.body.insertAdjacentHTML('beforeend',"<style>\n#xi{width:1050px;max-width:96vw;max-height:95dvh;padding:clamp(12px,2vw,26px);background:linear-gradient(140deg,#192540,#0c1323);color:white;overflow:auto}\n#xi::backdrop{background:#030714ed}\n#xi .row{display:flex;align-items:center;gap:9px;flex-wrap:wrap;justify-content:center}\n#xi .deck{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr));gap:12px;margin:14px 0}\n#xi section{background:#0b1426;border-radius:14px;padding:14px;border-top:3px solid var(--team,#ffd054)}\n#xi .line{display:flex;justify-content:space-between;align-items:center;gap:5px;padding:5px 0;font-size:14px;border-bottom:1px solid #ffffff0e}\n#xi h2,#xi h3{margin:8px 0;display:block;text-align:center}\n#xi small{color:#b5c6e2;letter-spacing:1px}\n#xi .focus{text-align:center;background:radial-gradient(ellipse at top,#304979,#152038);padding:18px;border-radius:16px}\n#xi button{padding:10px 14px;width:auto;margin:0}\n#xi .hot,#xi .chosen{background:#ffcf46;color:#10192b}\n#xi canvas{display:block;width:100%;max-height:59vh;object-fit:contain;margin:10px auto;border-radius:12px}\n#xi input,#xi select{width:100%;margin:5px 0}\n#xi b{color:var(--team,#ffd054)}\n#xi p{text-align:center;margin:10px 0}\n#xi .score{font:bold 24px system-ui;letter-spacing:2px}\n@media(max-width:600px){#xi .line{font-size:12px}#xi .deck{grid-template-columns:1fr}#xi button{font-size:13px}#xi h2{font-size:18px}}\n</style>\n<dialog id=\"xi\"></dialog>\n");

document.head.insertAdjacentHTML('beforeend','<style>#xi .board{display:grid;grid-template-columns:1.65fr 1fr;gap:14px}#xi .pitch{position:relative;min-height:525px;border:2px solid #98debb88;border-radius:15px;background:linear-gradient(transparent 49.8%,#fff6 49.8% 50.2%,transparent 50.2%),repeating-linear-gradient(#17634f 0 10%,#1a7056 10% 20%)}#xi .pitch:after{content:"";position:absolute;inset:50% auto auto 50%;transform:translate(-50%,-50%);width:24%;aspect-ratio:1;border:2px solid #fff5;border-radius:50%;pointer-events:none}#xi .spot{position:absolute;transform:translate(-50%,-50%);width:19%;padding:6px 1px;font-size:clamp(10px,1.3vw,13px);background:#0c1a2e;border:1px solid var(--team);z-index:1;white-space:normal;min-width:0;display:block;line-height:1.2}#xi .spot span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:4px}#xi .slotrow{display:flex;justify-content:space-between;align-items:center;padding:4px 7px;width:100%;background:#121e33;font-size:13px;text-align:left}#xi .slotrow small{display:block;font-size:10px;margin-top:2px}#xi .sel{outline:2px solid #ffd54b;background:#453820;z-index:2}#xi section[hidden]{display:none}@media(max-width:710px){#xi .board{grid-template-columns:1fr}#xi .pitch{min-height:395px}}</style>')
document.head.insertAdjacentHTML('beforeend','<style>#xi.wideXI{width:97vw;max-width:97vw;padding:10px}#xi.wideXI canvas{max-height:calc(95dvh - 208px);min-height:200px}#xi .broadcast{background:linear-gradient(105deg,#12233b,#263351,#12233b);padding:8px;border-radius:10px;border-bottom:2px solid #ffcf46;font-weight:800}#xi .score{font:800 clamp(15px,2vw,22px) monospace;background:#081425;padding:7px 13px;border-radius:7px;color:white}#xi canvas{max-height:61dvh;width:100%;height:auto}#xi details{margin:12px 0;background:#0e192b;border-radius:12px;padding:12px}#xi summary{cursor:pointer;color:#ffd34f;font-weight:bold}#xi .event{min-width:200px;text-align:center}#xi button[hidden]{display:none}#xi .stats{font-size:13px}</style>')
document.head.insertAdjacentHTML('beforeend',"<style>#xi .matchTV{position:relative;display:grid;place-items:center;background:#061121;margin:8px auto;border-radius:12px;overflow:hidden}\n#xi .matchTV canvas{margin:0;display:block;border-radius:0}\n#xi .scoreStrip{position:absolute;top:0;left:0;z-index:2;font:900 clamp(11px,1.35vw,17px) system-ui;color:#fff;filter:drop-shadow(0 2px 4px #0006);pointer-events:none}\n#xi .tvHead{display:flex;align-items:stretch;background:#34053f;border-radius:0 0 7px 0;overflow:hidden}\n#xi .tvHead>*{padding:4px 10px;display:flex;align-items:center;justify-content:center}\n#xi .tvHead em{background:#e2ff00;color:#33023b;letter-spacing:-1px}\n#xi .tvHead strong{background:#00ff91;color:#300036;min-width:62px;font-weight:950}\n#xi .tvTimer{display:flex;width:max-content;align-items:center;margin-left:30px;background:white;color:#310633;border-radius:0 0 6px 6px;overflow:hidden;font-size:.85em}\n#xi .tvTimer time{padding:2px 9px;font-variant-numeric:tabular-nums}\n#xi .tvTimer small{background:#6c22ab;color:white;padding:3px 7px;font-size:.76em}\n#xi .narrate{display:flex;align-items:center;gap:9px;padding:9px;background:#0a1427;border-radius:10px;border-left:3px solid #00ed9f;font-size:14px}\n#xi .narrate small{color:#00ed9f;font-weight:bold;font-size:11px}\n#xi .narrate .event{flex:1;text-align:left;color:white;font-weight:600}\n#xi .toolsTV button{padding:8px 11px;font-size:13px}\n#xi.tv{position:fixed;inset:0;margin:0;width:100vw;max-width:100vw;height:100dvh;max-height:100dvh;padding:6px;border:none;border-radius:0;background:#050b17;box-sizing:border-box}\n#xi.tv:has(.matchTV){display:flex;flex-direction:column;gap:4px}\n#xi.tv:has(.matchTV)>.row:first-child{display:none}\n#xi.tv .matchTV{flex:1;min-height:0;width:100%;margin:0}\n#xi.tv .matchTV canvas{position:absolute;inset:0;width:100%;height:100%;max-height:none;object-fit:contain}\n#xi.tv .scoreStrip{font-size:clamp(12px,1.5vw,22px);left:1%;top:1%}\n#xi.tv .toolsTV{margin:0!important}\n@media(max-width:650px),(max-height:520px){#xi .tvHead>*{padding:3px 5px}#xi .narrate{font-size:12px;padding:6px}#xi .narrate .stats{display:none}#xi .toolsTV{gap:4px}#xi .toolsTV button{font-size:11px;padding:7px}#xi.tv .scoreStrip{font-size:10px}#xi .tvTimer{margin-left:0}} #xi .tvGoals.hit{animation:goalXI .65s ease 3}@keyframes goalXI{50%{background:#fff;color:#390345;transform:scale(1.08)}}</style>")
const league=(()=>{
const box=document.getElementById('xi'),colors=['#63ceff','#ff7986','#a995ff'],roles=['Kaleci','Savunma','Orta saha','Hücum'],slots=[0,1,1,1,1,2,2,2,3,3,3],styles=['Dengeli','Önde baskı','Kontratak']
let teams,deck,idx,turn,lead,price,out,fixtures,match,raf,paused,speed,stage
const btn=(label,act,c='')=>'<button class="'+c+'" onclick="league.'+act+'">'+label+'</button>'
const tag=i=>'<strong style="color:'+teams[i].color+'">'+esc(teams[i].name)+'</strong>'
function view(html){box.scrollTop=0;box.innerHTML='<div class=row style="justify-content:space-between;margin-bottom:12px"><b>⚽ İLK 11  /  '+stage+'</b>'+btn('Çık ×','exit()')+'</div>'+html}
function exit(){if(tv){leaveTV();let e=box.querySelector(".expandTV");if(e)e.textContent="Tam ekran";return}if(stage!=='KURULUM'&&stage!=='FİNAL'&&!confirm('Turnuvadan çıkılsın mı? Kadrolar silinecek.'))return;cancelAnimationFrame(raf);silence();voice=false;narrator=false;box.close()}
box.oncancel=e=>{e.preventDefault();exit()}
let wallet=null
function open(){
stage='KURULUM'
view('<div class=focus><small>8 DİZİLİŞ &nbsp; • &nbsp; CANLI 2D MAÇ</small><h2>Kadronu kur, sahaya çık</h2><p>2 kişi tek maç · 3 kişi mini lig</p><div class=row>'+btn('2 kişi','size(2)','chosen')+btn('3 kişi','size(3)')+'</div></div><div class=deck>'+colors.map((c,i)=>'<section style="--team:'+c+'"><b>TAKIM '+(i+1)+'</b><input maxlength=16 aria-label="Takım '+(i+1)+'" value="'+esc(s.n[i]||'Takım '+(i+1))+'"><label>Taktik<select>'+styles.map(x=>'<option>'+x+'</option>').join('')+'</select></label><label>Diziliş<select class=shape>'+forms.map(f=>'<option>'+f+'</option>').join('')+'</select></label></section>').join('')+'</div><div class=row><label for="xiBudget">Takım başına bütçe</label><input style="width:130px" id="xiBudget" type=number min=1 max=999999 step=1 required value="'+(wallet||+s.money||20)+'"> TL</div><p>Açılış +1 TL zorunlu. En yüksek teklif, diğerleri pas verince kazanır. Para biterse kalan boşluklar son aşamada ücretsiz doldurulur.</p><div class=row>'+btn('Açık artırmaya başla','begin(false)','hot')+btn('Hızlı maç • Otomatik kadro','begin(true)')+'</div>')
size(2);if(!box.open)box.showModal()
}
function size(n){box.querySelectorAll('section')[2].hidden=n===2;box.querySelectorAll('.focus button').forEach((b,i)=>b.classList.toggle('chosen',i===n-2))}
const natural={}
for(let [n,c] of Object.entries({'Cristiano Ronaldo':'Real Madrid',Rooney:'Manchester United',Drogba:'Chelsea','Eto’o':'Inter',Totti:'Roma',Gerrard:'Liverpool',Lampard:'Chelsea',Vieira:'Arsenal',Scholes:'Manchester United',Marcelo:'Real Madrid',Puyol:'Barcelona',Cafu:'Milan',Beckenbauer:'Bayern Münih',Baggio:'Juventus',Rivaldo:'Barcelona',Shevchenko:'Milan',Bale:'Tottenham',Agüero:'Atlético Madrid',Benzema:'Lyon',Busquets:'Barcelona','David Villa':'Valencia',Lahm:'Bayern Münih'}))if(profiles[n])profiles[n].club=c
for(const [r,list] of [
[3,'David Villa|Eto’o|Benzema|Cruyff|Baggio|Totti|Hasan Şaş|Gökdeniz Karadeniz|Emrah Başsan|Aydın Yılmaz|Kerim Frei|Krasic|Yiğit Gökoğlan|Barış Alıcı|Feghouli|Figo'],
[2,'Scholes|Busquets|Necip Uysal|Deniz Barış|Sercan Kaya'],
[1,'Beckenbauer|Lahm|Gökhan Süzen|Ümit Davala']
])for(let n of list.split('|'))if(profiles[n])profiles[n].role=roles[r]
for(let n of Object.keys(profiles))natural[n]=['Kaleci','Stoper','Merkez','Santrfor'][roles.indexOf(profiles[n].role)]
for(let [pos,list] of Object.entries({
'Sol bek':'Roberto Carlos|Marcelo|Hasan Ali Kaldırım|İsmail Köybaşı|Caner Erkin|Ömer Bayram|Çağlar Birinci|Orhan Ak|Hakan Balta|Patrice Evra|Jordi Alba|İbrahim Üzülmez|Ümit Özat|Emre Taşdemir|Gökhan Süzen',
'Sağ bek':'Lahm|Cafu|Gökhan Gönül|Sabri Sarıoğlu|Zeki Çelik|Tarık Çamdal|Tanju Kayhan|Javier Zanetti|Carlos Alberto|Dani Alves|Kyle Walker|Serdar Kurtuluş|Uğur Uçar|Hakan Aslantaş|Ümit Davala|Mehmet Akgün',
'Ön libero':'Busquets|Kanté|Vieira|Mehmet Topal|Aurelio|Atiba|Okay Yokuşlu|İsmail Yüksek|Necip Uysal|Rodri|Declan Rice|Xabi Alonso|Frank Rijkaard|Ceyhun Gülselam|Selçuk Şahin|Josico|Maldonado|Oğuz Kağan Güçtekin|Deniz Barış|Veli Kavlak|Mustafa Sarp|Johan Neeskens|Tolga Ciğerci',
'10 numara':'Zidane|Maradona|Ronaldinho|Alex de Souza|Hagi|Kaká|De Bruyne|Arda Güler|Talisca|Sneijder|Sergen Yalçın|Özil|Isco|David Silva|Coutinho|James Rodríguez|Reus|Bruno Fernandes|Musiala|Emre Akbaba|Yusuf Yazıcı|Belhanda|Emre Çolak|Sezer Öztürk|Michel Platini|Zico|Michael Laudrup|Martin Ødegaard|Yıldıray Baştürk|Tümer Metin|Yusuf Şimşek|Recep Niyaz',
'Sağ kanat':'Messi|Salah|Robben|Bale|Quaresma|Di María|Saka|Lamine Yamal|Emre Mor|Cengiz Ünder|Yunus Akgün|Gökhan Töre|Riyad Mahrez|Garrincha|Figo|Feghouli|Krasic|Emrah Başsan|Aydın Yılmaz|Yiğit Gökoğlan|Barış Alıcı|Hasan Şaş|Orkan Çınar|Metin Tekin|Barış Alper Yılmaz',
'Sol kanat':'Neymar|Ribéry|Kerem Aktürkoğlu|Kenan Yıldız|Nani|Son Heung-min|Vinícius Júnior|Kvaratskhelia|Sinan Gümüş|Doğukan Sinik|Volkan Şen|Olcay Şahan|Garry Rodrigues|Amrabat|Bruma|Beykan Şimşek|Bebé|George Best|Sadio Mané|Yasin Öztekin|Kerim Frei|Gökdeniz Karadeniz',
'İkinci forvet':'Del Piero|Baggio|Totti|Cruyff|Dybala|Griezmann|Dennis Bergkamp|Mertens|Raúl|Rivaldo|Ángel Correa'
}))for(let n of list.split('|'))if(profiles[n])natural[n]=pos
const overall={"Messi":[94,"FIFA 20"],"Cristiano Ronaldo":[94,"FIFA 19"],"Neymar":[92,"FIFA 20"],"Mbappé":[91,"FC 24"],"Haaland":[91,"FC 24"],"Salah":[90,"FIFA 23"],"Modrić":[91,"FIFA 19"],"Zidane":[96,"FIFA 23 Prime Icon"],"Maradona":[97,"FIFA 21 Icon"],"Ronaldinho":[94,"FIFA 23 Prime Icon"],"Roberto Carlos":[91,"FIFA 23 Prime Icon"],"Buffon":[89,"FIFA 18"],"Neuer":[92,"FIFA 18"],"Sergio Ramos":[91,"FIFA 19"],"Van Dijk":[90,"FIFA 23"],"Kanté":[90,"FIFA 22"],"Henry":[93,"FIFA 23 Prime Icon"],"Alex de Souza":[82,"FIFA 11"],"Hagi":[91,"FIFA 23 Prime Icon"],"Kaká":[91,"FIFA 23 Prime Icon"],"Iniesta":[89,"FIFA 15"],"Pelé":[98,"FIFA 23 Prime Icon"],"Ronaldo Nazário":[96,"FIFA 23 Prime Icon"],"Maldini":[94,"FIFA 23 Prime Icon"],"Pirlo":[92,"FIFA 23 Prime Icon"],"Beckham":[92,"FIFA 23 Prime Icon"],"Raúl":[92,"FIFA 23 Prime Icon"],"Figo":[92,"FIFA 23 Prime Icon"],"Xavi":[93,"FIFA 23 Prime Icon"],"Cruyff":[94,"FIFA 23 Prime Icon"],"Robben":[90,"FIFA 16"],"Ribéry":[88,"FIFA 15"],"Casillas":[92,"FIFA 23 Prime Icon"],"Del Piero":[92,"FIFA 23 Prime Icon"],"De Bruyne":[91,"FC 24"],"Lewandowski":[92,"FIFA 22"],"Ibrahimović":[90,"FIFA 17"],"Luis Suárez":[92,"FIFA 18"],"Rooney":[91,"FIFA 23 Prime Icon"],"Drogba":[91,"FIFA 23 Prime Icon"],"Eto’o":[92,"FIFA 23 Prime Icon"],"Totti":[94,"FIFA 05"],"Gerrard":[91,"FIFA 23 Prime Icon"],"Lampard":[90,"FIFA 23 Prime Icon"],"Vieira":[91,"FIFA 23 Prime Icon"],"Scholes":[91,"FIFA 23 Prime Icon"],"Marcelo":[88,"FIFA 19"],"Puyol":[92,"FIFA 23 Prime Icon"],"Cafu":[93,"FIFA 23 Prime Icon"],"Beckenbauer":[93,"FUT 15"],"Baggio":[93,"FIFA 23 Prime Icon"],"Rivaldo":[92,"FIFA 23 Prime Icon"],"Shevchenko":[91,"FIFA 23 Prime Icon"],"Bale":[90,"FIFA 17"],"Agüero":[89,"FIFA 21"],"Benzema":[91,"FIFA 23"],"Busquets":[89,"FIFA 20"],"David Villa":[88,"FIFA 11"],"Lahm":[91,"FIFA 23 Prime Icon"],"Batistuta":[89,"FC 26 Icon"],"Arda Güler":[81,"FC 26"],"Osimhen":[88,"FC 24"],"Quaresma":[84,"FIFA 19"],"Muslera":[83,"FIFA 17"],"Icardi":[87,"FIFA 19"],"Talisca":[83,"FIFA 20"],"Sneijder":[84,"FIFA 16"],"Van Persie":[91,"FIFA 23 Prime Icon"],"Mertens":[87,"FIFA 20"],"Džeko":[85,"FIFA 19"],"Fred":[82,"FIFA 19"],"Kerem Aktürkoğlu":[77,"FC 24"],"Hakan Çalhanoğlu":[85,"FC 24"],"Kenan Yıldız":[79,"FC 26"],"Semih Kılıçsoy":[61,"FC 24"],"Barış Alper Yılmaz":[80,"FC 26"],"İrfan Can Kahveci":[77,"FIFA 23"],"Volkan Demirel":[80,"FIFA 17"],"Rüştü Reçber":[78,"FUT 10"],"Emre Belözoğlu":[79,"FIFA 19"],"Nihat Kahveci":[84,"FIFA 06"],"Arda Turan":[84,"FIFA 17"],"Gökhan Gönül":[79,"FIFA 17"],"Burak Yılmaz":[81,"FIFA 22"],"Sergen Yalçın":[86,"Tahmin"],"Metin Tekin":[82,"Tahmin"],"Şenol Güneş":[83,"Tahmin"],"Bülent Korkmaz":[84,"Tahmin"],"Tugay Kerimoğlu":[82,"Tahmin"],"Tuncay Şanlı":[78,"FUT 10"],"Mehmet Topal":[80,"FIFA 18"],"Aurelio":[74,"FUT 10"],"Elmander":[73,"FIFA 15"],"Sow":[78,"FIFA 17"],"Niang":[83,"FIFA 11"],"Atiba":[80,"FIFA 18"],"Torres":[91,"FIFA 23 Prime Icon"],"Pepe":[88,"FIFA 17"],"Nani":[83,"FIFA 18"],"Di María":[87,"FIFA 22"],"Özil":[89,"FIFA 17"],"Kroos":[90,"FIFA 19"],"Thiago Silva":[89,"FIFA 17"],"Oblak":[91,"FIFA 22"],"Son Heung-min":[89,"FIFA 23"],"Griezmann":[89,"FIFA 20"],"Isco":[89,"FIFA 19"],"David Silva":[89,"FIFA 19"],"Coutinho":[88,"FIFA 19"],"James Rodríguez":[88,"FIFA 19"],"Reus":[88,"FIFA 20"],"Dybala":[89,"FIFA 19"],"Bruno Fernandes":[88,"FC 24"],"Saka":[88,"FC 26"],"Pedri":[89,"FC 26"],"Musiala":[88,"FC 26"],"Vinícius Júnior":[89,"FC 24"],"Bellingham":[90,"FC 26"],"Kvaratskhelia":[87,"FC 26"],"Lamine Yamal":[89,"FC 26"],"Sabri Sarıoğlu":[74,"FIFA 16"],"Selçuk Şahin":[73,"FIFA 17"],"Olcan Adın":[78,"FIFA 15"],"Umut Bulut":[74,"FIFA 15"],"Mevlüt Erdinç":[77,"FIFA 15"],"Hasan Ali Kaldırım":[76,"FIFA 20"],"İsmail Köybaşı":[74,"FIFA 19"],"Necip Uysal":[73,"FIFA 19"],"Caner Erkin":[78,"FIFA 16"],"Serdar Aziz":[77,"FIFA 20"],"Emre Akbaba":[77,"FIFA 20"],"Salih Uçan":[75,"FIFA 22"],"Oğuzhan Özyakup":[81,"FIFA 17"],"Sinan Gümüş":[74,"FIFA 19"],"Adem Büyük":[74,"FIFA 16"],"Halil Dervişoğlu":[71,"FIFA 23"],"Emre Mor":[74,"FC 24"],"Yusuf Yazıcı":[78,"FIFA 22"],"Cengiz Ünder":[79,"FIFA 23"],"Yunus Akgün":[72,"FC 24"],"Doğukan Sinik":[71,"FIFA 23"],"Enes Ünal":[82,"FC 24"],"Okay Yokuşlu":[78,"FIFA 20"],"Merih Demiral":[77,"FC 24"],"Çağlar Söyüncü":[80,"FIFA 22"],"Zeki Çelik":[79,"FIFA 22"],"Altay Bayındır":[78,"FIFA 23"],"Uğurcan Çakır":[80,"FIFA 23"],"Mert Günok":[77,"FIFA 21"],"Onur Kıvrak":[81,"FIFA 17"],"Tolga Zengin":[81,"FIFA 15"],"Alper Potuk":[77,"FIFA 18"],"Volkan Şen":[78,"FIFA 17"],"Sercan Yıldırım":[73,"FIFA 17"],"Fatih Tekke":[78,"FIFA 09"],"Gökdeniz Karadeniz":[76,"FIFA 16"],"Gökhan Ünal":[68,"FIFA 15"],"Selçuk İnan":[80,"FIFA 17"],"Semih Şentürk":[73,"FIFA 16"],"Gökhan Töre":[80,"FIFA 16"],"Olcay Şahan":[77,"FIFA 16"],"Cenk Tosun":[80,"FIFA 19"],"Batshuayi":[81,"FIFA 19"],"Aboubakar":[80,"FIFA 19"],"Demba Ba":[80,"FIFA 15"],"Webó":[76,"FIFA 15"],"Emenike":[80,"FIFA 15"],"Gomis":[81,"FIFA 20"],"Belhanda":[81,"FIFA 18"],"Feghouli":[81,"FIFA 16"],"Garry Rodrigues":[78,"FIFA 19"],"Amrabat":[79,"FIFA 21"],"Bruma":[81,"FIFA 18"],"Necati Ateş":[73,"FIFA 15"],"Mehmet Ekici":[78,"FIFA 17"],"Orkun Kökçü":[82,"FC 24"],"İsmail Yüksek":[72,"FC 24"],"Kerem Demirbay":[82,"FIFA 20"],"Mert Hakan Yandaş":[73,"FIFA 23"],"Berkan Kutlu":[70,"FIFA 22"],"Ali Lukunku":[72,"Tahmin"],"Hayrettin Demirbaş":[76,"Tahmin"],"Barış Özbek":[67,"FIFA 16"],"Mustafa Sarp":[73,"FIFA 11"],"Aydın Yılmaz":[72,"FIFA 15"],"Serkan Çalık":[67,"FIFA 11"],"Carrusca":[71,"FIFA 17"],"João Batista":[74,"Tahmin"],"Erman Kılıç":[71,"FIFA 16"],"Emrah Başsan":[74,"FIFA 17"],"Ömer Bayram":[72,"FIFA 21"],"Tarık Çamdal":[70,"FIFA 16"],"Salih Dursun":[70,"FIFA 19"],"Emre Çolak":[79,"FIFA 18"],"Koray Günter":[76,"FIFA 23"],"Semih Kaya":[79,"FIFA 15"],"Çağlar Birinci":[67,"FIFA 15"],"Yiğit Gökoğlan":[68,"Tahmin"],"Endoğan Adili":[62,"FIFA 17"],"İsmail Çipe":[64,"FIFA 21"],"Furkan Özçal":[68,"FIFA 18"],"Sercan Kaya":[70,"FIFA 16"],"Emre Güngör":[71,"FIFA 15"],"Orhan Ak":[61,"FIFA 15"],"Hakan Balta":[77,"FIFA 17"],"Guiza":[83,"FIFA 09"],"Josico":[65,"FUT 10"],"Maldonado":[72,"FIFA 15"],"Bienvenu":[67,"FIFA 17"],"Krasic":[73,"FIFA 15"],"Michael Frey":[75,"FIFA 23"],"Kemal Ademi":[67,"FC 24"],"Samatta":[79,"FIFA 20"],"Allahyar Sayyadmanesh":[68,"FC 24"],"Recep Niyaz":[70,"FIFA 22"],"Hakan Cinemre":[67,"FIFA 19"],"Beykan Şimşek":[68,"FIFA 22"],"Uygar Mert Zeybek":[66,"FIFA 19"],"Barış Alıcı":[73,"FIFA 19"],"Oğuz Kağan Güçtekin":[63,"FIFA 21"],"Emrecan Uzunhan":[62,"FC 24"],"Mustafa Pektemek":[74,"FIFA 15"],"Batuhan Karadeniz":[70,"FIFA 16"],"İbrahim Kaş":[70,"FIFA 09"],"Ali Kuçik":[62,"Tahmin"],"Dentinho":[74,"FIFA 20"],"Bebé":[76,"FIFA 17"],"Holosko":[73,"FIFA 15"],"Mehmet Akgün":[64,"FIFA 15"],"Tanju Kayhan":[68,"FIFA 16"],"Sezer Öztürk":[63,"FIFA 15"],"Sinan Bolat":[76,"FIFA 20"],"Utku Yuvakuran":[66,"FC 24"],"Ersan Gülüm":[76,"FIFA 16"],"Fatih Aksoy":[68,"FC 24"],"Kerim Frei":[76,"FIFA 17"],"Kenan Karaman":[73,"FIFA 21"],"Can Bozdoğan":[68,"FC 24"],"Güven Yalçın":[70,"FC 24"],"Orkan Çınar":[72,"FIFA 20"],"Lev Yaşin":[94,"FIFA 23 Prime Icon"],"Oliver Kahn":[94,"FIFA 05"],"Peter Schmeichel":[92,"FIFA 23 Prime Icon"],"Edwin van der Sar":[91,"FIFA 23 Prime Icon"],"Alessandro Nesta":[92,"FIFA 23 Prime Icon"],"Fabio Cannavaro":[92,"FIFA 23 Prime Icon"],"Franco Baresi":[93,"FIFA 23 Prime Icon"],"Javier Zanetti":[92,"FIFA 23 Prime Icon"],"Patrice Evra":[82,"FIFA 17"],"Ronald Koeman":[91,"FIFA 23 Prime Icon"],"Carlos Alberto":[92,"FIFA 23 Prime Icon"],"Michel Platini":[94,"Tahmin"],"Zico":[91,"FC 24 Icon"],"Ruud Gullit":[93,"FIFA 23 Prime Icon"],"Frank Rijkaard":[90,"FIFA 23 Prime Icon"],"Lothar Matthäus":[93,"FIFA 23 Prime Icon"],"Johan Neeskens":[90,"Tahmin"],"Michael Laudrup":[91,"FIFA 23 Prime Icon"],"Clarence Seedorf":[91,"FIFA 23 Prime Icon"],"Michael Ballack":[91,"FIFA 23 Prime Icon"],"George Weah":[89,"FUT 14"],"Marco van Basten":[93,"FIFA 23 Prime Icon"],"Gerd Müller":[94,"FIFA 23 Prime Icon"],"Eusébio":[93,"FIFA 23 Prime Icon"],"Romário":[90,"FUT 14"],"George Best":[93,"FIFA 23 Prime Icon"],"Garrincha":[94,"FIFA 23 Prime Icon"],"Ferenc Puskás":[94,"FIFA 23 Prime Icon"],"Alfredo Di Stéfano":[95,"Tahmin"],"Dennis Bergkamp":[92,"FIFA 23 Prime Icon"],"Alisson":[90,"FIFA 21"],"Thibaut Courtois":[90,"FC 24"],"Ederson":[89,"FIFA 23"],"Keylor Navas":[88,"FIFA 23"],"John Terry":[85,"FIFA 16"],"Rio Ferdinand":[90,"FIFA 23 Prime Icon"],"Nemanja Vidić":[90,"FIFA 23 Prime Icon"],"Gerard Piqué":[88,"FIFA 20"],"Dani Alves":[85,"FIFA 17"],"Jordi Alba":[87,"FIFA 20"],"Kyle Walker":[85,"FIFA 23"],"William Saliba":[87,"FC 26"],"Rúben Dias":[89,"FC 24"],"Xabi Alonso":[90,"FIFA 23 Prime Icon"],"Cesc Fàbregas":[87,"FIFA 16"],"Yaya Touré":[86,"FIFA 15"],"Guti":[87,"FIFA 06"],"Rodri":[89,"FC 24"],"Declan Rice":[85,"FC 24"],"Federico Valverde":[88,"FC 24"],"Martin Ødegaard":[87,"FC 24"],"Harry Kane":[90,"FC 24"],"Edinson Cavani":[89,"FIFA 19"],"Diego Forlán":[88,"FIFA 23 Hero"],"David Trezeguet":[91,"FIFA 23 Prime Icon"],"Adriano":[94,"FIFA 06"],"Robbie Keane":[80,"FIFA 17"],"Sadio Mané":[90,"FIFA 21"],"Ángel Correa":[83,"FIFA 23"],"Riyad Mahrez":[86,"FC 24"],"Volkan Babacan":[79,"FIFA 18"],"Ersin Destanoğlu":[75,"FIFA 23"],"Serkan Kırıntılı":[76,"FIFA 20"],"Servet Çetin":[71,"FIFA 16"],"Emre Aşık":[78,"FUT 10"],"Gökhan Zan":[75,"FIFA 15"],"İbrahim Üzülmez":[71,"FUT 10"],"İbrahim Toraman":[74,"FIFA 15"],"Ümit Özat":[77,"Tahmin"],"Fatih Akyel":[79,"Tahmin"],"Egemen Korkmaz":[78,"FIFA 15"],"Çağdaş Atan":[71,"FUT 11"],"Yıldıray Baştürk":[85,"FIFA 05"],"Tümer Metin":[79,"Tahmin"],"Hasan Şaş":[84,"FIFA 07"],"Ümit Davala":[81,"Tahmin"],"Emre Kılınç":[75,"FIFA 21"],"Ozan Tufan":[76,"FIFA 22"],"Tolga Ciğerci":[75,"FIFA 17"],"Ayhan Akman":[74,"FIFA 07"],"Yusuf Şimşek":[76,"FIFA 10"],"Ümit Karan":[77,"FIFA 10"],"İlhan Mansız":[82,"Tahmin"],"Tanju Çolak":[87,"Tahmin"],"Hami Mandıralı":[84,"Tahmin"],"Feyyaz Uçar":[84,"Tahmin"],"Aykut Kocaman":[84,"Tahmin"],"Oktay Derelioğlu":[81,"Tahmin"],"Arif Erdem":[80,"Tahmin"],"Nobre":[73,"FUT 10"],"Cenk Gönen":[74,"FIFA 15"],"Eray İşcan":[67,"FIFA 15"],"Serdar Kulbilge":[75,"FUT 10"],"Orkun Uşak":[71,"Tahmin"],"Emre Taşdemir":[71,"FIFA 21"],"Ömer Toprak":[84,"FIFA 17"],"Alpaslan Öztürk":[72,"FIFA 16"],"Ahmet Çalık":[75,"FIFA 17"],"Serdar Kurtuluş":[73,"FIFA 16"],"Uğur Uçar":[70,"FIFA 19"],"Hakan Aslantaş":[67,"FIFA 18"],"Bekir İrtegün":[75,"FIFA 15"],"Yekta Kurtuluş":[74,"FIFA 15"],"Ceyhun Gülselam":[72,"FIFA 18"],"Deniz Barış":[74,"Tahmin"],"Engin Baytar":[71,"FIFA 15"],"Kemal Aslan":[69,"FIFA 07"],"Veli Kavlak":[76,"FIFA 16"],"Murat Ceylan":[69,"FIFA 16"],"Sezer Badur":[69,"FIFA 16"],"Gökhan Süzen":[66,"FIFA 16"],"Oğuzhan Akgün":[64,"FIFA 20"],"Ömer Şişmanoğlu":[74,"FIFA 17"],"Muhammet Demir":[77,"FIFA 17"],"Yasin Öztekin":[75,"FIFA 16"],"Eren Derdiyok":[75,"FIFA 18"],"Sinan Kaloğlu":[66,"FIFA 16"],"İlhan Parlak":[69,"FIFA 20"],"Mehmet Batdal":[70,"FIFA 18"],"Zafer Biryol":[72,"FIFA 05"],"Diego":[82,"FIFA 15"],"Martin Škrtel":[82,"FIFA 17"],"Dominik Livaković":[82,"FC 24"],"Cédric Carrasso":[81,"FIFA 18"],"Felipe Melo":[81,"FIFA 15"],"Nuri Şahin":[81,"FIFA 16"],"Mathieu Valbuena":[81,"FIFA 19"],"A. Chedjou":[81,"FIFA 16"],"Adem Ljajić":[81,"FIFA 20"],"Maicon Pereira Roque":[81,"FIFA 19"],"Idriss Carlos Kameni":[80,"FIFA 18"],"Bruno Alves":[80,"FIFA 15"],"Jeremain Marciano Lens":[80,"FIFA 18"],"Rhodolfo":[80,"FIFA 17"],"Domagoj Vida":[80,"FIFA 20"],"Raúl Meireles":[79,"FIFA 15"],"Ryan Guno Babel":[79,"FIFA 19"],"Ó. Cardozo":[79,"FIFA 15"],"Mariano Ferreira Filho":[79,"FIFA 20"],"Souza":[79,"FIFA 19"],"Juraj Kucka":[79,"FIFA 19"],"Yunus Mallı":[79,"FIFA 19"],"Rachid Ghezzal":[79,"FIFA 23"],"Salih Özcan":[79,"FIFA 23"],"Sacha Boey":[79,"FC 24"],"Goran Pandev":[78,"FIFA 15"],"G. van der Wiel":[78,"FIFA 17"],"Fernandão":[78,"FIFA 16"],"Tolgay Ali Arslan":[78,"FIFA 17"],"Filip Novák":[78,"FIFA 21"],"P. Franco":[78,"FIFA 15"],"T. Bongonda":[78,"FIFA 18"],"Mbaye Diagne":[78,"FIFA 20"],"Aytaç Sulu":[78,"FIFA 17"],"Gedson Fernandes":[78,"FC 24"],"Victor Enok Nelsson":[78,"FC 24"],"Hamit Altıntop":[77,"FIFA 16"],"Stéphane M'Bia Etoundi":[77,"FIFA 16"],"Ján Ďurica":[77,"FIFA 18"],"Marko Marin":[77,"FIFA 16"],"Aatif Chahechouhe":[77,"FIFA 17"],"Josué":[77,"FIFA 17"],"Kaan Ayhan":[77,"FIFA 20"],"Willian Arão":[77,"FIFA 23"],"Anastasios Bakasetas":[77,"FIFA 23"],"Papa Alioune N'Diaye":[77,"FIFA 18"],"Vitor Hugo":[77,"FIFA 23"],"Abdülkerim Bardakçı":[80,"FC 26"],"V. Rosier":[77,"FIFA 23"],"Sebastian Szymański":[77,"FC 24"],"C. Luyindama":[77,"FIFA 20"],"Rodrigo Becão":[77,"FC 24"],"José Bosingwa":[76,"FIFA 16"],"Halil Altıntop":[76,"FIFA 17"],"Yalçın Ayhan":[76,"FIFA 17"],"Andreas Beck":[76,"FIFA 17"],"Nabil Dirar":[76,"FIFA 18"],"Ryan Henk Donk":[76,"FIFA 21"],"Kolbeinn Sigþórsson":[76,"FIFA 17"],"Omar Elabdellaoui":[76,"FIFA 21"],"Serdar Gürler":[76,"FIFA 19"],"Harun Tekin":[76,"FIFA 20"],"F. Castillo":[76,"FIFA 17"],"Ogenyi Eddy Onazi":[76,"FIFA 20"],"Dimitrios Pelkas":[76,"FIFA 22"],"Deniz Türüç":[76,"FIFA 20"],"Yusuf Erdoğan":[76,"FIFA 16"],"Şener Özbayraklı":[76,"FIFA 19"],"Ryan Kent":[76,"FC 24"],"Luan Peres Petroni":[76,"FC 24"],"Tetê":[76,"FC 24"],"Emmanuel Eboué":[75,"FIFA 15"],"Erkan Zengin":[75,"FIFA 16"],"Michal Kadlec":[75,"FIFA 16"],"Bilal Kısa":[75,"FIFA 16"],"Duško Tošić":[75,"FIFA 16"],"Özer Hurmacı":[75,"FIFA 17"],"Mahmut Tekdemir":[75,"FIFA 21"],"Fabiano":[75,"FIFA 17"],"Ramon Motta":[75,"FIFA 16"],"Jakup Jimmy Durmaz":[75,"FIFA 20"],"Jens Stryger Larsen":[75,"FIFA 23"],"Musa Çağıran":[75,"FIFA 19"],"Luis Pedro Cavanda":[75,"FIFA 16"],"Taxiarchis Fountas":[75,"FC 24"],"Tyler Dominic Boyd":[75,"FIFA 20"],"Ömer Ali Şahiner":[75,"FIFA 20"],"Dorukhan Toköz":[75,"FIFA 23"],"Abdülkadir Ömür":[75,"FIFA 23"],"Joaquín Fernández Moreno":[75,"FC 24"],"Amir Hadžiahmetović":[75,"FC 24"],"Miha Zajc":[75,"FC 24"],"Lincoln":[75,"FC 24"],"M. Saracchi":[75,"FIFA 21"],"Ivanildo Fernandes":[75,"FIFA 20"],"Miguel Crespo":[75,"FC 24"],"Mehmet Topuz":[74,"FIFA 15"],"İbrahim Akın":[74,"FIFA 16"],"Eren Albayrak":[74,"FIFA 18"],"Kévin Constant":[74,"FIFA 16"],"Aykut Demir":[74,"FIFA 17"],"Uğur Demirok":[74,"FIFA 18"],"Ali Çamdalı":[74,"FIFA 18"],"Mustapha Yatabaré":[74,"FIFA 15"],"Tunay Torun":[74,"FIFA 18"],"Douglas":[74,"FIFA 21"],"Martin Linnes":[74,"FIFA 21"],"Mustafa Yumlu":[74,"FIFA 17"],"Ezgjan Alioski":[74,"FIFA 23"],"Serdar Dursun":[74,"FIFA 23"],"Dimitrios Kourmpelis":[74,"FC 24"],"Bilal Başaçıkoğlu":[74,"FIFA 16"],"Günay Güvenç":[74,"FC 24"],"Emre Güral":[74,"FIFA 17"],"Bright Osayi-Samuel":[74,"FC 24"],"De Gea":[91,"FIFA 19"],"Jérôme Boateng":[90,"FIFA 17"],"Marc-André ter Stegen":[90,"FIFA 22"],"Giorgio Chiellini":[89,"FIFA 20"],"Mats Hummels":[89,"FIFA 19"],"Casemiro":[89,"FC 24"],"Kalidou Koulibaly":[89,"FIFA 20"],"Gianluigi Donnarumma":[89,"FIFA 22"],"Petr Čech":[88,"FIFA 17"],"Bastian Schweinsteiger":[88,"FIFA 15"],"Samir Handanovič":[88,"FIFA 21"],"Falcao":[88,"FIFA 15"],"Hugo Lloris":[88,"FIFA 20"],"Leonardo Bonucci":[88,"FIFA 18"],"Thiago":[88,"FIFA 18"],"Paul Pogba":[88,"FIFA 20"],"Lorenzo Insigne":[88,"FIFA 19"],"Raheem Sterling":[88,"FIFA 22"],"João Cancelo":[88,"FIFA 23"],"Bernardo Silva":[88,"FC 24"],"Ivan Rakitić":[87,"FIFA 19"],"Marek Hamšík":[87,"FIFA 19"],"Thomas Müller":[87,"FIFA 23"],"Ciro Immobile":[87,"FIFA 22"],"Marco Verratti":[87,"FIFA 23"],"Roberto Firmino":[87,"FIFA 21"],"Antonio Rüdiger":[87,"FIFA 23"],"Aymeric Laporte":[87,"FIFA 21"],"Mike Maignan":[87,"FC 24"],"Andrew Robertson":[87,"FIFA 23"],"Frenkie de Jong":[87,"FC 24"],"Trent Alexander-Arnold":[87,"FIFA 23"],"Jadon Sancho":[87,"FIFA 22"],"Gregor Kobel":[87,"FC 24"],"Andrea Barzagli":[86,"FIFA 17"],"Alejandro Darío Gómez":[86,"FIFA 21"],"Santi Cazorla":[86,"FIFA 17"],"Miranda":[86,"FIFA 18"],"Blaise Matuidi":[86,"FIFA 17"],"Naldo":[86,"FIFA 19"],"Sokratis":[86,"FIFA 18"],"Claudio Marchisio":[86,"FIFA 17"],"Dimitri Payet":[86,"FIFA 17"],"M. Benatia":[86,"FIFA 19"],"Javier Martínez Aginaga":[86,"FIFA 18"],"Yann Sommer":[86,"FIFA 21"],"Radja Nainggolan":[86,"FIFA 18"],"Diego Costa":[86,"FIFA 18"],"David Luiz":[86,"FIFA 18"],"Miralem Pjanić":[86,"FIFA 20"],"Ivan Perišić":[86,"FIFA 19"],"Jordan Henderson":[86,"FIFA 21"],"César Azpilicueta Tanco":[86,"FIFA 19"],"İlkay Gündoğan":[86,"FC 24"],"Kevin Trapp":[86,"FIFA 23"],"Daniel Parejo Muñoz":[86,"FC 24"],"Douglas Costa":[86,"FIFA 19"],"Alex Sandro":[86,"FIFA 19"],"Nemanja Matić":[86,"FIFA 19"],"N. Otamendi":[86,"FIFA 19"],"Bernd Leno":[86,"FIFA 17"],"Koen Casteels":[86,"FIFA 22"],"Alexandre Lacazette":[86,"FIFA 20"],"Raphaël Varane":[86,"FIFA 22"],"Gerard Moreno Balagueró":[86,"FIFA 22"],"Jamie Vardy":[86,"FIFA 22"],"Marcelo Brozović":[86,"FIFA 23"],"Sergej Milinković-Savić":[86,"FC 24"],"Nicolò Barella":[86,"FC 24"],"Marcos Llorente Moreno":[86,"FIFA 22"],"Ousmane Dembélé":[86,"FC 24"],"Milan Škriniar":[86,"FIFA 23"],"Christopher Nkunku":[86,"FC 24"],"Édouard Mendy":[86,"FIFA 23"],"Matthijs de Ligt":[86,"FC 24"],"Éder Gabriel Militão":[86,"FC 24"],"Sandro Tonali":[86,"FC 24"],"Rafael Leão":[86,"FC 24"],"R. Araujo":[86,"FC 24"],"J. Mascherano":[85,"FIFA 17"],"Kasper Peter Schmeichel":[85,"FIFA 22"],"Steve Mandanda":[85,"FIFA 17"],"Filipe Luís Kasmirski":[85,"FIFA 19"],"Laurent Koscielny":[85,"FIFA 17"],"Stéphane Ruffier":[85,"FIFA 18"],"C. Bravo":[85,"FIFA 17"],"A. Witsel":[85,"FIFA 20"],"Juan Mata":[85,"FIFA 15"],"Sami Khedira":[85,"FIFA 19"],"Willian":[85,"FIFA 17"],"G. Wijnaldum":[85,"FIFA 21"],"N. Gaitán":[85,"FIFA 17"],"Yacine Brahimi":[85,"FIFA 19"],"Péter Gulácsi":[85,"FIFA 23"],"Kieran Trippier":[85,"FC 24"],"Paulinho":[85,"FIFA 19"],"Roman Bürki":[85,"FIFA 20"],"Kamil Jacek Glik":[85,"FIFA 18"],"Javier Matías Pastore":[85,"FIFA 17"],"Mario Götze":[85,"FIFA 15"],"Danijel Subašić":[85,"FIFA 18"],"Iago Aspas Juncal":[85,"FC 24"],"Konstantinos Manolas":[85,"FIFA 20"],"Henrikh Mkhitaryan":[85,"FIFA 18"],"Koke":[85,"FIFA 22"],"Norberto Murara Neto":[85,"FIFA 20"],"Stefan de Vrij":[85,"FIFA 22"],"Luis Alberto":[85,"FIFA 21"],"Anthony Lopes":[85,"FIFA 20"],"Allan Marques Loureiro":[85,"FIFA 20"],"Memphis Depay":[85,"FIFA 23"],"Damián Emiliano Martínez":[85,"FC 24"],"John Stones":[85,"FC 24"],"Jorginho":[85,"FIFA 23"],"Serge David Gnabry":[85,"FIFA 23"],"Jack Grealish":[85,"FC 24"],"Y. Carrasco":[85,"FIFA 23"],"Saúl Ñíguez Esclápez":[85,"FIFA 20"],"Filip Kostić":[85,"FIFA 23"],"Hakim Ziyech":[85,"FIFA 21"],"Yassine Bounou":[85,"FC 24"],"Thomas Partey":[85,"FC 24"],"Ricardo Pereira":[85,"FIFA 21"],"Domenico Berardi":[85,"FC 24"],"Timo Werner":[85,"FIFA 21"],"Niklas Süle":[85,"FIFA 23"],"J. Giménez":[85,"FIFA 20"],"Nabil Fekir":[85,"FIFA 23"],"Giovanni Di Lorenzo":[85,"FC 24"],"C. Lenglet":[85,"FIFA 21"],"Marco Asensio Willemsen":[85,"FIFA 19"],"Marcos Javier Acuña":[85,"FC 24"],"Diogo Jota":[85,"FC 24"],"André Onana":[85,"FC 24"],"Onyinye Wilfred Ndidi":[85,"FIFA 22"],"Mikel Oyarzabal Ugarte":[85,"FIFA 22"],"Marcus Rashford":[85,"FC 24"],"Patrik Schick":[85,"FIFA 23"],"Alessandro Bastoni":[85,"FC 24"],"Jules Koundé":[85,"FC 24"],"Rodrygo":[85,"FC 24"],"Pepe Reina":[84,"FIFA 17"],"Daniele De Rossi":[84,"FIFA 15"],"Aritz Aduriz Zubeldia":[84,"FIFA 18"],"Jesús Navas González":[84,"FIFA 22"],"Klaas-Jan Huntelaar":[84,"FIFA 15"],"J. Hart":[84,"FIFA 17"],"Raúl Albiol Tortajada":[84,"FIFA 19"],"Hatem Ben Arfa":[84,"FIFA 17"],"M. Dembélé":[84,"FIFA 19"],"João Moutinho":[84,"FIFA 20"],"Gary Cahill":[84,"FIFA 18"],"Samir Nasri":[84,"FIFA 15"],"Salvatore Sirigu":[84,"FIFA 21"],"Ezequiel Marcelo Garay":[84,"FIFA 17"],"Daniel Andre Sturridge":[84,"FIFA 17"],"Lucas Pezzini Leiva":[84,"FIFA 21"],"Jonas Gonçalves Oliveira":[84,"FIFA 19"],"Rui Patrício":[84,"FIFA 21"],"É. Banega":[84,"FIFA 17"],"Sergio Asenjo Andrés":[84,"FIFA 19"],"Ralf Sebastian Fährmann":[84,"FIFA 18"],"Benedikt Höwedes":[84,"FIFA 17"],"Mario Mandžukić":[84,"FIFA 20"],"Bruno Soriano Llido":[84,"FIFA 18"],"Fernando Francisco Reges":[84,"FIFA 22"],"José Callejón":[84,"FIFA 20"],"Aaron James Ramsey":[84,"FIFA 17"],"Oscar":[84,"FIFA 16"],"Hulk":[84,"FIFA 16"],"Pedro":[84,"FIFA 18"],"Iker Muniain Goñi":[84,"FIFA 23"],"Kevin Strootman":[84,"FIFA 18"],"Chris Smalling":[84,"FC 24"],"Sergio Canales Madrazo":[84,"FIFA 23"],"Illarramendi":[84,"FIFA 19"],"Lukáš Hrádecký":[84,"FIFA 19"],"Ander Herrera Agüera":[84,"FIFA 18"],"Shkodran Mustafi":[84,"FIFA 18"],"J. Cuadrado":[84,"FIFA 19"],"J. Corona":[84,"FIFA 21"],"Idrissa Gana Gueye":[84,"FIFA 21"],"J. Martínez":[84,"FIFA 16"],"J. Matip":[84,"FIFA 23"],"Grzegorz Krychowiak":[84,"FIFA 17"],"Pizzi":[84,"FIFA 21"],"Mattia Perin":[84,"FIFA 19"],"Rodrigo Moreno Machado":[84,"FIFA 19"],"Dušan Tadić":[84,"FIFA 23"],"Wissam Ben Yedder":[84,"FIFA 23"],"Granit Xhaka":[84,"FIFA 17"],"Sergio Roberto Carnicer":[84,"FIFA 19"],"Timo Horn":[84,"FIFA 18"],"Lucas Digne":[84,"FIFA 22"],"Josip Iličić":[84,"FIFA 22"],"Morata":[84,"FIFA 18"],"Felipe Anderson":[84,"FIFA 20"],"Julian Draxler":[84,"FIFA 18"],"Harry Maguire":[84,"FIFA 22"],"Nick Pope":[84,"FC 24"],"Stefan Savić":[84,"FIFA 23"],"R. Jiménez":[84,"FIFA 21"],"Marcel Sabitzer":[84,"FIFA 22"],"F. Thauvin":[84,"FIFA 19"],"Edin Višća":[84,"FIFA 20"],"Luke Shaw":[84,"FIFA 22"],"Kepa":[84,"FIFA 20"],"Mateo Kovačić":[84,"FIFA 23"],"William Carvalho":[84,"FIFA 19"],"C. Bacca":[84,"FIFA 17"],"Matthias Ginter":[84,"FC 24"],"Felipe":[84,"FIFA 22"],"R. Guerreiro":[84,"FIFA 22"],"Adrien Rabiot":[84,"FC 24"],"Grimaldo":[84,"FC 24"],"N. Tagliafico":[84,"FIFA 21"],"Anthony Martial":[84,"FIFA 21"],"André Gomes":[84,"FIFA 17"],"Julian Brandt":[84,"FC 24"],"Alex Nicolao Telles":[84,"FIFA 21"],"Max Kruse":[83,"FIFA 20"],"Lucas Torreira":[82,"FC 24"],"Suk Hyun-jun":[78,"FIFA 17"],"Ferdi Kadıoğlu":[77,"FC 24"],"Ozan Kabak":[77,"FIFA 21"],"Eden Hazard":[91,"FIFA 20"],"Gonzalo Higuaín":[90,"FIFA 18"],"Diego Godín":[90,"FIFA 19"],"Alexis Sánchez":[89,"FIFA 18"],"Joshua Kimmich":[89,"FIFA 23"],"Pierre-Emerick Aubameyang":[88,"FIFA 20"],"Christian Eriksen":[88,"FIFA 20"],"Romelu Lukaku":[88,"FIFA 22"],"Marquinhos":[88,"FIFA 23"],"Fernandinho":[87,"FIFA 20"],"Jan Vertonghen":[87,"FIFA 20"],"Arturo Vidal":[87,"FIFA 18"],"Toby Alderweireld":[87,"FIFA 20"],"Wojciech Szczęsny":[87,"FIFA 22"],"David Alaba":[87,"FIFA 17"],"Samuel Umtiti":[87,"FIFA 19"],"Fabinho":[87,"FIFA 23"],"Leon Goretzka":[87,"FIFA 23"],"Lautaro Martínez":[87,"FC 24"],"Vincent Kompany":[86,"FIFA 17"],"Carlos Tevez":[86,"FIFA 16"],"Dani Carvajal":[86,"FIFA 21"],"Kingsley Coman":[86,"FIFA 23"],"Leroy Sané":[86,"FIFA 20"],"Theo Hernández":[85,"FC 24"],"Achraf Hakimi":[85,"FIFA 22"],"Kai Havertz":[85,"FIFA 21"],"Phil Foden":[85,"FC 24"],"Florian Wirtz":[89,"FC 26"],"Dele Alli":[84,"FIFA 20"],"Cole Palmer":[87,"FC 26"],"Raphinha":[89,"FC 26"],"Vitinha":[89,"FC 26"]}
const extraPlayers=[["Max Kruse","CF","Fenerbahçe","Germany","Left","180"],["Diego","CAM","Fenerbahçe","Brazil","Right","173"],["Martin Škrtel","CB","Fenerbahçe","Slovakia","Right","191"],["Lucas Torreira","CDM","Galatasaray","Uruguay","Right","166"],["Dominik Livaković","GK","Fenerbahçe","Croatia","Right","187"],["Cédric Carrasso","GK","Galatasaray","France","Right","187"],["Felipe Melo","CDM","Galatasaray","Brazil","Right","183"],["Nuri Şahin","CM","Borussia Dortmund","Turkey","Left","180"],["Mathieu Valbuena","LW","Fenerbahçe","France","Right","167"],["A. Chedjou","CB","Galatasaray","Cameroon","Right","184"],["Adem Ljajić","CAM","Beşiktaş","Serbia","Right","182"],["Maicon Pereira Roque","CB","Galatasaray","Brazil","Right","191"],["Idriss Carlos Kameni","GK","Fenerbahçe","Cameroon","Right","186"],["Bruno Alves","CB","Fenerbahçe","Portugal","Right","187"],["Jeremain Marciano Lens","RM","Beşiktaş","Netherlands","Right","178"],["Rhodolfo","CB","Beşiktaş","Brazil","Right","193"],["Domagoj Vida","CB","Beşiktaş","Croatia","Right","184"],["Raúl Meireles","CM","Fenerbahçe","Portugal","Right","180"],["Ryan Guno Babel","LM","Beşiktaş","Netherlands","Right","185"],["Ó. Cardozo","ST","Trabzonspor","Paraguay","Left","193"],["Mariano Ferreira Filho","RB","Galatasaray","Brazil","Right","177"],["Souza","CDM","Fenerbahçe","Brazil","Right","188"],["Juraj Kucka","CM","Trabzonspor","Slovakia","Right","186"],["Yunus Mallı","LM","VfL Wolfsburg","Turkey","Right","179"],["Rachid Ghezzal","RW","Beşiktaş","Algeria","Left","182"],["Salih Özcan","CDM","Borussia Dortmund","Turkey","Right","180"],["Sacha Boey","RB","Galatasaray","France","Right","178"],["Goran Pandev","CF","Galatasaray","North Macedonia","Left","184"],["G. van der Wiel","RB","Fenerbahçe","Netherlands","Right","181"],["Fernandão","ST","Fenerbahçe","Brazil","Right","192"],["Tolgay Ali Arslan","CM","Beşiktaş","Germany","Right","180"],["Suk Hyun-jun","ST","Trabzonspor","Korea Republic","Right","190"],["Filip Novák","LB","Fenerbahçe","Czech Republic","Left","184"],["P. Franco","CB","Beşiktaş","Colombia","Right","183"],["T. Bongonda","LW","Trabzonspor","Belgium","Left","177"],["Mbaye Diagne","ST","Galatasaray","Senegal","Right","191"],["Aytaç Sulu","CB","Darmstadt 98","Turkey","Right","183"],["Gedson Fernandes","CM","Beşiktaş","Portugal","Right","183"],["Victor Enok Nelsson","CB","Galatasaray","Denmark","Right","185"],["Hamit Altıntop","CDM","Galatasaray","Turkey","Right","183"],["Stéphane M'Bia Etoundi","CDM","Trabzonspor","Cameroon","Right","189"],["Ján Ďurica","CB","Trabzonspor","Slovakia","Left","188"],["Marko Marin","CAM","Trabzonspor","Germany","Right","170"],["Aatif Chahechouhe","CAM","Fenerbahçe","Morocco","Right","176"],["Josué","RM","Galatasaray","Portugal","Left","174"],["Kaan Ayhan","CB","Fortuna Düsseldorf","Turkey","Right","184"],["Willian Arão","CDM","Fenerbahçe","Brazil","Right","181"],["Anastasios Bakasetas","CAM","Trabzonspor","Greece","Left","181"],["Papa Alioune N'Diaye","CAM","Galatasaray","Senegal","Right","180"],["Vitor Hugo","CB","Trabzonspor","Brazil","Left","187"],["Abdülkerim Bardakçı","CB","Galatasaray","Turkey","Left","190"],["V. Rosier","RB","Beşiktaş","France","Right","175"],["Ferdi Kadıoğlu","RB","Fenerbahçe","Turkey","Right","174"],["Sebastian Szymański","CAM","Fenerbahçe","Poland","Left","174"],["C. Luyindama","CB","Galatasaray","Congo DR","Right","191"],["Rodrigo Becão","CB","Fenerbahçe","Brazil","Right","191"],["Ozan Kabak","CB","Schalke 04","Turkey","Right","186"],["José Bosingwa","RB","Trabzonspor","Portugal","Right","183"],["Halil Altıntop","CAM","FC Augsburg","Turkey","Right","186"],["Yalçın Ayhan","CB","İstanbul Başakşehir","Turkey","Right","192"],["Andreas Beck","RB","Beşiktaş","Germany","Right","180"],["Nabil Dirar","RM","Fenerbahçe","Morocco","Right","187"],["Ryan Henk Donk","CB","Galatasaray","Netherlands","Right","192"],["Kolbeinn Sigþórsson","ST","Galatasaray","Iceland","Right","186"],["Omar Elabdellaoui","RB","Galatasaray","Norway","Right","177"],["Serdar Gürler","RM","Huesca","Turkey","Right","173"],["Harun Tekin","GK","Fenerbahçe","Turkey","Right","187"],["F. Castillo","LM","Trabzonspor","Colombia","Right","173"],["Ogenyi Eddy Onazi","CDM","Trabzonspor","Nigeria","Right","173"],["Dimitrios Pelkas","LM","Fenerbahçe","Greece","Right","175"],["Deniz Türüç","RM","Fenerbahçe","Turkey","Left","177"],["Yusuf Erdoğan","LW","Trabzonspor","Turkey","Left","171"],["Şener Özbayraklı","RB","Fenerbahçe","Turkey","Right","171"],["Ryan Kent","LW","Fenerbahçe","England","Right","172"],["Luan Peres Petroni","CB","Fenerbahçe","Brazil","Left","190"],["Tetê","RM","Galatasaray","Brazil","Left","175"],["Emmanuel Eboué","RB","Galatasaray","Côte d'Ivoire","Right","178"],["Erkan Zengin","LW","Trabzonspor","Sweden","Right","180"],["Michal Kadlec","LB","Fenerbahçe","Czech Republic","Left","185"],["Bilal Kısa","CM","Galatasaray","Turkey","Left","180"],["Duško Tošić","LB","Beşiktaş","Serbia","Left","185"],["Özer Hurmacı","RM","Akhisar Belediyespor","Turkey","Right","174"],["Mahmut Tekdemir","CDM","İstanbul Başakşehir","Turkey","Right","178"],["Fabiano","GK","Fenerbahçe","Brazil","Right","197"],["Ramon Motta","LB","Beşiktaş","Brazil","Left","173"],["Jakup Jimmy Durmaz","CAM","Galatasaray","Sweden","Left","180"],["Jens Stryger Larsen","RB","Trabzonspor","Denmark","Right","180"],["Musa Çağıran","CDM","Rizespor","Turkey","Right","181"],["Luis Pedro Cavanda","RB","Trabzonspor","Belgium","Right","180"],["Taxiarchis Fountas","CF","Trabzonspor","Greece","Right","170"],["Tyler Dominic Boyd","RM","Beşiktaş","United States","Right","180"],["Ömer Ali Şahiner","RM","Konyaspor","Turkey","Right","175"],["Dorukhan Toköz","CM","Trabzonspor","Turkey","Right","180"],["Abdülkadir Ömür","CAM","Trabzonspor","Turkey","Left","168"],["Joaquín Fernández Moreno","CB","Trabzonspor","Spain","Right","190"],["Amir Hadžiahmetović","CDM","Beşiktaş","Bosnia and Herzegovina","Right","179"],["Miha Zajc","CM","Fenerbahçe","Slovenia","Right","178"],["Lincoln","CAM","Fenerbahçe","Brazil","Left","178"],["M. Saracchi","LB","Galatasaray","Uruguay","Left","172"],["Ivanildo Fernandes","CB","Trabzonspor","Portugal","Left","193"],["Miguel Crespo","CM","Fenerbahçe","Portugal","Right","183"],["Mehmet Topuz","RM","Fenerbahçe","Turkey","Right","181"],["İbrahim Akın","RM","Sivasspor","Turkey","Left","182"],["Eren Albayrak","LB","Konyaspor","Turkey","Left","179"],["Kévin Constant","LB","Trabzonspor","Guinea","Left","184"],["Aykut Demir","CB","Ankaraspor","Turkey","Right","182"],["Uğur Demirok","CB","Trabzonspor","Turkey","Right","190"],["Ali Çamdalı","CDM","Konyaspor","Turkey","Right","186"],["Mustapha Yatabaré","ST","Trabzonspor","Mali","Right","186"],["Tunay Torun","RM","İstanbul Başakşehir","Turkey","Right","176"],["Douglas","RB","Beşiktaş","Brazil","Right","171"],["Martin Linnes","RB","Galatasaray","Norway","Right","177"],["Mustafa Yumlu","CB","Trabzonspor","Turkey","Right","191"],["Ezgjan Alioski","LB","Fenerbahçe","North Macedonia","Left","172"],["Serdar Dursun","ST","Fenerbahçe","Turkey","Right","190"],["Dimitrios Kourmpelis","CDM","Trabzonspor","Greece","Right","181"],["Bilal Başaçıkoğlu","RW","Feyenoord","Turkey","Right","179"],["Günay Güvenç","GK","Galatasaray","Turkey","Right","187"],["Emre Güral","ST","Antalyaspor","Turkey","Left","187"],["Bright Osayi-Samuel","RB","Fenerbahçe","Nigeria","Right","175"],["Eden Hazard","LW","Real Madrid","Belgium","Right","175"],["De Gea","GK","Manchester United","Spain","Right","193"],["Gonzalo Higuaín","ST","Juventus","Argentina","Right","184"],["Diego Godín","CB","Atlético Madrid","Uruguay","Right","187"],["Jérôme Boateng","CB","FC Bayern München","Germany","Right","192"],["Marc-André ter Stegen","GK","FC Barcelona","Germany","Right","187"],["Giorgio Chiellini","CB","Juventus","Italy","Left","187"],["Mats Hummels","CB","FC Bayern München","Germany","Right","191"],["Alexis Sánchez","LM","Arsenal","Chile","Right","169"],["Casemiro","CDM","Manchester United","Brazil","Right","185"],["Kalidou Koulibaly","CB","Napoli","Senegal","Right","187"],["Joshua Kimmich","CDM","FC Bayern München","Germany","Right","177"],["Gianluigi Donnarumma","GK","Paris Saint Germain","Italy","Right","196"],["Petr Čech","GK","Arsenal","Czech Republic","Left","196"],["Bastian Schweinsteiger","CM","FC Bayern München","Germany","Right","183"],["Samir Handanovič","GK","Inter","Slovenia","Right","193"],["Falcao","ST","Manchester United","Colombia","Right","177"],["Hugo Lloris","GK","Tottenham Hotspur","France","Left","188"],["Leonardo Bonucci","CB","Milan","Italy","Right","190"],["Pierre-Emerick Aubameyang","ST","Arsenal","Gabon","Right","187"],["Thiago","CM","FC Bayern München","Spain","Right","174"],["Christian Eriksen","CAM","Tottenham Hotspur","Denmark","Right","181"],["Romelu Lukaku","ST","Chelsea","Belgium","Left","191"],["Paul Pogba","CM","Manchester United","France","Right","191"],["Lorenzo Insigne","LW","Napoli","Italy","Right","163"],["Raheem Sterling","LW","Manchester City","England","Right","170"],["Marquinhos","CB","Paris Saint Germain","Brazil","Right","183"],["João Cancelo","LB","Manchester City","Portugal","Right","182"],["Bernardo Silva","CM","Manchester City","Portugal","Left","173"],["Fernandinho","CDM","Manchester City","Brazil","Right","179"],["Ivan Rakitić","CM","FC Barcelona","Croatia","Right","184"],["Marek Hamšík","CM","Napoli","Slovakia","Right","183"],["Jan Vertonghen","CB","Tottenham Hotspur","Belgium","Left","189"],["Arturo Vidal","CDM","FC Bayern München","Chile","Right","180"],["Toby Alderweireld","CB","Tottenham Hotspur","Belgium","Right","186"],["Wojciech Szczęsny","GK","Juventus","Poland","Right","195"],["Thomas Müller","CAM","FC Bayern München","Germany","Right","185"],["Ciro Immobile","ST","Lazio","Italy","Right","185"],["David Alaba","LB","FC Bayern München","Austria","Left","180"],["Marco Verratti","CM","Paris Saint Germain","Italy","Right","165"],["Roberto Firmino","CF","Liverpool","Brazil","Right","181"],["Antonio Rüdiger","CB","Real Madrid","Germany","Right","190"],["Samuel Umtiti","CB","FC Barcelona","France","Left","182"],["Fabinho","CDM","Liverpool","Brazil","Right","188"],["Leon Goretzka","CM","FC Bayern München","Germany","Right","189"],["Aymeric Laporte","CB","Manchester City","France","Left","189"],["Mike Maignan","GK","Milan","France","Right","191"],["Andrew Robertson","LB","Liverpool","Scotland","Left","178"],["Frenkie de Jong","CM","FC Barcelona","Netherlands","Right","181"],["Trent Alexander-Arnold","RB","Liverpool","England","Right","180"],["Lautaro Martínez","ST","Inter","Argentina","Right","174"],["Jadon Sancho","RM","Manchester United","England","Right","180"],["Gregor Kobel","GK","Borussia Dortmund","Switzerland","Right","195"],["Andrea Barzagli","CB","Juventus","Italy","Right","187"],["Vincent Kompany","CB","Manchester City","Belgium","Right","192"],["Carlos Tevez","ST","Boca Juniors","Argentina","Right","173"],["Alejandro Darío Gómez","CAM","Atalanta","Argentina","Right","167"],["Santi Cazorla","CAM","Arsenal","Spain","Right","168"],["Miranda","CB","Inter","Brazil","Right","186"],["Blaise Matuidi","CDM","Paris Saint Germain","France","Left","175"],["Naldo","CB","Schalke 04","Brazil","Right","198"],["Sokratis","CB","Borussia Dortmund","Greece","Right","186"],["Claudio Marchisio","CM","Juventus","Italy","Right","180"],["Dimitri Payet","LM","West Ham United","France","Right","175"],["M. Benatia","CB","Juventus","Morocco","Right","189"],["Javier Martínez Aginaga","CB","FC Bayern München","Spain","Right","190"],["Yann Sommer","GK","Borussia Mönchengladbach","Switzerland","Right","183"],["Radja Nainggolan","CM","Roma","Belgium","Right","176"],["Diego Costa","ST","Chelsea","Spain","Right","186"],["David Luiz","CB","Chelsea","Brazil","Right","189"],["Miralem Pjanić","CM","Juventus","Bosnia and Herzegovina","Right","178"],["Ivan Perišić","LM","Inter","Croatia","Right","186"],["Jordan Henderson","CDM","Liverpool","England","Right","182"],["César Azpilicueta Tanco","CB","Chelsea","Spain","Right","178"],["İlkay Gündoğan","CM","FC Barcelona","Germany","Right","180"],["Kevin Trapp","GK","Eintracht Frankfurt","Germany","Right","189"],["Daniel Parejo Muñoz","CM","Villarreal","Spain","Right","182"],["Douglas Costa","LM","Juventus","Brazil","Left","172"],["Alex Sandro","LB","Juventus","Brazil","Left","180"],["Nemanja Matić","CDM","Manchester United","Serbia","Left","194"],["N. Otamendi","CB","Manchester City","Argentina","Right","183"],["Bernd Leno","GK","Bayer 04 Leverkusen","Germany","Right","190"],["Koen Casteels","GK","VfL Wolfsburg","Belgium","Left","197"],["Alexandre Lacazette","ST","Arsenal","France","Right","175"],["Raphaël Varane","CB","Manchester United","France","Right","191"],["Dani Carvajal","RB","Real Madrid","Spain","Right","173"],["Gerard Moreno Balagueró","ST","Villarreal","Spain","Left","180"],["Jamie Vardy","ST","Leicester City","England","Right","179"],["Kingsley Coman","LM","FC Bayern München","France","Right","179"],["Marcelo Brozović","CDM","Inter","Croatia","Right","181"],["Leroy Sané","LW","Manchester City","Germany","Left","183"],["Sergej Milinković-Savić","CM","Al Hilal","Serbia","Right","192"],["Nicolò Barella","CM","Inter","Italy","Right","175"],["Marcos Llorente Moreno","CM","Atlético Madrid","Spain","Right","184"],["Ousmane Dembélé","RW","Paris Saint Germain","France","Left","178"],["Milan Škriniar","CB","Inter","Slovakia","Right","188"],["Christopher Nkunku","CF","Chelsea","France","Right","175"],["Édouard Mendy","GK","Chelsea","Senegal","Right","197"],["Matthijs de Ligt","CB","FC Bayern München","Netherlands","Right","189"],["Éder Gabriel Militão","CB","Real Madrid","Brazil","Right","186"],["Sandro Tonali","CDM","Newcastle United","Italy","Right","181"],["Rafael Leão","LW","Milan","Portugal","Right","188"],["R. Araujo","CB","FC Barcelona","Uruguay","Right","188"],["J. Mascherano","CB","FC Barcelona","Argentina","Right","174"],["Kasper Peter Schmeichel","GK","Leicester City","Denmark","Right","189"],["Steve Mandanda","GK","Crystal Palace","France","Right","185"],["Filipe Luís Kasmirski","LB","Atlético Madrid","Brazil","Left","182"],["Laurent Koscielny","CB","Arsenal","France","Right","186"],["Stéphane Ruffier","GK","Saint-Étienne","France","Right","188"],["C. Bravo","GK","Manchester City","Chile","Right","184"],["A. Witsel","CDM","Borussia Dortmund","Belgium","Right","186"],["Juan Mata","CAM","Manchester United","Spain","Left","174"],["Sami Khedira","CM","Juventus","Germany","Right","189"],["Willian","RM","Chelsea","Brazil","Right","175"],["G. Wijnaldum","CM","Liverpool","Netherlands","Right","175"],["N. Gaitán","LM","Atlético Madrid","Argentina","Left","173"],["Yacine Brahimi","LM","Porto","Algeria","Right","175"],["Péter Gulácsi","GK","RB Leipzig","Hungary","Right","191"],["Kieran Trippier","RB","Newcastle United","England","Right","173"],["Paulinho","CM","Guangzhou Evergrande","Brazil","Right","181"],["Roman Bürki","GK","Borussia Dortmund","Switzerland","Right","187"],["Kamil Jacek Glik","CB","Monaco","Poland","Right","190"],["Javier Matías Pastore","CM","Paris Saint Germain","Argentina","Right","187"],["Mario Götze","CAM","FC Bayern München","Germany","Right","176"],["Danijel Subašić","GK","Monaco","Croatia","Right","191"],["Iago Aspas Juncal","ST","Celta de Vigo","Spain","Left","176"],["Konstantinos Manolas","CB","Napoli","Greece","Right","189"],["Henrikh Mkhitaryan","RM","Manchester United","Armenia","Right","177"],["Koke","CM","Atlético Madrid","Spain","Right","176"],["Norberto Murara Neto","GK","FC Barcelona","Brazil","Right","190"],["Stefan de Vrij","CB","Inter","Netherlands","Right","189"],["Luis Alberto","CAM","Lazio","Spain","Right","183"],["Anthony Lopes","GK","Olympique Lyonnais","Portugal","Left","184"],["Allan Marques Loureiro","CM","Napoli","Brazil","Right","175"],["Memphis Depay","CF","FC Barcelona","Netherlands","Right","176"],["Damián Emiliano Martínez","GK","Aston Villa","Argentina","Right","195"],["John Stones","CB","Manchester City","England","Right","188"],["Jorginho","CM","Chelsea","Italy","Right","180"],["Serge David Gnabry","RM","FC Bayern München","Germany","Right","176"],["Jack Grealish","LW","Manchester City","England","Right","180"],["Y. Carrasco","LM","Atlético Madrid","Belgium","Right","181"],["Saúl Ñíguez Esclápez","CM","Atlético Madrid","Spain","Left","184"],["Filip Kostić","LM","Juventus","Serbia","Left","184"],["Hakim Ziyech","CAM","Chelsea","Morocco","Left","181"],["Yassine Bounou","GK","Al Hilal","Morocco","Left","195"],["Thomas Partey","CDM","Arsenal","Ghana","Right","185"],["Ricardo Pereira","RB","Leicester City","Portugal","Right","175"],["Domenico Berardi","RW","Sassuolo","Italy","Left","183"],["Timo Werner","ST","Chelsea","Germany","Right","180"],["Niklas Süle","CB","Borussia Dortmund","Germany","Right","195"],["J. Giménez","CB","Atlético Madrid","Uruguay","Right","185"],["Nabil Fekir","CAM","Real Betis","France","Left","173"],["Giovanni Di Lorenzo","RB","Napoli","Italy","Right","183"],["C. Lenglet","CB","FC Barcelona","France","Left","186"],["Marco Asensio Willemsen","LW","Real Madrid","Spain","Left","182"],["Marcos Javier Acuña","LB","Sevilla","Argentina","Left","172"],["Diogo Jota","CF","Liverpool","Portugal","Right","178"],["André Onana","GK","Manchester United","Cameroon","Right","190"],["Onyinye Wilfred Ndidi","CDM","Leicester City","Nigeria","Right","183"],["Mikel Oyarzabal Ugarte","LW","Real Sociedad","Spain","Left","181"],["Marcus Rashford","LW","Manchester United","England","Right","186"],["Theo Hernández","LB","Milan","France","Left","184"],["Patrik Schick","ST","Bayer 04 Leverkusen","Czech Republic","Left","191"],["Achraf Hakimi","RB","Paris Saint Germain","Morocco","Right","181"],["Kai Havertz","CAM","Chelsea","Germany","Left","188"],["Alessandro Bastoni","CB","Inter","Italy","Left","190"],["Phil Foden","LW","Manchester City","England","Left","171"],["Jules Koundé","CB","FC Barcelona","France","Right","180"],["Rodrygo","RW","Real Madrid","Brazil","Right","174"],["Florian Wirtz","CAM","Bayer 04 Leverkusen","Germany","Right","177"],["Pepe Reina","GK","Napoli","Spain","Right","188"],["Daniele De Rossi","CDM","Roma","Italy","Right","185"],["Aritz Aduriz Zubeldia","ST","Athletic Club","Spain","Right","182"],["Jesús Navas González","RB","Sevilla","Spain","Right","172"],["Klaas-Jan Huntelaar","ST","Schalke 04","Netherlands","Right","186"],["J. Hart","GK","Torino","England","Right","196"],["Raúl Albiol Tortajada","CB","Napoli","Spain","Right","190"],["Hatem Ben Arfa","CAM","Paris Saint Germain","France","Left","178"],["M. Dembélé","CM","Tottenham Hotspur","Belgium","Left","185"],["João Moutinho","CM","Wolverhampton Wanderers","Portugal","Right","170"],["Gary Cahill","CB","Chelsea","England","Right","193"],["Samir Nasri","LM","Manchester City","France","Right","175"],["Salvatore Sirigu","GK","Torino","Italy","Right","192"],["Ezequiel Marcelo Garay","CB","Valencia","Argentina","Right","188"],["Daniel Andre Sturridge","ST","Liverpool","England","Left","188"],["Lucas Pezzini Leiva","CDM","Lazio","Brazil","Right","179"],["Jonas Gonçalves Oliveira","ST","Benfica","Brazil","Right","181"],["Rui Patrício","GK","Wolverhampton Wanderers","Portugal","Left","190"],["É. Banega","CAM","Inter","Argentina","Right","174"],["Sergio Asenjo Andrés","GK","Villarreal","Spain","Right","189"],["Ralf Sebastian Fährmann","GK","Schalke 04","Germany","Right","196"],["Benedikt Höwedes","CB","Schalke 04","Germany","Right","187"],["Mario Mandžukić","ST","Juventus","Croatia","Right","190"],["Bruno Soriano Llido","CM","Villarreal","Spain","Left","184"],["Fernando Francisco Reges","CDM","Sevilla","Brazil","Right","183"],["José Callejón","RM","Napoli","Spain","Right","178"],["Aaron James Ramsey","CM","Arsenal","Wales","Right","177"],["Oscar","CAM","Chelsea","Brazil","Right","179"],["Hulk","RW","Zenit St. Petersburg","Brazil","Left","180"],["Pedro","RW","Chelsea","Spain","Right","169"],["Iker Muniain Goñi","LM","Athletic Club","Spain","Right","170"],["Kevin Strootman","CM","Roma","Netherlands","Left","186"],["Chris Smalling","CB","Roma","England","Right","194"],["Sergio Canales Madrazo","RM","Real Betis","Spain","Left","176"],["Illarramendi","CM","Real Sociedad","Spain","Right","179"],["Lukáš Hrádecký","GK","Bayer 04 Leverkusen","Finland","Right","190"],["Ander Herrera Agüera","CM","Manchester United","Spain","Right","182"],["Shkodran Mustafi","CB","Arsenal","Germany","Right","184"],["J. Cuadrado","RM","Juventus","Colombia","Right","179"],["J. Corona","RM","Porto","Mexico","Right","173"],["Idrissa Gana Gueye","CDM","Paris Saint Germain","Senegal","Right","174"],["J. Martínez","ST","Atlético Madrid","Colombia","Right","185"],["J. Matip","CB","Liverpool","Cameroon","Right","194"],["Grzegorz Krychowiak","CDM","Paris Saint Germain","Poland","Right","186"],["Pizzi","RM","Benfica","Portugal","Right","177"],["Mattia Perin","GK","Juventus","Italy","Right","188"],["Rodrigo Moreno Machado","ST","Valencia","Spain","Left","182"],["Dušan Tadić","LW","Ajax","Serbia","Left","181"],["Wissam Ben Yedder","ST","Monaco","France","Right","170"],["Granit Xhaka","CM","Arsenal","Switzerland","Left","185"],["Sergio Roberto Carnicer","RB","FC Barcelona","Spain","Right","178"],["Timo Horn","GK","FC Köln","Germany","Left","192"],["Lucas Digne","LB","Everton","France","Left","178"],["Josip Iličić","CF","Atalanta","Slovenia","Left","190"],["Morata","ST","Chelsea","Spain","Right","189"],["Felipe Anderson","LM","West Ham United","Brazil","Right","175"],["Julian Draxler","LW","Paris Saint Germain","Germany","Right","187"],["Harry Maguire","CB","Manchester United","England","Right","194"],["Nick Pope","GK","Newcastle United","England","Right","199"],["Stefan Savić","CB","Atlético Madrid","Montenegro","Right","187"],["R. Jiménez","ST","Wolverhampton Wanderers","Mexico","Right","188"],["Marcel Sabitzer","CM","FC Bayern München","Austria","Right","178"],["F. Thauvin","RM","Olympique de Marseille","France","Left","179"],["Edin Višća","RM","İstanbul Başakşehir","Bosnia and Herzegovina","Right","172"],["Luke Shaw","LB","Manchester United","England","Left","181"],["Kepa","GK","Chelsea","Spain","Right","186"],["Mateo Kovačić","CM","Chelsea","Croatia","Right","176"],["William Carvalho","CDM","Real Betis","Portugal","Right","187"],["C. Bacca","ST","Milan","Colombia","Right","181"],["Matthias Ginter","CB","SC Freiburg","Germany","Right","189"],["Felipe","CB","Atlético Madrid","Brazil","Right","190"],["R. Guerreiro","LB","Borussia Dortmund","Portugal","Left","170"],["Adrien Rabiot","CM","Juventus","France","Left","191"],["Grimaldo","LWB","Bayer 04 Leverkusen","Spain","Left","171"],["Dele Alli","CAM","Tottenham Hotspur","England","Right","188"],["N. Tagliafico","LB","Ajax","Argentina","Left","172"],["Anthony Martial","ST","Manchester United","France","Right","184"],["André Gomes","CM","FC Barcelona","Portugal","Right","188"],["Julian Brandt","CAM","Borussia Dortmund","Germany","Right","185"],["Alex Nicolao Telles","LB","Porto","Brazil","Left","181"],["Cole Palmer","CAM","Chelsea","England","Left",189],["Raphinha","LW","FC Barcelona","Brazil","Left",176],["Vitinha","CM","Paris Saint Germain","Portugal","Right",172]]
const positionNames={GK:'Kaleci',CB:'Stoper',LB:'Sol bek',LWB:'Sol bek',RB:'Sağ bek',RWB:'Sağ bek',CM:'Merkez',CAM:'10 numara',CDM:'Ön libero',LM:'Sol kanat',RM:'Sağ kanat',RW:'Sağ kanat',LW:'Sol kanat',ST:'Santrfor',CF:'İkinci forvet'}
for(let [n,pos,c,country,foot,height] of extraPlayers){
let [q,edition]=overall[n];if(n==='Florian Wirtz'){c='Liverpool';pos='CAM'}
let r=pos==='GK'?0:pos.endsWith('B')?1:pos.endsWith('M')?2:3
profiles[n]={role:roles[r],club:c,quality:q}
natural[n]=positionNames[pos]
tiers[clampTier(q)].push(n)
career.set(n,edition+' kadrosunda '+c+' için '+q+' genel puanla yer aldı.')
details[n]=(foot==='Left'?'Sol':'Sağ')+' ayağını kullanıyor. Boyu '+height+' cm.|Oyun içindeki as mevkisi '+positionNames[pos].toLocaleLowerCase('tr')+'.'
}
function clampTier(q){return Math.max(0,Math.min(tiers.length-1,Math.floor((94-q)/5)))}
for(let [n,[q,source]] of Object.entries(overall)){if(profiles[n]){profiles[n].quality=q;profiles[n].edition=source}}
sets[0][2]=tiers.flat().join(',')
const forms=['4-3-3','4-4-2','4-2-3-1','3-5-2','3-4-3','5-3-2','4-1-4-1','4-3-1-2']
function layout(f){
let rows=f.split('-').map(Number),a=[{r:0,x:4,y:34,label:'KL'}]
rows.forEach((n,k)=>{
let r=!k?1:k===rows.length-1?3:2
let x=r===1?23:r===3?57:rows.length===3?40:k===1?34:47
for(let i=0;i<n;i++){
let wide=n>3&&(i===0||i===n-1),label=r===1?(wide?(i?'SĞB':'SLB'):'STP'):r===3?(n===3&&i!==1?(i?'SĞK':'SLK'):'SF'):wide?(i?'SĞO':'SLO'):rows.length===4&&k===2&&n<4?'OOS':rows.length===4&&k===1&&n<3?'DOS':'MO'
a.push({r,x:x+(wide&&r===1?4:0),y:68*(i+.5)/n,label})
}
});return a
}
let current=0,picked=-1,notice='',pools
const mainSlot={'Sağ bek':'SLB','Sol bek':'SLB','Santrfor':'SF','Stoper':'STP','Sağ kanat':'SLK','Sol kanat':'SLK','10 numara':'OOS','Merkez':'MO','Ön libero':'DOS','İkinci forvet':'SF','Kaleci':'KL'}
function fit(p,slot){return Math.max(12,p.q-(p.r===slot.r?(mainSlot[natural[p.name]]===slot.label?0:3):!p.r||!slot.r?32:Math.abs(p.r-slot.r)===2?15:8))}
function arrange(t){
let left=t.squad.slice(),a=layout(t.form),line=[]
for(let exact of [2,1,0])a.forEach((slot,i)=>{
if(line[i])return
let opts=left.filter(p=>exact===2?mainSlot[natural[p.name]]===slot.label:!exact||p.r===slot.r)
let best=opts.sort((p,q)=>fit(q,slot)-fit(p,slot))[0]
if(best){line[i]=best;left.splice(left.indexOf(best),1)}
})
t.squad=line
}
function changeTeam(i){current=i;picked=-1;ready()}
function formation(f){teams[current].form=f;picked=-1;ready()}
function swap(i){let a=teams[current].squad;if(picked<0)picked=i;else{[a[picked],a[i]]=[a[i],a[picked]];picked=-1}ready()}
function bestXI(){arrange(teams[current]);picked=-1;ready()}
function ready(){
stage='MAÇ ÖNCESİ'
let [a,b]=fixtures[0]
if(!fixtures[0].includes(current))current=a
let t=teams[current],line=layout(t.form),friends=t.squad.flatMap((p,i)=>t.squad.slice(i+1).filter(a=>familiar(p,a)).map(a=>esc(p.name)+' + '+esc(a.name)))
view('<div class=row>'+fixtures[0].map(i=>btn(esc(teams[i].name),'changeTeam('+i+')',current===i?'chosen':'')).join('')+'<select aria-label="Diziliş" style="width:auto" onchange="league.formation(this.value)">'+forms.map(f=>'<option '+(t.form===f?'selected':'')+'>'+f+'</option>').join('')+'</select>'+btn('Otomatik diz','bestXI()')+'</div><p>İki oyuncuya sırayla dokunarak yerlerini değiştir. Turuncu puan, mevki dışındaki gücü gösterir.</p><div class=board style="--team:'+t.color+'"><div class=pitch>'+line.map((o,i)=>{
let p=t.squad[i],name=esc(p.name)
return '<button class="spot '+(picked===i?'sel':'')+'" title="'+name+' · '+natural[p.name]+'" style="left:'+ (100-o.y/68*100)+'%;top:'+(o.r===0?91:o.r===1?72:o.r===3?10:o.x===40?41:o.x===34?52:31)+'%" onclick="league.swap('+i+')"><b>'+o.label+' · '+fit(p,o)+'</b><span>'+name+'</span></button>'
}).join('')+'</div><section><b>'+esc(t.name)+' · '+t.form+'</b>'+t.squad.map((p,i)=>'<button class="slotrow '+(picked===i?'sel':'')+'" onclick="league.swap('+i+')"><span>'+esc(p.name)+'<small>'+natural[p.name]+' · '+p.q+' · '+esc(profiles[p.name].edition)+'</small></span><strong style="color:'+(fit(p,line[i])===p.q?t.color:'#ffb25c')+'">'+line[i].label+' '+fit(p,line[i])+'</strong></button>').join('')+'</section></div><div class=row style="margin-top:10px">'+tag(a)+btn('Maçı başlat','play()','hot')+tag(b)+'</div><details><summary>Yedekler • 3 değişiklik hakkı · Uyumlu ikililer ('+friends.length+')</summary><p>'+friends.join(' · ')+'</p>'+t.bench.map(p=>'<p>'+esc(p.name)+' · '+natural[p.name]+' · '+p.q+'</p>').join('')+'</details>')
}
function candidate(r){
if(!pools[r].length)pools[r]=shuffle(Object.keys(profiles).filter(n=>profiles[n].role===roles[r]&&!deck.some(p=>p.name===n)&&!teams.some(t=>t.bench?.some(p=>p.name===n))))
let name=pools[r].pop();return {name,r,q:profiles[name].quality}
}
function begin(auto){
let field=box.querySelector('#xiBudget')
if(!auto&&!field.reportValidity())return
if(field.validity.valid)wallet=field.valueAsNumber
teams=Array.from(box.querySelectorAll('section')).filter(e=>!e.hidden).map((e,i)=>({name:e.querySelector('input').value.trim()||'Takım '+(i+1),color:colors[i],style:e.querySelector('select').selectedIndex,form:e.querySelector('.shape').value,cash:wallet||20,squad:[],pts:0,gf:0,ga:0}))
deck=[];idx=0;notice='';picked=-1;current=0;fixtures=teams.length===2?[[0,1]]:[[0,1],[1,2],[2,0]]
pools=roles.map(r=>shuffle(Object.keys(profiles).filter(n=>profiles[n].role===r)))
for(let t of teams)for(let slot of layout(t.form)){let p=candidate(slot.r);deck.push(p);if(auto)t.squad.push(p)}
for(let t of teams)t.bench=[0,1,2,3].map(r=>candidate(r))
if(auto){idx=deck.length;teams.forEach(arrange);ready()}else{shuffle(deck);deck.sort((a,b)=>(!a.r?0:1)-(!b.r?0:1));lot()}
}
const cap=i=>teams[i].cash
function lot(){
if(idx===deck.length){teams.forEach(arrange);return ready()}
out=teams.map(t=>t.squad.length>=11||(!deck[idx].r&&t.squad.some(p=>!p.r)))
turn=idx%teams.length
for(let k=0;k<teams.length;k++){
let i=(turn+k)%teams.length
if(!out[i]&&cap(i)>0){turn=i;lead=-1;price=0;return auction()}
}
while(out[turn])turn=(turn+1)%teams.length
lead=turn;price=0;award()
}
function award(){
let p=deck[idx++]
teams[lead].cash-=price
teams[lead].squad.push({...p,cost:price})
notice=tag(lead)+' · '+esc(p.name)+' · '+(price?price+' TL':'Ücretsiz')
lot()
}
function act(v){
if(stage!=='AÇIK ARTIRMA'||!Number.isInteger(v)||v<0||(lead<0&&v!==1))return
if(v===0)out[turn]=true
else{if(price+v>cap(turn))return;lead=turn;price+=v}
for(let k=1;k<teams.length;k++){
let j=(turn+k)%teams.length
if(!out[j]&&j!==lead){turn=j;return auction()}
}
award()
}
function cards(){return '<div class=deck>'+teams.map((t,i)=>'<section style="--team:'+t.color+'"><div class=line>'+tag(i)+'<b>'+(idx<deck.length?t.squad.length+'/11 · '+t.cash+' TL':styles[t.style])+'</b></div>'+t.squad.map(p=>'<div class=line><small>'+natural[p.name]+'</small>'+esc(p.name)+'<b>'+p.q+(p.cost?' · '+p.cost+'₺':'')+'</b></div>').join('')+'</section>').join('')+'</div>'}
function auction(){
stage='AÇIK ARTIRMA'
let p=deck[idx],max=cap(turn)-price
let controls=lead<0?btn('+1 TL ile aç','act(1)','hot'):(max>0?[1,2,3,4,5].filter(x=>x<=max).map(x=>btn('+'+x,'act('+x+')','hot')).join('')+'<form onsubmit="event.preventDefault();league.act(+this.elements[0].value)"><input style="width:100px" type=number aria-label="Artış" placeholder="+ TL" required min=1 max='+max+'><button>Artır</button></form>':'<small>Bakiyen bu teklifi geçmeye yetmiyor.</small>')+btn('Pas','act(0)')
view('<div class=focus><small>'+(idx+1)+' / '+deck.length+' · '+natural[p.name]+'</small><h2 style="display:flex;align-items:center;justify-content:center;gap:12px;font-size:clamp(22px,4vw,36px)"><span>'+esc(p.name)+'</span><strong aria-label="Güç '+p.q+'" style="flex:none;color:#10192b;background:#ffd24f;border-radius:12px;padding:6px 12px;font-size:clamp(27px,5vw,42px);line-height:1.1">'+p.q+'</strong></h2><p><b>'+esc(profiles[p.name].edition)+'</b></p><small>'+skillText(p)+'</small><p>'+(lead<0?'Zorunlu açılış · 1 TL':'En yüksek teklif · '+tag(lead)+' · <b>'+price+' TL</b>')+'</p><p>Sıra '+tag(turn)+' · Bakiye '+cap(turn)+' TL'+(lead>=0&&max>0?' · En fazla +'+max+' TL':'')+'</p><div class=row>'+controls+'</div><p>'+notice+'</p></div>'+cards())
}
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),base=[[4,34],[26,8],[22,26],[22,42],[26,60],[43,18],[38,34],[43,50],[55,12],[59,34],[55,56]]
const links=[
'Messi|David Villa|Xavi|Iniesta|Busquets|Gerard Piqué|Dani Alves|Puyol',
'Messi|Luis Suárez|Neymar|Xavi|Iniesta|Dani Alves|Busquets|Gerard Piqué|Jordi Alba',
'Cristiano Ronaldo|Benzema|Marcelo|Modrić|Kroos|Sergio Ramos|Keylor Navas|Bale',
'Salah|Sadio Mané|Van Dijk|Alisson',
'Rooney|Scholes|Nani|Rio Ferdinand|Nemanja Vidić|Patrice Evra|Edwin van der Sar',
'Muslera|Drogba|Sneijder|Burak Yılmaz|Selçuk İnan|Hakan Balta|Semih Kaya|Sabri Sarıoğlu',
'Volkan Demirel|Alex de Souza|Gökhan Gönül|Emre Belözoğlu|Selçuk Şahin|Semih Şentürk',
'Quaresma|Gökhan Gönül|Atiba|Talisca|Aboubakar|Cenk Tosun|Necip Uysal',
'Neuer|Lahm|Robben|Ribéry|Lewandowski|Xabi Alonso',
'Kroos|Modrić|Benzema|Vinícius Júnior|Thibaut Courtois|Federico Valverde',
'Messi|Neymar|Mbappé|Sergio Ramos|Di María',
'Ronaldinho|Messi|Xavi|Iniesta|Puyol|Eto’o',
'Buffon|Pirlo|Del Piero|Totti|Gennaro Gattuso|Fabio Cannavaro',
'Zidane|Figo|Ronaldo Nazário|Roberto Carlos|Beckham|Raúl|Casillas'
].map(a=>a.split('|'))
function familiar(a,b){return links.some(l=>l.includes(a.name)&&l.includes(b.name))}
const skillNames=['Hız','Şut','Pas','Fizik','Dripling','Savunma']
function attributes(p){
let seed=Array.from(p.name).reduce((x,c)=>(x*31+c.charCodeAt(0))>>>0,17)
let offsets=[[-19,-48,-12,3,-35,4],[-4,-27,-8,6,-17,6],[-5,-9,7,0,2,-5],[4,6,-7,-3,4,-30]][p.r]
let bonus={Messi:[1,5,8,-14,10,0],Mbappé:[15,3,0,0,3,0],Haaland:[7,10,-7,16,-9,0],Pirlo:[-17,1,14,-7,0,2],Kanté:[9,-6,0,6,0,17],Neymar:[8,1,0,-15,13,0],'Van Dijk':[2,0,2,10,0,9]}[p.name]||[]
return offsets.map((v,i)=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return clamp(p.q+v+(bonus[i]||0)+seed%13-6,15,99)})
}
function skillText(p){return skillNames.map((n,i)=>n+' '+attributes(p)[i]).join(' · ')}
function engine(pair){
const sides=pair.map(i=>teams[i]),ps=[],ref={x:48,y:41},b={x:52,y:34}
const m={ps,ref,ball:b,sides,log:[],events:[],marks:[],heat:[new Uint16Array(240),new Uint16Array(240)],bench:sides.map(t=>t.bench.slice()),used:[[],[]],form:sides.map(t=>t.form),tactic:sides.map(t=>t.style),time:0,msg:'Başlama vuruşu',freeze:0,frames:[],replay:null,stamp:0}
for(let k of ['corners','passes','saves','goals','fouls','shots','pos','xg','offside','yellow','red'])m[k]=[0,0]
let last,owner,target,age,shot,wait,off,first=Math.random()<.5?0:1,clock=0,travel=0,record=0,penalty=false,after=null
function place(p){
let o=layout(m.form[p.j])[p.i]
p.r=o.r;p.q=fit({...p,r:p.orig,q:p.raw},o);p.bx=p.j?105-o.x:o.x;p.by=p.j?68-o.y:o.y;p.style=m.tactic[p.j];p.label=o.label
}
function make(a,i,j,num){
let p={...a,raw:a.q,orig:a.r,i,j,num,d:j?-1:1,skills:attributes(a),energy:100,rating:6.2,yellow:0,phase:0,minutes:0}
place(p);p.x=p.bx;p.y=p.by;return p
}
sides.forEach((t,j)=>t.squad.forEach((a,i)=>ps.push(make(a,i,j,i+1))))
const active=j=>ps.filter(p=>p.j===j&&!p.red)
const stat=(p,i)=>clamp((p.skills[i]+p.q-p.raw)*(.67+.0033*p.energy),9,99)
function announce(msg,kind='play'){
m.msg=msg;m.stamp++;m.kind=kind
if(kind!=='play'){m.events.push([Math.ceil(m.time),msg]);m.signal=1.6}
}
function take(p,pass=false){
if(pass&&last&&last.j===p.j&&last!==p){m.passes[p.j]++;last.rating+=.035;if(m.time-(m.lastPass||0)>2.7&&m.kind!=='goal'){
m.lastPass=m.time;announce(last.name+' pasını verdi. '+p.name+(p.r===3?' savunmanın arkasına koşuyor.':' oyunu yönlendiriyor.'))
}}
m.player=p;owner=last=p;target=null;age=0;shot=false;off=null;penalty=false;b.x=p.x;b.y=p.y;b.z=0;b.vx=b.vy=0
}
function reset(j){
ps.forEach(p=>{p.x=p.j?105-(105-p.bx)*.8:p.bx*.8;p.y=p.by})
let p=active(j).filter(a=>a.i).sort((a,b)=>b.bx*b.d-a.bx*a.d)[0]
p.x=52.5;p.y=34;take(p);m.frames=[]
}
reset(first)
m.plan=(j,f,t)=>{m.form[j]=f;m.tactic[j]=t;active(j).forEach(place)}
m.sub=(j,i,k)=>{
let p=ps[j*11+i],a=m.bench[j][k]
if(!a||!p||p.red||m.used[j].length>=3)return
let n=make(a,i,j,12+m.used[j].length);n.x=p.x;n.y=p.y
m.bench[j].splice(k,1);m.used[j].push(p);ps[j*11+i]=n
if(last===p)last=n;if(owner===p)owner=n;if(target===p)target=n;if(m.player===p)m.player=n
announce(p.name+' çıktı · '+n.name+' girdi','sub')
}
m.resume=()=>{m.half=true;ps.forEach(p=>p.energy=Math.min(100,p.energy+12));reset(1-first);m.freeze=0;after=null;announce('İkinci yarı başladı','whistle')}
function kick(x,y,v,t,exempt=false){
let d=Math.max(.1,Math.hypot(x-b.x,y-b.y)),k=v/d
b.vx=(x-b.x)*k;b.vy=(y-b.y)*k;travel=d/v;target=t;shot=!t;owner=null;wait=.11;age=0;off=null
let j=last.j
if(t&&!exempt){
let line=active(1-j).map(a=>a.x*last.d).sort((a,b)=>b-a)[1]
if(t.x*last.d>Math.max(line,b.x*last.d,52.5*last.d)+.08)off=t.name
}
if(shot){
let distance=Math.hypot(b.x-(j?0:105),b.y-34),angle=Math.abs(b.y-34)
let xg=penalty?.76:clamp(.64*Math.exp(-distance/16)*(1-angle/45),.025,.65)
m.shots[j]++;m.xg[j]+=xg;m.marks.push({x:b.x,y:b.y,j,xg,name:last.name})
if(!penalty)announce(last.name+' kaleyi yokladı!')
}
}
function restart(j,x,y,label){
let p=active(j).filter(a=>a.i).sort((a,b)=>dist(a,{x,y})-dist(b,{x,y}))[0]
p.x=x;p.y=y;take(p)
let to=active(j).filter(a=>a.i&&a!==p).sort((a,b)=>dist(a,p)-dist(b,p))[0]
if(label==='Korner'){m.corners[j]++;to=active(j).find(a=>a.r===3&&a!==p)||to;to.x=j?10:95;to.y=31+Math.random()*6}
for(let a of active(1-j))if(a.i&&dist(a,p)<5)a.x=clamp(p.x+(p.x<52?6:-6),1,104)
if(label!=='Faul'&&label!=='Ofsayt')announce(label+' · '+p.name)
m.freeze=label==='Faul'?1.4:.7
if(label==='Faul'&&dist(p,{x:j?0:105,y:34})<25)kick(j?0:105,34+(Math.random()-.5)*9,25,null)
else kick(to.x,to.y,21,to,true)
}
function foul(a,j){
m.fouls[a.j]++;a.rating-=.18
let pen=Math.abs(b.y-34)<20.16&&(j?b.x<16.5:b.x>88.5),card='',roll=Math.random()
if(roll<.43&&active(a.j).length>7){
if(a.yellow||roll<.05){a.red=true;m.red[a.j]++;card='Kırmızı kart';a.rating-=1.6}
else{a.yellow=1;m.yellow[a.j]++;card='Sarı kart';a.rating-=.4}}
announce((card||'Faul')+' · '+a.name+(pen?' · Penaltı!':''),a.red?'red':card?'yellow':'whistle')
if(!pen)return restart(j,b.x,b.y,'Faul')
let taker=active(j).filter(p=>p.i).sort((a,b)=>stat(b,1)-stat(a,1))[0]
for(let p of ps)if(p.i)p.x=j?Math.max(p.x,20):Math.min(p.x,85)
taker.x=j?11:94;taker.y=34;take(taker);penalty=true
let keeper=ps[(1-j)*11];keeper.x=j?1:104;keeper.y=34+Math.random()*5-2.5
m.freeze=1.7;kick(j?0:105,34+(Math.random()<.5?-1:1)*(1+Math.random()*2.9),28,null)
}
function move(p,x,y,v,dt){
let dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy),k=Math.min(1,v*dt/(d||1))
p.x=clamp(p.x+dx*k,1,104);p.y=clamp(p.y+dy*k,1,67)
p.phase=(p.phase||0)+d*k*1.85;p.run=d>.35;p.face=dx<0?-1:1
}
function snap(){
m.frames.push({ps:ps.map(p=>({x:p.x,y:p.y,num:p.num,j:p.j,i:p.i,phase:p.phase,face:p.face,red:p.red,yellow:p.yellow})),ref:{...ref},ball:{...b},player:{...m.player}})
if(m.frames.length>60)m.frames.shift()
}
m.step=dt=>{
if(m.freeze>0){m.freeze-=dt;return}
if(after){after();after=null}
clock+=dt;record+=dt;m.signal=Math.max(0,(m.signal||0)-dt)
m.time=Math.min(90,m.time+dt*.65);m.pos[last.j]+=dt*.65;age+=dt;wait-=dt
let j=last.j,near=active(1-j).filter(p=>p.i).sort((a,c)=>dist(a,b)-dist(c,b)),mates=active(j).filter(p=>p.i)
if(record>.06){record=0;snap();m.heat[j][clamp(Math.floor(b.y/68*12),0,11)*20+clamp(Math.floor(b.x/105*20),0,19)]++}
move(ref,clamp(b.x*.82+10,13,92),clamp(b.y+(b.y<34?9:-9),9,59),6.4,dt)
for(let p of ps){
if(p.red)continue
let atk=p.j===j,press=p.style===1,fast=p.style===2,v=3.9+stat(p,0)*.039
p.minutes+=dt*.65;p.energy=Math.max(12,p.energy-dt*(p.i?(.14+(press?.13:0)+(p.run?.1:0))*(1.33-p.skills[3]*.004):.07))
let x=p.bx+(b.x-52.5)*.52+p.d*(atk?(fast&&p.r===3?22:13):(press?1:-9)),y=p.by+(b.y-34)*.32
if(!p.i){x=p.bx;y=clamp(34+(b.y-34)*.42,30,38);v=penalty?1:5}
else if(p===target){x=b.x+b.vx*.23;y=b.y+b.vy*.23;v+=1}
else if(!atk&&(p===near[0]||p===near[1]&&press)){x=b.x;y=b.y;v+=.5}
else if(!atk&&p.r===1){let mark=mates.reduce((a,c)=>dist(c,p)<dist(a,p)?c:a);if(dist(mark,p)<15){x=x*.45+(mark.x-p.d*2)*.55;y=y*.35+mark.y*.65}}
else if(atk&&p.r>1){
let run=Math.sin(clock*.86+p.i*2)
x+=p.d*(p.r===3?6:3)*run;y+=Math.cos(clock*.91+p.i)*5
for(let a of near)if(dist(a,p)<6)y+=p.y>a.y?3:-3
}
if(p===owner){
let goal=p.j?0:105,d=Math.hypot(goal-p.x,34-p.y),gap=dist(p,near[0])
if(p.i)move(p,goal,34+Math.sin(clock*1.8)*6,v*(.7+stat(p,4)*.0026),dt)
b.x=p.x;b.y=p.y
if(p.i&&age>.1&&gap<2.3&&d<16.5&&Math.random()<dt*.58){foul(near[0],j);return}
if(age>.32&&p.i&&d<23&&(d<10||gap<2.1&&d<16||age>2.15)){kick(goal,34+(Math.random()-.5)*(14-stat(p,1)*.075),19+stat(p,1)*.11,null)}
else if(age>.45&&(!p.i||gap<3.6&&d>22||age>2.25)){
let best=-Infinity,to
for(let a of mates)if(a!==p&&dist(a,p)<(p.i?37:60)){
let rank=(a.x-p.x)*p.d*.75+Math.min(10,...near.map(o=>dist(o,a)))-dist(a,p)*.28+Math.random()*5+(familiar(p,a)?3:0)
if(rank>best){best=rank;to=a}}
if(to&&(best>1||gap<2.8||!p.i)){
let error=(100-stat(p,2))*.052*(familiar(p,to)?.55:1),lead=to.r===3&&best>8?3:0
kick(clamp(to.x+p.d*lead,1,104),to.y+error*(Math.random()-.5),15+stat(p,2)*.08,to,!p.i)
}}
}else move(p,x,y,v,dt)
}
if(owner){
let a=near[0],duel=(stat(a,5)+stat(a,3))/(stat(owner,4)+stat(owner,3))
if(owner.i&&age>.32&&dist(a,owner)<1.95&&Math.random()<dt*2.6*duel){
if(Math.random()<(a.style===1?.28:.17))return foul(a,j)
a.rating+=.14;take(a);announce(a.name+' topu kaptı')}
return
}
b.x+=b.vx*dt;b.y+=b.vy*dt;b.z=Math.max(0,Math.sin(Math.PI*Math.min(1,age/travel)))*(shot?.75:1.2)
if(b.x<=0||b.x>=105||b.y<0||b.y>68){
let g=b.x<=0?1:0
if((b.x<=0||b.x>=105)&&Math.abs(b.y-34)<3.66){
m.goals[g]++;if(shot)m.marks.at(-1).goal=true
last.rating+=g===last.j?1.3:-1;ps[(1-g)*11].rating-=.32
m.log.push({j:g,name:last.name+(last.j!==g?' (kendi kalesine)':''),min:Math.ceil(m.time)})
announce('GOL! '+last.name+' · '+Math.ceil(m.time)+'′','goal');snap();m.replay=m.frames.slice();m.freeze=1.6;after=()=>{reset(1-g);announce('Santra')}
}else if(b.y<0||b.y>68)restart(1-j,clamp(b.x,2,103),b.y<0?1:67,'Taç')
else if(g!==j)restart(g,g?1:104,b.y<34?1:67,'Korner')
else{announce('Kale vuruşu');take(ps[(1-j)*11]);m.freeze=.45}
return}
if(wait>0)return
for(let p of ps){
let r=dist(p,b)
if(p.red||p===last||r>3.5||shot&&p.j===j)continue
if(!p.i&&shot&&r<(penalty?.55:.85)+p.q*.0105){
m.saves[p.j]++;p.rating+=.24
if(Math.random()<.38){restart(j,j?1:104,b.y<34?1:67,'Korner');return}
take(p);announce(p.name+' kurtardı!');return}
if(r<(p===target?2.25:shot?.64:1.2)){
if(p===target&&off){m.offside[j]++;announce('Ofsayt · '+off,'whistle');restart(1-j,p.x,p.y,'Ofsayt');return}
if(p.j!==j){p.rating+=.08;announce(p.name+' araya girdi')}
take(p,!shot);return}
}
}
return m
}
let background,voice=false,audioCtx,wind,volume,replayAt=-1,spoken=-1
function stadium(){
let field=document.createElement('canvas');field.width=2160;field.height=1440
let c=field.getContext('2d');c.setTransform(18,0,0,18,135,108)
let seed=3231,rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
c.fillStyle='#0b1325';c.fillRect(-8,-6,121,80)
for(let row=0;row<7;row++)for(let i=0;i<275;i++){
let x=i*.44-7,y=row*.46
for(let [a,b] of [[x,y-6],[x,71+y],[y-7.5,x],[109.3+y,x]]){
c.fillStyle=rnd()<.42?teams[fixtures[0][+(a>52)]].color:['#f7f5e6','#8d94af','#33456b','#202e4d','#525a71'][Math.floor(rnd()*5)]
c.fillRect(a,b,.29,.31)
}}
c.fillStyle='#162a35';c.fillRect(-4.5,-3.1,114,74.2)
c.textAlign='center';c.font='bold .82px Arial'
for(let x=0;x<10;x++)for(let y of [-2.52,69.28]){
c.fillStyle=['#172757','#eec44f','#32245a','#dce4f3'][x%4];c.fillRect(x*10.8-1.5,y,10.65,1.29)
c.fillStyle=x%2?'#0e1731':'white';c.fillText(x%2?'KAPIŞ KAPIŞ':'XI  •  ARENA',x*10.8+3.85,y+.94)
}
for(let i=0;i<14;i++){c.fillStyle=i%2?'#228050':'#268b56';c.fillRect(i*7.5,0,7.52,68)}
for(let i=0;i<135000;i++){c.fillStyle=rnd()>.5?'#eaffee13':'#04152516';c.fillRect(rnd()*105,rnd()*68,.05+rnd()*.11,.05)}
let light=c.createRadialGradient(52,32,5,52,32,64);light.addColorStop(0,'#b6e95c21');light.addColorStop(.72,'#15393611');light.addColorStop(1,'#03172f88');c.fillStyle=light;c.fillRect(0,0,105,68)
function line(x,y,u,v){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
function arc(x,y,r,a=0,b=7){c.beginPath();c.arc(x,y,r,a,b);c.stroke()}
c.strokeStyle='#f5ffead9';c.lineWidth=.17;c.strokeRect(0,0,105,68);line(52.5,0,52.5,68);arc(52.5,34,9.15);arc(52.5,34,.18)
for(let x of [0,105]){
c.save();c.translate(x,0);if(x)c.scale(-1,1)
c.strokeRect(0,13.84,16.5,40.32);c.strokeRect(0,24.84,5.5,18.32);arc(11,34,.17);arc(11,34,9.15,-.923,.923)
arc(0,0,1,0,Math.PI/2);arc(0,68,1,-Math.PI/2,0)
c.fillStyle='#ffcc40';c.fillRect(-.1,-.55,.6,.5);c.fillRect(-.1,68,.6,.5)
c.fillStyle='#fff3';c.fillRect(-2.7,30.34,2.7,7.32)
c.lineWidth=.055
for(let z=0;z<=7.32;z+=.38)line(-2.7,30.34+z,0,30.34+z)
for(let z=-2.7;z<0;z+=.36)line(z,30.34,z,37.66)
c.lineWidth=.23;c.strokeStyle='white';c.strokeRect(-2.7,30.34,2.7,7.32)
c.restore()
}
return field
}
function draw(frame=match){
let c=box.querySelector('canvas').getContext('2d'),m=match
c.setTransform(1,0,0,1,0,0);c.drawImage(background,0,0);c.setTransform(18,0,0,18,135,108)
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function shade(x,y,w){c.fillStyle='#02192566';c.beginPath();c.ellipse(x+.32,y,w,.44,0,0,7);c.fill()}
function human(p,official=false){
let kit=official?'#ffe04f':!p.i?(p.j?'#e5fb65':'#ff9e46'):teams[fixtures[0][p.j]].color,ink=official?'#131821':'#0c2038',step=Math.sin(p.phase||0)*.44
c.save();c.translate(p.x,p.y);shade(0,1.2,1.35)
if(!official&&p.num===frame.player.num&&p.j===frame.player.j){c.strokeStyle='#ffe762';c.lineWidth=.16;c.beginPath();c.ellipse(0,.86,1.8,.84,0,0,7);c.stroke()}
for(let sign of [-1,1]){
let x=.46*sign,y=sign*step
c.fillStyle=ink;c.fillRect(x-.24,.43,.48,.85+y);c.fillStyle=kit;c.fillRect(x-.21,.96+y,.42,.35);c.fillStyle='#081728';c.fillRect(x-.28+.1*(p.face||1),1.29+y,.62,.22)
let arm=-.38-y;dot(sign*1.12,arm+.42,.24,'#d59a70');c.fillStyle=kit;c.fillRect(sign*1.03-.25,arm-.43,.5,.74)
}
c.fillStyle=ink;c.fillRect(-.93,-1.08,1.86,1.92)
c.fillStyle=kit;c.fillRect(-.83,-1,1.66,1.57);if(!official){c.fillStyle='#fffe';c.fillRect(-.82,-.95,.12,1.5);c.fillRect(.7,-.95,.12,1.5)}c.fillStyle='#ffffff69';c.fillRect(-.8,-.96,1.6,.18)
c.fillStyle=ink;c.fillRect(-.73,.57,1.46,.35)
c.font='900 1.12px Arial';c.textAlign='center';c.fillText(official?'R':p.num,0,.29)
dot(0,-1.3,.56,'#c98c61');dot(-.03,-1.5,.51,'#302326')
if(p.yellow){c.fillStyle='#ffe84e';c.fillRect(.88,-1.9,.51,.7)}
if(official&&m.signal>0&&['yellow','red'].includes(m.kind)){c.fillStyle=m.kind==='red'?'#ff353b':'#ffe14e';c.fillRect(1,-3,1.1,1.65)}
c.restore()
}
for(let p of frame.ps)if(!p.red)human(p)
human(frame.ref,true)
let a=frame.player,b=frame.ball
c.font='bold 1.54px Arial';c.textAlign='center'
let tw=c.measureText(a.name).width+2,tx=clamp(a.x,tw/2,105-tw/2),ty=a.y<5?a.y+4.5:a.y-3.2
c.fillStyle='#061324ed';c.beginPath();c.roundRect(tx-tw/2,ty-1.55,tw,2.26,.5);c.fill();c.fillStyle='white';c.fillText(a.name,tx,ty)
let x=b.x+(Math.abs(b.vx)<.01?a.d*1.23:0),y=b.y+.6-(b.z||0)
shade(x,b.y+.95,.57);dot(x,y,.69,'#0b182b');dot(x,y,.59,'white');dot(x,y,.23,'#172639')
for(let i=0;i<5;i++){let r=i*1.257+b.x;dot(x+.5*Math.cos(r),y+.5*Math.sin(r),.12,'#172639')}
if(frame!==m||m.kind==='goal'&&m.freeze>0){c.fillStyle='#071729ea';c.fillRect(41,2,23,4.2);c.fillStyle='#ffd349';c.font='bold 2.2px Arial';c.fillText(frame!==m?'▶  TEKRAR  ·  0.5×':'G O L !',52.5,4.95)}
let panel=box.querySelector('.tvGoals')
panel.textContent=m.goals.join(' – ');panel.classList.toggle('hit',m.kind==='goal')
box.querySelector('.tvTimer small').textContent=frame!==m?'TEKRAR':m.half?'2. YARI':'1. YARI'
box.querySelector('.tvTimer time').textContent=String(Math.floor(m.time)).padStart(2,'0')+':'+String(Math.floor(m.time%1*60)).padStart(2,'0')
let pct=Math.round(100*m.pos[0]/(m.time||1))
if(!box.querySelector('.event').textContent)box.querySelector('.event').textContent=commentary(m)
box.querySelector('.stats').textContent='Şut '+m.shots.join(' – ')+'   •   Top %'+pct+' / %'+(100-pct)
if(m.stamp!==spoken){
spoken=m.stamp;let line=commentary(m)
box.querySelector('.event').textContent=line
studioEvent(m)
callGame()
}
}
function silence(){
if(volume){volume.gain.cancelScheduledValues(audioCtx.currentTime);volume.gain.value=0}
hush()
}
function callGame(){
if(!voice)return
try{
let a=audioCtx
volume.gain.setTargetAtTime(match.kind==='goal'?.32:.047,a.currentTime,.1)
if(match.kind==='goal')volume.gain.setTargetAtTime(.05,a.currentTime+2,.6)
if(match.kind!=='play'&&match.kind!=='sub'){
let o=a.createOscillator(),g=a.createGain();o.frequency.value=2180;g.gain.value=.035;o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.23)
}
}catch{}
}
function audioOn(el){
if(voice){volume.gain.cancelScheduledValues(audioCtx.currentTime);volume.gain.value=0;voice=false;el.textContent='Tribün aç';return}
try{
if(!audioCtx){
let a=audioCtx=new (window.AudioContext||window.webkitAudioContext)(),buf=a.createBuffer(1,a.sampleRate*3,a.sampleRate),data=buf.getChannelData(0)
for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(.8+.2*Math.sin(i*6.28/a.sampleRate))
wind=a.createBufferSource();wind.buffer=buf;wind.loop=true;volume=a.createGain();let f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=625;f.Q.value=.8;wind.connect(f);f.connect(volume);volume.connect(a.destination);wind.start()
}
audioCtx.resume();voice=true;el.textContent='Tribün kapat';callGame()
}catch{el.textContent='Ses desteklenmiyor'}
}
function tactics(j=0){
cancelAnimationFrame(raf);silence()
let m=match,side=m.sides[j],players=m.ps.filter(a=>a.j===j&&!a.red),subs=m.bench[j],left=3-m.used[j].length
stage='TAKTİK'
view('<div class=row>'+fixtures[0].map((i,k)=>btn(esc(teams[i].name),'tactics('+k+')',k===j?'chosen':'')).join('')+btn('Maça dön','backGame()','hot')+'</div><div class=deck><label>Diziliş<select onchange="league.plan('+j+',this.value,null)">'+forms.map(f=>'<option '+(m.form[j]===f?'selected':'')+'>'+f+'</option>').join('')+'</select></label><label>Oyun planı<select onchange="league.plan('+j+',null,this.selectedIndex)">'+styles.map((x,i)=>'<option '+(m.tactic[j]===i?'selected':'')+'>'+x+'</option>').join('')+'</select></label></div><section><b>Oyuncu değişikliği · '+left+' hak</b><div class=deck><label>Çıkan<select id=offXI>'+players.map(p=>'<option value='+p.i+'>'+p.label+' · '+esc(p.name)+' · %'+Math.round(p.energy)+'</option>').join('')+'</select></label><label>Giren<select id=onXI>'+subs.map((p,i)=>'<option value='+i+'>'+natural[p.name]+' · '+esc(p.name)+' · '+p.q+'</option>').join('')+'</select></label></div>'+(left?btn('Değiştir','substitute('+j+')'):'Değişiklik hakkı kalmadı.')+'</section><h3>Enerji ve özellikler · Oyun içi tahmin</h3>'+players.map(p=>'<div class=line><span>'+p.label+' · '+esc(p.name)+(p.yellow?' 🟨':'')+'<br><small>'+skillText({...p,r:p.orig,q:p.raw})+'</small></span><b>%'+Math.round(p.energy)+'</b></div>').join(''))
}
function plan(j,f,t){match.plan(j,f||match.form[j],t===null?match.tactic[j]:t);tactics(j)}
function substitute(j){match.sub(j,+box.querySelector('#offXI').value,+box.querySelector('#onXI').value);tactics(j)}
let tv=false,ownedFull=false,narrator=false
function leaveTV(){
tv=false;box.classList.remove('tv')
if(ownedFull&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})
ownedFull=false
}
async function television(el){
if(tv){leaveTV();el.textContent='Tam ekran';return}
tv=true;box.classList.add('tv');box.scrollTop=0;el.textContent='Küçült'
if(!document.fullscreenElement&&document.documentElement.requestFullscreen){
try{await document.documentElement.requestFullscreen();ownedFull=true}catch{}
}
}
document.addEventListener('fullscreenchange',()=>{
if(ownedFull&&!document.fullscreenElement){ownedFull=false;leaveTV();let b=box.querySelector('.expandTV');if(b)b.textContent='Tam ekran'}
})
const cues={"0": [0, 56116], "1": [56116, 57490], "2": [113606, 47323], "3": [160929, 48814], "4": [209743, 46392], "5": [256135, 56985], "6": [313120, 51460], "7": [364580, 42497], "8": [407077, 50963], "9": [458040, 52282], "10": [510322, 19836], "11": [530158, 18386], "12": [548544, 53035], "13": [601579, 62400], "14": [663979, 54333], "15": [718312, 34467], "16": [752779, 56820], "17": [809599, 26777], "18": [836376, 27147], "20": [863523, 54498], "21": [918021, 36725], "22": [954746, 31204], "24": [985950, 23295], "25": [1009245, 36041], "26": [1045286, 36419], "27": [1081705, 29452], "28": [1111157, 30732], "29": [1141889, 27952]}
let studio,recording,liveClip,priority=0,quietUntil=0,previous={},loading=false
function hush(){
 if(liveClip){liveClip.onended=null;liveClip.stop();liveClip=null}
 priority=quietUntil=0
}
function clip(ids,rank=1){
 if(!narrator||!recording||studio.state!=='running')return
 let now=studio.currentTime
 if(rank<5&&((liveClip&&rank<=priority)||(rank===1&&now<quietUntil)))return
 let choices=ids.filter(id=>id!==previous[ids])
 if(!choices.length)choices=ids
 let id=previous[ids]=choices[Math.floor(Math.random()*choices.length)]
 hush()
 let [start,len]=cues[id],src=liveClip=studio.createBufferSource()
 priority=rank;quietUntil=now+len/24000+(rank===1?3.5:1)
 src.buffer=recording;src.connect(studio.destination)
 src.onended=()=>{if(src===liveClip)liveClip=null}
 src.start(0,start/24000,len/24000)
}
async function mic(el){
 if(narrator){narrator=false;hush();el.textContent='Spiker kapalı';return}
 if(loading)return
 loading=true;el.textContent='Spiker yükleniyor…'
 try{
 studio??=new (window.AudioContext||window.webkitAudioContext)()
 await studio.resume()
 if(!recording){
 let res=await fetch('spiker-xi-1.wav',{signal:AbortSignal.timeout(20000)})
 if(!res.ok)throw Error()
 recording=await studio.decodeAudioData(await res.arrayBuffer())
 }
 if(!el.isConnected||!box.open)return
 narrator=true;el.textContent='Spiker açık'
 if(!paused)clip([0],2)
 }catch{el.textContent='Spiker · Tekrar dene'}
 finally{loading=false}
}
function studioEvent(m){
 if(!narrator)return
 let v=m.msg
 if(m.kind==='goal')return clip([12,13,14],5)
 if(v.includes('Penaltı'))return clip([24],4)
 if(v.includes('kurtardı'))return clip([15,16],4)
 if(v.includes('kaleyi yokladı'))return clip([10,11],3)
 if(v.startsWith('Ofsayt'))return clip([20],4)
 if(m.kind==='yellow')return clip([22],4)
 if(m.kind==='red'||v.startsWith('Faul'))return clip([21],4)
 if(m.kind==='sub')return clip([25],2)
 if(v==='Kale vuruşu')return clip([17,18],4)
 if(v==='Santra')return clip([27],2)
 if(v==='Başlama vuruşu')return clip([1],2)
 if(v==='İkinci yarı başladı')return clip([26],3)
 if(v.includes('araya girdi'))return clip([7,9])
 if(v.includes('topu kaptı'))return clip([8,9])
 if(v.includes('arkasına koşuyor'))return clip([5,6,4])
 if(v.includes('pasını verdi'))clip(Math.abs(m.ball.x-52)<15?[2,3,4]:[2,4])
}

function commentary(m){
let v=m.msg,who=m.player?.name||'',team=m.sides[m.player?.j||0].name
if(m.kind==='goal')return 'Gooool! '+m.log.at(-1).name+'! '+m.sides[m.log.at(-1).j].name+' golü buluyor. Skor '+m.goals.join(' - ')+'.'
if(v.includes('kaleyi yokladı'))return who+' vuruyor! Bakalım kaleyi bulacak mı?'
if(v.includes('kurtardı'))return 'Geçit vermedi! '+who+' gole izin vermiyor.'
if(v.includes('araya girdi'))return who+' pası okudu. Şimdi '+team+' atağa kalkabilir.'
if(v.includes('topu kaptı'))return who+' ikili mücadeleyi kazandı. Top '+team+' takımında.'
if(v==='Santra')return 'Golün ardından oyun yeniden başlıyor.'
if(v==='Başlama vuruşu')return 'İlk düdük geldi. Santrayı '+team+' yapıyor.'
if(v.startsWith('Korner'))return team+' köşe vuruşu kullanacak. Ceza sahası kalabalık.'
return v
}
function tvScore(a,b){
let short=i=>{let name=teams[i].name.trim().toLocaleUpperCase('tr');let code=name.length<=5?name:name.split(/ +/).length>1?name.split(/ +/).map(p=>p[0]).join('').slice(0,4):name.slice(0,4);return '<abbr style="text-decoration:none" title="'+esc(name)+'">'+esc(code)+'</abbr>'}
return '<div class="matchTV"><div class="scoreStrip"><div class="tvHead"><em>XI</em><span style="border-left:6px solid '+teams[a].color+'">'+short(a)+'</span><strong class="tvGoals">0 – 0</strong><span style="border-right:6px solid '+teams[b].color+'">'+short(b)+'</span></div><div class="tvTimer"><time>00:00</time><small>1. YARI</small></div></div><canvas width=2160 height=1440 aria-label="Canlı maç"></canvas></div>'
}
function wide(){box.classList.toggle('wideXI')}
function backGame(){play(true)}
function skip(){match.replay=null;replayAt=-1}
function play(resume=false){
stage='CANLI';paused=false
if(!resume){speed=1;match=engine(fixtures[0]);background=stadium();replayAt=-1;spoken=-1}
let [a,b]=fixtures[0]
view(tvScore(a,b)+'<div class=narrate><small>CANLI</small><b class=event></b><span class=stats></span></div><div class="row toolsTV" style="margin-top:9px">'+btn('Taktik & Yedekler','tactics()','hot')+btn('Duraklat','pause(this)')+btn(speed+'×','faster(this)')+btn(tv?'Küçült':'Tam ekran','television(this)','expandTV')+btn(narrator?'Spiker açık':'Spiker kapalı','mic(this)','micXI')+btn(voice?'Tribün kapat':'Tribün aç','audioOn(this)')+'<button id=skipXI hidden onclick="league.skip()">Tekrarı geç</button></div>')
box.scrollTop=0
if(!resume)spoken=-1;if(voice)callGame()
let prev=performance.now()
function tick(now){
let real=Math.min(.1,(now-prev)/1000),dt=real*speed;prev=now
if(!paused){
if(match.replay){
replayAt=Math.max(0,replayAt)+real*.5/.065
box.querySelector('#skipXI').hidden=false
draw(match.replay[Math.min(Math.floor(replayAt),match.replay.length-1)])
if(replayAt>=match.replay.length)skip()
}else{
box.querySelector('#skipXI').hidden=true
while(dt>0&&match.time<90){
let d=Math.min(dt,.025);match.step(d);dt-=d
if(match.replay)break
if(!match.half&&match.time>=45){match.time=45;half();return}
}
draw()
}}
if(!match.half&&match.time>=45&&!match.replay){match.time=45;half();return}if(match.time>=90&&!match.replay)finish();else raf=requestAnimationFrame(tick)}
raf=requestAnimationFrame(tick)
}
function maps(pair){
let m=match
return '<div class=deck>'+pair.map((id,j)=>{
let top=Math.max(1,...m.heat[j]),list=m.ps.filter(p=>p.j===j).concat(m.used[j]).sort((a,b)=>b.rating-a.rating)
return '<section style="--team:'+teams[id].color+'">'+tag(id)+'<p>Topla oynama yoğunluğu · Şutlar</p><svg viewBox="0 0 200 120" style="width:100%;background:#154b3e;border-radius:8px">'+Array.from(m.heat[j],(v,i)=>'<rect x="'+i%20*10+'" y="'+Math.floor(i/20)*10+'" width="10" height="10" fill="'+(v/top>.65?'#ff6e31':'#fcdc49')+'" opacity="'+Math.sqrt(v/top)*.88+'"/>').join('')+'<path d="M100 0V120 M0 24H31V96H0 M200 24H169V96H200" fill="none" stroke="#fff8"/><circle cx="100" cy="60" r="17" fill="none" stroke="#fff8"/>'+m.marks.filter(a=>a.j===j).map(a=>'<circle cx="'+a.x*200/105+'" cy="'+a.y*120/68+'" r="'+(2+a.xg*5)+'" fill="'+(a.goal?'#ffdc44':'#102636')+'" stroke="white"><title>'+esc(a.name)+' · '+a.xg.toFixed(2)+' xG</title></circle>').join('')+'</svg><small>Sarı nokta gol · Koyu nokta şut</small>'+list.map(p=>'<div class=line>'+esc(p.name)+(p.red?' 🟥':p.yellow?' 🟨':'')+'<b>'+clamp(p.rating,1,10).toFixed(1)+'</b></div>').join('')+'</section>'
}).join('')+'</div>'
}
function report(pair){
let m=match,pct=Math.round(100*m.pos[0]/m.time)
let star=m.ps.concat(...m.used).sort((a,b)=>b.rating-a.rating)[0]
return '<div class=deck><section><b>GOLLER</b>'+ (m.log.map(g=>'<div class=line>'+g.min+'′ '+esc(g.name)+' '+tag(pair[g.j])+'</div>').join('')||'<p>Gol olmadı</p>')+'<p>★ '+(m.half?'Maçın':'İlk yarının')+' yıldızı</p><h3>'+esc(star.name)+' · '+clamp(star.rating,1,10).toFixed(1)+'</h3><small>Oyunun tahmini gol modeli kullanılır.</small></section><section>'+[['Topa sahip olma',[pct+'%',100-pct+'%']],['Şut',m.shots],['xG',m.xg.map(x=>x.toFixed(2))],['Başarılı pas',m.passes],['Kurtarış',m.saves],['Korner',m.corners],['Faul',m.fouls],['Ofsayt',m.offside],['Sarı kart',m.yellow],['Kırmızı kart',m.red]].map(([k,v])=>'<div class=line><strong>'+v[0]+'</strong>'+k+'<strong>'+v[1]+'</strong></div>').join('')+'</section></div><details><summary>Isı haritaları, şutlar ve oyuncu notları</summary>'+maps(pair)+'</details><details><summary>Maç olayları</summary>'+m.events.map(([n,t])=>'<p>'+n+'′ '+esc(t)+'</p>').join('')+'</details>'
}
function half(){silence();clip([28],4);
stage='DEVRE ARASI'
let pair=fixtures[0]
view('<div class=focus><small>45′ • TAKTİK MOLASI</small><h2>'+tag(pair[0])+' '+match.goals.join(' – ')+' '+tag(pair[1])+'</h2></div>'+report(pair)+'<div class=deck>'+pair.map(i=>'<label>'+tag(i)+'<select>'+styles.map((x,k)=>'<option '+(match.tactic[pair.indexOf(i)]===k?'selected':'')+'>'+x+'</option>').join('')+'</select></label>').join('')+'</div><div class=row>'+btn('İkinci yarıyı başlat','second()','hot')+'</div>')
}
function second(){box.querySelectorAll('select').forEach((el,j)=>teams[fixtures[0][j]].style=el.selectedIndex);fixtures[0].forEach((id,j)=>match.plan(j,match.form[j],teams[id].style));match.resume();play(true)}
function finish(){leaveTV();silence();clip([29],4);
let [a,b]=fixtures.shift(),[x,y]=match.goals
for(let [i,u,v] of [[a,x,y],[b,y,x]]){let t=teams[i];t.gf+=u;t.ga+=v;t.pts+=u>v?3:u===v?1:0}
let rank=t=>t.pts*100000+(t.gf-t.ga)*100+t.gf,order=teams.map((_,i)=>i).sort((i,j)=>rank(teams[j])-rank(teams[i])),more=fixtures.length
stage=more?'MAÇ SONU':'FİNAL'
view('<div class=focus><small>90′ • ŞUT '+match.shots.join(' – ')+'</small><h2>'+tag(a)+' '+x+' – '+y+' '+tag(b)+'</h2>'+report([a,b])+(more?'':('<h3>'+(rank(teams[order[0]])===rank(teams[order[1]])?'Beraberlik':'🏆 '+tag(order[0])+' kazandı')+'</h3>'))+order.map(i=>'<div class=line>'+tag(i)+'<span>'+teams[i].gf+' atılan · '+teams[i].ga+' yenilen · '+teams[i].pts+' puan</span></div>').join('')+'<br>'+(more?btn('Sıradaki maç','ready()','hot'):btn('Yeni turnuva','open()','hot'))+'</div>'+cards())
}
return {television,mic,wide,backGame,plan,substitute,tactics,skip,audioOn,swap,formation,bestXI,changeTeam,second,open,exit,size,begin,act,play,ready,pause(el){paused=!paused;if(paused)silence();else if(voice)callGame();el.textContent=paused?'Devam':'Duraklat'},faster(el){speed=speed===4?1:speed*2;el.textContent=speed+'×'}}
})()

const oldMenuXI=menu;menu=()=>oldMenuXI().replace('<aside>',()=>'<aside>'+(s.cat===0?'<button class=go style="margin:0 0 16px" onclick="league.open()">⚽ İlk 11 • 2–3 kişi</button>':''));if(!s.g)render();