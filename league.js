document.body.insertAdjacentHTML('beforeend',"<style>\n#xi{width:1050px;max-width:96vw;max-height:95dvh;padding:clamp(12px,2vw,26px);background:linear-gradient(140deg,#192540,#0c1323);color:white;overflow:auto}\n#xi::backdrop{background:#030714ed}\n#xi .row{display:flex;align-items:center;gap:9px;flex-wrap:wrap;justify-content:center}\n#xi .deck{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr));gap:12px;margin:14px 0}\n#xi section{background:#0b1426;border-radius:14px;padding:14px;border-top:3px solid var(--team,#ffd054)}\n#xi .line{display:flex;justify-content:space-between;align-items:center;gap:5px;padding:5px 0;font-size:14px;border-bottom:1px solid #ffffff0e}\n#xi h2,#xi h3{margin:8px 0;display:block;text-align:center}\n#xi small{color:#b5c6e2;letter-spacing:1px}\n#xi .focus{text-align:center;background:radial-gradient(ellipse at top,#304979,#152038);padding:18px;border-radius:16px}\n#xi button{padding:10px 14px;width:auto;margin:0}\n#xi .hot,#xi .chosen{background:#ffcf46;color:#10192b}\n#xi canvas{display:block;width:100%;max-height:59vh;object-fit:contain;margin:10px auto;border-radius:12px}\n#xi input,#xi select{width:100%;margin:5px 0}\n#xi b{color:var(--team,#ffd054)}\n#xi p{text-align:center;margin:10px 0}\n#xi .score{font:bold 24px system-ui;letter-spacing:2px}\n@media(max-width:600px){#xi .line{font-size:12px}#xi .deck{grid-template-columns:1fr}#xi button{font-size:13px}#xi h2{font-size:18px}}\n</style>\n<dialog id=\"xi\"></dialog>\n");

