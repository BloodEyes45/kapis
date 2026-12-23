document.body.insertAdjacentHTML('beforeend',"<style>\n#xi{width:1050px;max-width:96vw;max-height:95dvh;padding:clamp(12px,2vw,26px);background:linear-gradient(140deg,#192540,#0c1323);color:white;overflow:auto}\n#xi::backdrop{background:#030714ed}\n#xi .row{display:flex;align-items:center;gap:9px;flex-wrap:wrap;justify-content:center}\n#xi .deck{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr));gap:12px;margin:14px 0}\n#xi section{background:#0b1426;border-radius:14px;padding:14px;border-top:3px solid var(--team,#ffd054)}\n#xi .line{display:flex;justify-content:space-between;align-items:center;gap:5px;padding:5px 0;font-size:14px;border-bottom:1px solid #ffffff0e}\n#xi h2,#xi h3{margin:8px 0;display:block;text-align:center}\n#xi small{color:#b5c6e2;letter-spacing:1px}\n#xi .focus{text-align:center;background:radial-gradient(ellipse at top,#304979,#152038);padding:18px;border-radius:16px}\n#xi button{padding:10px 14px;width:auto;margin:0}\n#xi .hot,#xi .chosen{background:#ffcf46;color:#10192b}\n#xi canvas{display:block;width:100%;max-height:59vh;object-fit:contain;margin:10px auto;border-radius:12px}\n#xi input,#xi select{width:100%;margin:5px 0}\n#xi b{color:var(--team,#ffd054)}\n#xi p{text-align:center;margin:10px 0}\n#xi .score{font:bold 24px system-ui;letter-spacing:2px}\n@media(max-width:600px){#xi .line{font-size:12px}#xi .deck{grid-template-columns:1fr}#xi button{font-size:13px}#xi h2{font-size:18px}}\n</style>\n<dialog id=\"xi\"></dialog>\n");