document.head.insertAdjacentHTML('beforeend','<style>#xi .board{display:grid;grid-template-columns:1.65fr 1fr;gap:14px}#xi .pitch{position:relative;min-height:525px;border:2px solid #98debb88;border-radius:15px;background:linear-gradient(transparent 49.8%,#fff6 49.8% 50.2%,transparent 50.2%),repeating-linear-gradient(#17634f 0 10%,#1a7056 10% 20%)}#xi .pitch:after{content:"";position:absolute;inset:50% auto auto 50%;transform:translate(-50%,-50%);width:24%;aspect-ratio:1;border:2px solid #fff5;border-radius:50%;pointer-events:none}#xi .spot{position:absolute;transform:translate(-50%,-50%);width:19%;padding:6px 1px;font-size:clamp(10px,1.3vw,13px);background:#0c1a2e;border:1px solid var(--team);z-index:1;white-space:normal;min-width:0;display:block;line-height:1.2}#xi .spot span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:4px}#xi .slotrow{display:flex;justify-content:space-between;align-items:center;padding:4px 7px;width:100%;background:#121e33;font-size:13px;text-align:left}#xi .slotrow small{display:block;font-size:10px;margin-top:2px}#xi .sel{outline:2px solid #ffd54b;background:#453820;z-index:2}#xi section[hidden]{display:none}@media(max-width:710px){#xi .board{grid-template-columns:1fr}#xi .pitch{min-height:395px}}</style>')
const league=(()=>{
const box=document.getElementById('xi'),colors=['#63ceff','#ff7986','#a995ff'],roles=['Kaleci','Savunma','Orta saha','Hücum'],slots=[0,1,1,1,1,2,2,2,3,3,3],styles=['Dengeli','Önde baskı','Kontratak']
let teams,deck,idx,turn,lead,price,out,fixtures,match,raf,paused,speed,stage
const btn=(label,act,c='')=>'<button class="'+c+'" onclick="league.'+act+'">'+label+'</button>'
const tag=i=>'<strong style="color:'+teams[i].color+'">'+esc(teams[i].name)+'</strong>'
function view(html){box.innerHTML='<div class=row style="justify-content:space-between;margin-bottom:12px"><b>⚽ İLK 11  /  '+stage+'</b>'+btn('Çık ×','exit()')+'</div>'+html}
function exit(){if(stage!=='KURULUM'&&stage!=='FİNAL'&&!confirm('Turnuvadan çıkılsın mı? Kadrolar silinecek.'))return;cancelAnimationFrame(raf);box.close()}
box.oncancel=e=>{e.preventDefault();exit()}
function open(){
stage='KURULUM'
view('<div class=focus><small>8 DİZİLİŞ &nbsp; • &nbsp; CANLI 2D MAÇ</small><h2>Kadronu kur, sahaya çık</h2><p>2 kişi tek maç · 3 kişi mini lig</p><div class=row>'+btn('2 kişi','size(2)','chosen')+btn('3 kişi','size(3)')+'</div></div><div class=deck>'+colors.map((c,i)=>'<section style="--team:'+c+'"><b>TAKIM '+(i+1)+'</b><input maxlength=16 aria-label="Takım '+(i+1)+'" value="'+esc(s.n[i]||'Takım '+(i+1))+'"><label>Taktik<select>'+styles.map(x=>'<option>'+x+'</option>').join('')+'</select></label><label>Diziliş<select class=shape>'+forms.map(f=>'<option>'+f+'</option>').join('')+'</select></label></section>').join('')+'</div><p>Takım başına '+(+s.money<11?20:s.money)+' TL · 11 futbolcu · Boş her yer için 1 TL saklanır.</p><div class=row>'+btn('Açık artırmaya başla','begin(false)','hot')+btn('Hızlı maç • Otomatik kadro','begin(true)')+'</div>')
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
let t=teams[current],line=layout(t.form)
view('<div class=row>'+fixtures[0].map(i=>btn(esc(teams[i].name),'changeTeam('+i+')',current===i?'chosen':'')).join('')+'<select aria-label="Diziliş" style="width:auto" onchange="league.formation(this.value)">'+forms.map(f=>'<option '+(t.form===f?'selected':'')+'>'+f+'</option>').join('')+'</select>'+btn('Otomatik diz','bestXI()')+'</div><p>İki oyuncuya sırayla dokunarak yerlerini değiştir. Turuncu puan, mevki dışındaki gücü gösterir.</p><div class=board style="--team:'+t.color+'"><div class=pitch>'+line.map((o,i)=>{
let p=t.squad[i],name=esc(p.name)
return '<button class="spot '+(picked===i?'sel':'')+'" title="'+name+' · '+natural[p.name]+'" style="left:'+ (100-o.y/68*100)+'%;top:'+(o.r===0?91:o.r===1?72:o.r===3?10:o.x===40?41:o.x===34?52:31)+'%" onclick="league.swap('+i+')"><b>'+o.label+' · '+fit(p,o)+'</b><span>'+name+'</span></button>'
}).join('')+'</div><section><b>'+esc(t.name)+' · '+t.form+'</b>'+t.squad.map((p,i)=>'<button class="slotrow '+(picked===i?'sel':'')+'" onclick="league.swap('+i+')"><span>'+esc(p.name)+'<small>'+natural[p.name]+' · '+p.q+'</small></span><strong style="color:'+(fit(p,line[i])===p.q?t.color:'#ffb25c')+'">'+line[i].label+' '+fit(p,line[i])+'</strong></button>').join('')+'</section></div><div class=row style="margin-top:10px">'+tag(a)+btn('Maçı başlat','play()','hot')+tag(b)+'</div>')
}
function candidate(r){
if(!pools[r].length)pools[r]=shuffle(Object.keys(profiles).filter(n=>profiles[n].role===roles[r]&&!deck.some(p=>p.name===n)))
let name=pools[r].pop();return {name,r,q:profiles[name].quality}
}
function begin(auto){
teams=Array.from(box.querySelectorAll('section')).filter(e=>!e.hidden).map((e,i)=>({name:e.querySelector('input').value.trim()||'Takım '+(i+1),color:colors[i],style:e.querySelector('select').selectedIndex,form:e.querySelector('.shape').value,cash:(+s.money<11?20:+s.money),squad:[],pts:0,gf:0,ga:0}))
deck=[];idx=0;notice='';picked=-1;current=0;fixtures=teams.length===2?[[0,1]]:[[0,1],[1,2],[2,0]]
pools=roles.map(r=>shuffle(Object.keys(profiles).filter(n=>profiles[n].role===r)))
for(let t of teams)for(let slot of layout(t.form)){let p=candidate(slot.r);deck.push(p);if(auto)t.squad.push(p)}
if(auto){idx=deck.length;teams.forEach(arrange);ready()}else{shuffle(deck);deck.sort((a,b)=>(!a.r?0:1)-(!b.r?0:1));lot()}
}
const cap=i=>teams[i].cash-(10-teams[i].squad.length)
function lot(){
if(idx===deck.length){teams.forEach(arrange);return ready()}
out=teams.map(t=>t.squad.length===11||(!deck[idx].r&&t.squad.some(p=>!p.r)))
turn=idx%teams.length;while(out[turn])turn=(turn+1)%teams.length
lead=-1;price=0;auction()
}
function act(v){
if(v===0)out[turn]=true
else{if(!Number.isInteger(v)||v<1||price+v>cap(turn))return;lead=turn;price+=v}
for(let k=1;k<=teams.length;k++){let j=(turn+k)%teams.length;if(!out[j]&&j!==lead&&cap(j)>price){turn=j;return auction()}}
let p=deck[idx]
if(lead<0){notice=esc(p.name)+' pas geçildi.';deck[idx]=candidate(p.r)}
else{teams[lead].cash-=price;teams[lead].squad.push({...p,cost:price});notice=tag(lead)+' · '+esc(p.name)+' · '+price+' TL';idx++}
lot()
}
function cards(){return '<div class=deck>'+teams.map((t,i)=>'<section style="--team:'+t.color+'"><div class=line>'+tag(i)+'<b>'+(idx<deck.length?t.squad.length+'/11 · '+t.cash+' TL':styles[t.style])+'</b></div>'+t.squad.map(p=>'<div class=line><small>'+natural[p.name]+'</small>'+esc(p.name)+'<b>'+p.q+(p.cost?' · '+p.cost+'₺':'')+'</b></div>').join('')+'</section>').join('')+'</div>'}
function auction(){
stage='AÇIK ARTIRMA'
let p=deck[idx],max=cap(turn)-price
view('<div class=focus><small>'+(idx+1)+' / '+deck.length+' · '+natural[p.name]+' · GÜÇ '+p.q+'</small><h2>'+esc(p.name)+'</h2><p>'+(lead<0?'Açılış 1 TL':tag(lead)+' · '+price+' TL')+'</p><p>Sıra '+tag(turn)+' · En fazla +'+max+' TL</p><div class=row>'+[1,2,3,4,5].filter(x=>x<=max).map(x=>btn('+'+x,'act('+x+')','hot')).join('')+'<form onsubmit="event.preventDefault();league.act(+this.elements[0].value)"><input style="width:80px" type=number aria-label="Artış" placeholder="+ TL" required min=1 max='+max+'><button>Artır</button></form>'+btn('Pas','act(0)')+'</div><p>Herkes pas geçerse yeni aday gelir. İlk olarak her takıma bir kaleci alınır.</p><p>'+notice+'</p></div>'+cards())
}
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),base=[[4,34],[26,8],[22,26],[22,42],[26,60],[43,18],[38,34],[43,50],[55,12],[59,34],[55,56]]
function engine(pair){
let sides=pair.map(i=>teams[i]),ps=sides.flatMap((t,j)=>t.squad.map((p,i)=>{let slot=layout(t.form)[i];return {...p,r:slot.r,q:fit(p,slot),i,j,d:j?-1:1,style:t.style,bx:j?105-slot.x:slot.x,by:j?68-slot.y:slot.y}}))
let m={ps,log:[],corners:[0,0],saves:[0,0],passes:[0,0],fouls:[0,0],goals:[0,0],shots:[0,0],pos:[0,0],time:0,msg:'Başlama vuruşu',ball:{},freeze:0},b=m.ball,owner,last,age,shot,wait,target
function take(p){if(target&&last.j===p.j)m.passes[p.j]++;m.player=p;owner=last=p;target=null;age=0;shot=false;b.x=p.x;b.y=p.y}
function reset(j){ps.forEach(p=>{p.x=p.j?105-(105-p.bx)*.8:p.bx*.8;p.y=p.by});let p=ps.filter(a=>a.j===j&&a.r===3).sort((a,b)=>Math.abs(a.by-34)-Math.abs(b.by-34))[0];p.x=52.5;take(p)}
let first=Math.random()<.5?0:1
reset(first)
m.resume=()=>{m.half=true;reset(1-first);m.freeze=0;m.msg='İkinci yarı başladı';ps.forEach(p=>p.style=sides[p.j].style)}
function restart(j,x,y,label){
let p=ps.filter(a=>a.i&&a.j===j).sort((a,b)=>dist(a,{x,y})-dist(b,{x,y}))[0]
p.x=x;p.y=y;target=null;take(p)
let to=ps.filter(a=>a.i&&a.j===j&&a!==p).sort((a,b)=>dist(a,p)-dist(b,p))[0]
if(label==='Korner'){m.corners[j]++;to=ps.find(a=>a.j===j&&a.r===3&&a!==p)||to;to.x=j?10:95;to.y=31+Math.random()*6}
for(let a of ps)if(a.j!==j&&dist(a,p)<5)a.x=clamp(p.x+(p.x<52?6:-6),1,104)
m.msg=label+' · '+p.name;m.freeze=.75
if(label==='Serbest vuruş'&&dist(p,{x:j?0:105,y:34})<25)kick(j?0:105,34+(Math.random()-.5)*9,25,null)
else kick(to.x,to.y,21,to)
}
function kick(x,y,v,t){let k=v/Math.max(.01,Math.hypot(x-b.x,y-b.y));b.vx=(x-b.x)*k;b.vy=(y-b.y)*k;target=t;shot=!t;owner=null;wait=.13;if(shot){m.shots[last.j]++;m.msg=last.name+' şutu çekti!'}}
function move(p,x,y,v,dt){let k=Math.min(1,v*dt/(Math.hypot(x-p.x,y-p.y)||1));p.x=clamp(p.x+(x-p.x)*k,1,104);p.y=clamp(p.y+(y-p.y)*k,1,67)}
m.step=dt=>{
if(m.freeze>0){m.freeze-=dt;return}
m.time=Math.min(90,m.time+dt);m.pos[last.j]+=dt;age+=dt;wait-=dt
let j=last.j,near=ps.filter(p=>p.j!==j&&p.i).sort((a,c)=>dist(a,b)-dist(c,b))
for(let p of ps){
let atk=p.j===j,press=p.style===1,fast=p.style===2,v=5+p.q*.027
let x=p.bx+(b.x-52.5)*.55+p.d*(atk?(fast&&p.r===3?21:14):(press?1:-8)),y=p.by+(b.y-34)*.31
if(!p.i){x=p.bx;y=clamp(34+(b.y-34)*.35,30,38);v=5}
else if(p===target){x=b.x+b.vx*.22;y=b.y+b.vy*.22;v+=1}
else if(!atk&&(p===near[0]||p===near[1]&&press)){x=b.x;y=b.y;v+=.4}
if(p===owner){
let goal=p.j?0:105,d=Math.hypot(goal-p.x,34-p.y),gap=dist(p,near[0])
if(p.i)move(p,goal,34+Math.sin(m.time*2)*6,v*.9,dt)
b.x=p.x;b.y=p.y
if(age>.32&&p.i&&d<23&&(d<13||gap<3||age>1.5)){kick(goal,34+(Math.random()-.5)*(15-p.q*.073),23+p.q*.065,null)}
else if(age>.45&&(!p.i||gap<3.6||age>1.9)){
let best=-Infinity,to
for(let a of ps)if(a.j===j&&a!==p&&a.i&&dist(a,p)<(p.i?36:58)){
let rank=(a.x-p.x)*p.d*.8+Math.min(10,...near.map(o=>dist(o,a)))-dist(a,p)*.28+Math.random()*5
if(rank>best){best=rank;to=a}}
if(to&&(best>1||gap<2.8||!p.i))kick(to.x,to.y,19,to)
}
}else move(p,x,y,v,dt)
}
if(owner){
let a=near[0]
if(owner.i&&age>.38&&dist(a,owner)<1.65&&Math.random()<dt*1.65*a.q/owner.q){if(Math.random()<(a.style===1?.16:.09)){m.fouls[a.j]++;restart(j,b.x,b.y,'Serbest vuruş');return}
take(a);m.msg=a.name+' topu kaptı'}
return
}
b.x+=b.vx*dt;b.y+=b.vy*dt
if(b.x<=0||b.x>=105||b.y<0||b.y>68){
let g=b.x<=0?1:0
if((b.x<=0||b.x>=105)&&Math.abs(b.y-34)<3.66){m.goals[g]++;m.log.push({j:g,name:last.name+(last.j!==g?' (kendi kalesine)':''),min:Math.ceil(m.time)});m.msg='GOL!  '+last.name+'  ·  '+Math.ceil(m.time)+'′';m.freeze=1.6;reset(1-g)}
else if(b.y<0||b.y>68)restart(1-j,clamp(b.x,2,103),b.y<0?1:67,'Taç')
else if(g!==j)restart(g,g?1:104,b.y<34?1:67,'Korner')
else{m.msg='Kale vuruşu';target=null;take(ps[(1-j)*11]);m.freeze=.45}
return}
if(wait>0)return
for(let p of ps){
let r=dist(p,b)
if(p===last||r>3.5)continue
if(shot&&p.j===j)continue
if(!p.i&&shot&&r<1.05+p.q*.014){m.saves[p.j]++
if(Math.random()<.38){restart(j,j?1:104,b.y<34?1:67,'Korner');return}
take(p);m.msg=p.name+' kurtardı!';return}
if(r<(p===target?2.4:shot?.68:1.25)){if(p.j!==j)m.msg=p.name+' araya girdi';take(p);return}
}
}
return m
}
function draw(){
let c=box.querySelector('canvas').getContext('2d'),m=match
c.setTransform(10,0,0,10,35,25)
c.fillStyle='#113b36';c.fillRect(-4,-3,114,75)
for(let i=0;i<10;i++){c.fillStyle=i%2?'#197454':'#1c805d';c.fillRect(i*10.5,0,10.5,68)}
function circle(x,y,r,fill){c.beginPath();c.arc(x,y,r,0,7);if(fill){c.fillStyle=fill;c.fill()}c.stroke()}
c.strokeStyle='#d9ffe3aa';c.lineWidth=.2;c.strokeRect(0,0,105,68);c.strokeRect(0,0,52.5,68);circle(52.5,34,9.15)
for(let x of [0,105]){let d=x?-1:1;c.strokeRect(x,13.84,d*16.5,40.32);c.strokeRect(x,24.84,d*5.5,18.32);c.strokeRect(x,30.34,-2*d,7.32);circle(x+11*d,34,.2,'white')}
c.textAlign='center';c.strokeStyle='#0b1e33';c.font='bold 1.65px Arial'
for(let p of m.ps){circle(p.x,p.y,1.43,teams[fixtures[0][p.j]].color);c.fillStyle='#081226';c.fillText(p.i+1,p.x,p.y+.55)}
let active=m.player
c.strokeStyle='#ffe17c';c.lineWidth=.22;circle(active.x,active.y,1.85)
let text=active.name,tw=c.measureText(text).width+1.6,tx=clamp(active.x,tw/2,105-tw/2),ty=active.y<6?active.y+4:active.y-3
c.fillStyle='#06152be6';c.fillRect(tx-tw/2,ty-1.6,tw,2.3);c.fillStyle='white';c.fillText(text,tx,ty)
c.strokeStyle='#142535';circle(m.ball.x,m.ball.y-1.25,.74,'white')
let score=box.querySelector('.score');score.textContent=m.goals.join(' – ')+'  |  '+Math.min(90,Math.floor(m.time))+'′'
let pct=Math.round(100*m.pos[0]/(m.time||1))
box.querySelector('.event').textContent=m.msg
box.querySelector('.stats').textContent='Şut '+m.shots.join(' – ')+'   •   Topa sahip olma %'+pct+' / %'+(100-pct)
}
function report(pair){
let m=match,pct=Math.round(100*m.pos[0]/m.time)
return '<div class=deck><section><b>GOLLER</b>'+ (m.log.map(g=>'<div class=line>'+g.min+'′ '+esc(g.name)+' '+tag(pair[g.j])+'</div>').join('')||'<p>Gol olmadı</p>')+'</section><section>'+[['Topa sahip olma',[pct+'%',100-pct+'%']],['Şut',m.shots],['Başarılı pas',m.passes],['Kurtarış',m.saves],['Korner',m.corners],['Faul',m.fouls]].map(([k,v])=>'<div class=line><strong>'+v[0]+'</strong>'+k+'<strong>'+v[1]+'</strong></div>').join('')+'</section></div>'
}
function half(){
stage='DEVRE ARASI'
let pair=fixtures[0]
view('<div class=focus><small>45′ • TAKTİK MOLASI</small><h2>'+tag(pair[0])+' '+match.goals.join(' – ')+' '+tag(pair[1])+'</h2></div>'+report(pair)+'<div class=deck>'+pair.map(i=>'<label>'+tag(i)+'<select>'+styles.map((x,k)=>'<option '+(teams[i].style===k?'selected':'')+'>'+x+'</option>').join('')+'</select></label>').join('')+'</div><div class=row>'+btn('İkinci yarıyı başlat','second()','hot')+'</div>')
}
function second(){box.querySelectorAll('select').forEach((el,j)=>teams[fixtures[0][j]].style=el.selectedIndex);match.resume();play(true)}
function play(resume=false){
stage='CANLI';paused=false;if(!resume){speed=1;match=engine(fixtures[0])}let [a,b]=fixtures[0]
view('<div class=row>'+tag(a)+'<span class=score></span>'+tag(b)+'</div><canvas width=1120 height=730></canvas><div class=row><b class=event></b><span class=stats></span></div><div class=row style="margin-top:10px">'+btn('Duraklat','pause(this)')+btn(speed+'×','faster(this)')+'</div>')
let prev=performance.now()
function tick(now){
let dt=Math.min(.1,(now-prev)/1000)*speed;prev=now
if(!paused){while(dt>0&&match.time<90){let d=Math.min(dt,.025);match.step(d);if(!match.half&&match.time>=45){match.time=45;half();return}dt-=d}draw()}
if(match.time>=90)finish();else raf=requestAnimationFrame(tick)}
raf=requestAnimationFrame(tick)
}
function finish(){
let [a,b]=fixtures.shift(),[x,y]=match.goals
for(let [i,u,v] of [[a,x,y],[b,y,x]]){let t=teams[i];t.gf+=u;t.ga+=v;t.pts+=u>v?3:u===v?1:0}
let rank=t=>t.pts*100000+(t.gf-t.ga)*100+t.gf,order=teams.map((_,i)=>i).sort((i,j)=>rank(teams[j])-rank(teams[i])),more=fixtures.length
stage=more?'MAÇ SONU':'FİNAL'
view('<div class=focus><small>90′ • ŞUT '+match.shots.join(' – ')+'</small><h2>'+tag(a)+' '+x+' – '+y+' '+tag(b)+'</h2>'+report([a,b])+(more?'':('<h3>'+(rank(teams[order[0]])===rank(teams[order[1]])?'Beraberlik':'🏆 '+tag(order[0])+' kazandı')+'</h3>'))+order.map(i=>'<div class=line>'+tag(i)+'<span>'+teams[i].gf+' atılan · '+teams[i].ga+' yenilen · '+teams[i].pts+' puan</span></div>').join('')+'<br>'+(more?btn('Sıradaki maç','ready()','hot'):btn('Yeni turnuva','open()','hot'))+'</div>'+cards())
}
return {swap,formation,bestXI,changeTeam,second,open,exit,size,begin,act,play,ready,pause(el){paused=!paused;el.textContent=paused?'Devam':'Duraklat'},faster(el){speed=speed===4?1:speed*2;el.textContent=speed+'×'}}
})()

const oldMenuXI=menu;menu=()=>oldMenuXI().replace('<aside>',()=>'<aside>'+(s.cat===0?'<button class=go style="margin:0 0 16px" onclick="league.open()">⚽ İlk 11 • 2–3 kişi</button>':''));if(!s.g)render();