document.head.insertAdjacentHTML('beforeend','<style>#xi .board{display:grid;grid-template-columns:1.65fr 1fr;gap:14px}#xi .pitch{position:relative;min-height:525px;border:2px solid #98debb88;border-radius:15px;background:linear-gradient(transparent 49.8%,#fff6 49.8% 50.2%,transparent 50.2%),repeating-linear-gradient(#17634f 0 10%,#1a7056 10% 20%)}#xi .pitch:after{content:"";position:absolute;inset:50% auto auto 50%;transform:translate(-50%,-50%);width:24%;aspect-ratio:1;border:2px solid #fff5;border-radius:50%;pointer-events:none}#xi .spot{position:absolute;transform:translate(-50%,-50%);width:19%;padding:6px 1px;font-size:clamp(10px,1.3vw,13px);background:#0c1a2e;border:1px solid var(--team);z-index:1;white-space:normal;min-width:0;display:block;line-height:1.2}#xi .spot span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:4px}#xi .slotrow{display:flex;justify-content:space-between;align-items:center;padding:4px 7px;width:100%;background:#121e33;font-size:13px;text-align:left}#xi .slotrow small{display:block;font-size:10px;margin-top:2px}#xi .sel{outline:2px solid #ffd54b;background:#453820;z-index:2}#xi section[hidden]{display:none}@media(max-width:710px){#xi .board{grid-template-columns:1fr}#xi .pitch{min-height:395px}}</style>')
document.head.insertAdjacentHTML('beforeend','<style>#xi.wideXI{width:97vw;max-width:97vw;padding:10px}#xi.wideXI canvas{max-height:calc(95dvh - 208px);min-height:200px}#xi .broadcast{background:linear-gradient(105deg,#12233b,#263351,#12233b);padding:8px;border-radius:10px;border-bottom:2px solid #ffcf46;font-weight:800}#xi .score{font:800 clamp(15px,2vw,22px) monospace;background:#081425;padding:7px 13px;border-radius:7px;color:white}#xi canvas{max-height:61dvh;width:100%;height:auto}#xi details{margin:12px 0;background:#0e192b;border-radius:12px;padding:12px}#xi summary{cursor:pointer;color:#ffd34f;font-weight:bold}#xi .event{min-width:200px;text-align:center}#xi button[hidden]{display:none}#xi .stats{font-size:13px}</style>')
const league=(()=>{
const box=document.getElementById('xi'),colors=['#63ceff','#ff7986','#a995ff'],roles=['Kaleci','Savunma','Orta saha','Hücum'],slots=[0,1,1,1,1,2,2,2,3,3,3],styles=['Dengeli','Önde baskı','Kontratak']
let teams,deck,idx,turn,lead,price,out,fixtures,match,raf,paused,speed,stage
const btn=(label,act,c='')=>'<button class="'+c+'" onclick="league.'+act+'">'+label+'</button>'
const tag=i=>'<strong style="color:'+teams[i].color+'">'+esc(teams[i].name)+'</strong>'
function view(html){box.scrollTop=0;box.innerHTML='<div class=row style="justify-content:space-between;margin-bottom:12px"><b>⚽ İLK 11  /  '+stage+'</b>'+btn('Çık ×','exit()')+'</div>'+html}
function exit(){if(stage!=='KURULUM'&&stage!=='FİNAL'&&!confirm('Turnuvadan çıkılsın mı? Kadrolar silinecek.'))return;cancelAnimationFrame(raf);silence();voice=false;box.close()}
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
}).join('')+'</div><section><b>'+esc(t.name)+' · '+t.form+'</b>'+t.squad.map((p,i)=>'<button class="slotrow '+(picked===i?'sel':'')+'" onclick="league.swap('+i+')"><span>'+esc(p.name)+'<small>'+natural[p.name]+' · '+p.q+'</small></span><strong style="color:'+(fit(p,line[i])===p.q?t.color:'#ffb25c')+'">'+line[i].label+' '+fit(p,line[i])+'</strong></button>').join('')+'</section></div><div class=row style="margin-top:10px">'+tag(a)+btn('Maçı başlat','play()','hot')+tag(b)+'</div><details><summary>Yedekler • 3 değişiklik hakkı · Uyumlu ikililer ('+friends.length+')</summary><p>'+friends.join(' · ')+'</p>'+t.bench.map(p=>'<p>'+esc(p.name)+' · '+natural[p.name]+' · '+p.q+'</p>').join('')+'</details>')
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
view('<div class=focus><small>'+(idx+1)+' / '+deck.length+' · '+natural[p.name]+'</small><h2 style="display:flex;align-items:center;justify-content:center;gap:12px;font-size:clamp(22px,4vw,36px)"><span>'+esc(p.name)+'</span><strong aria-label="Güç '+p.q+'" style="flex:none;color:#10192b;background:#ffd24f;border-radius:12px;padding:6px 12px;font-size:clamp(27px,5vw,42px);line-height:1.1">'+p.q+'</strong></h2><small>'+skillText(p)+'</small><p>'+(lead<0?'Zorunlu açılış · 1 TL':'En yüksek teklif · '+tag(lead)+' · <b>'+price+' TL</b>')+'</p><p>Sıra '+tag(turn)+' · Bakiye '+cap(turn)+' TL'+(lead>=0&&max>0?' · En fazla +'+max+' TL':'')+'</p><div class=row>'+controls+'</div><p>'+notice+'</p></div>'+cards())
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
if(pass&&last&&last.j===p.j&&last!==p){m.passes[p.j]++;last.rating+=.035}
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
box.querySelector('.score').textContent=m.goals.join(' – ')+'   •   '+String(Math.floor(m.time)).padStart(2,'0')+':'+String(Math.floor(m.time%1*60)).padStart(2,'0')
let pct=Math.round(100*m.pos[0]/(m.time||1))
box.querySelector('.event').textContent=m.msg
box.querySelector('.stats').textContent='Şut '+m.shots.join(' – ')+'   •   Top %'+pct+' / %'+(100-pct)
if(m.stamp!==spoken){spoken=m.stamp;callGame()}
}
function silence(){
if(volume){volume.gain.cancelScheduledValues(audioCtx.currentTime);volume.gain.value=0}
if(voice&&window.speechSynthesis)window.speechSynthesis.cancel()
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
if(window.speechSynthesis&&(!speechSynthesis.speaking||match.kind!=='play')){
let u=new SpeechSynthesisUtterance(match.msg);u.lang='tr-TR';u.rate=1.12;speechSynthesis.cancel();speechSynthesis.speak(u)}
}catch{}
}
function audioOn(el){
if(voice){silence();voice=false;el.textContent='Ses aç';return}
try{
if(!audioCtx){
let a=audioCtx=new (window.AudioContext||window.webkitAudioContext)(),buf=a.createBuffer(1,a.sampleRate*3,a.sampleRate),data=buf.getChannelData(0)
for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(.8+.2*Math.sin(i*6.28/a.sampleRate))
wind=a.createBufferSource();wind.buffer=buf;wind.loop=true;volume=a.createGain();let f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=625;f.Q.value=.8;wind.connect(f);f.connect(volume);volume.connect(a.destination);wind.start()
}
audioCtx.resume();voice=true;el.textContent='Sesi kapat';callGame()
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
function wide(){box.classList.toggle('wideXI')}
function backGame(){play(true)}
function skip(){match.replay=null;replayAt=-1}
function play(resume=false){
stage='CANLI';paused=false
if(!resume){speed=1;match=engine(fixtures[0]);background=stadium();replayAt=-1;spoken=-1}
let [a,b]=fixtures[0]
view('<div class="row broadcast">'+tag(a)+'<span class=score></span>'+tag(b)+'</div><canvas width=2160 height=1440 aria-label="Canlı maç"></canvas><div class=row><b class=event></b><span class=stats></span></div><div class=row style="margin-top:10px">'+btn('Taktik & Yedekler','tactics()','hot')+btn('Duraklat','pause(this)')+btn(speed+'×','faster(this)')+btn('Geniş saha','wide()')+btn(voice?'Sesi kapat':'Ses aç','audioOn(this)')+'<button id=skipXI hidden onclick="league.skip()">Tekrarı geç</button></div>')
box.scrollTop=0
if(voice)callGame()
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
function half(){silence();
stage='DEVRE ARASI'
let pair=fixtures[0]
view('<div class=focus><small>45′ • TAKTİK MOLASI</small><h2>'+tag(pair[0])+' '+match.goals.join(' – ')+' '+tag(pair[1])+'</h2></div>'+report(pair)+'<div class=deck>'+pair.map(i=>'<label>'+tag(i)+'<select>'+styles.map((x,k)=>'<option '+(match.tactic[pair.indexOf(i)]===k?'selected':'')+'>'+x+'</option>').join('')+'</select></label>').join('')+'</div><div class=row>'+btn('İkinci yarıyı başlat','second()','hot')+'</div>')
}
function second(){box.querySelectorAll('select').forEach((el,j)=>teams[fixtures[0][j]].style=el.selectedIndex);fixtures[0].forEach((id,j)=>match.plan(j,match.form[j],teams[id].style));match.resume();play(true)}
function finish(){silence();
let [a,b]=fixtures.shift(),[x,y]=match.goals
for(let [i,u,v] of [[a,x,y],[b,y,x]]){let t=teams[i];t.gf+=u;t.ga+=v;t.pts+=u>v?3:u===v?1:0}
let rank=t=>t.pts*100000+(t.gf-t.ga)*100+t.gf,order=teams.map((_,i)=>i).sort((i,j)=>rank(teams[j])-rank(teams[i])),more=fixtures.length
stage=more?'MAÇ SONU':'FİNAL'
view('<div class=focus><small>90′ • ŞUT '+match.shots.join(' – ')+'</small><h2>'+tag(a)+' '+x+' – '+y+' '+tag(b)+'</h2>'+report([a,b])+(more?'':('<h3>'+(rank(teams[order[0]])===rank(teams[order[1]])?'Beraberlik':'🏆 '+tag(order[0])+' kazandı')+'</h3>'))+order.map(i=>'<div class=line>'+tag(i)+'<span>'+teams[i].gf+' atılan · '+teams[i].ga+' yenilen · '+teams[i].pts+' puan</span></div>').join('')+'<br>'+(more?btn('Sıradaki maç','ready()','hot'):btn('Yeni turnuva','open()','hot'))+'</div>'+cards())
}
return {wide,backGame,plan,substitute,tactics,skip,audioOn,swap,formation,bestXI,changeTeam,second,open,exit,size,begin,act,play,ready,pause(el){paused=!paused;if(paused)silence();else if(voice)callGame();el.textContent=paused?'Devam':'Duraklat'},faster(el){speed=speed===4?1:speed*2;el.textContent=speed+'×'}}
})()

const oldMenuXI=menu;menu=()=>oldMenuXI().replace('<aside>',()=>'<aside>'+(s.cat===0?'<button class=go style="margin:0 0 16px" onclick="league.open()">⚽ İlk 11 • 2–3 kişi</button>':''));if(!s.g)render();