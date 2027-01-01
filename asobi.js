// シール・写真とアルバム・お題。index.html の本体（S, draw, DAN など）のあとに読み込む
// ---------- シール ----------
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,Ci=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,El=(x,y,a,b,f,t='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${t}/>`;
const kao=(y=54)=>Ci(38,y,4,'#5a3a3a')+Ci(62,y,4,'#5a3a3a')+P(`M44 ${y+10}q6 6 12 0`,'none','stroke="#5a3a3a" stroke-width="3" stroke-linecap="round"')+El(29,y+9,6,4,'#ff9fb5')+El(71,y+9,6,4,'#ff9fb5');
const HO='M50 10 61 37 90 39 67 58 75 87 50 71 25 87 33 58 10 39 39 37z',HA='M50 86C8 58 10 20 34 18c9 0 14 6 16 12 2-6 7-12 16-12 24 2 26 40-16 68z';
const hana=(c,m)=>[0,72,144,216,288].map(a=>El(50,27,15,19,c,`transform="rotate(${a} 50 50)"`)).join('')+Ci(50,50,12,m);
// 最初から使える8つと、お題をやるともらえる8つ
const SEAL={hoshi:P(HO,'#ffd23f'),heart:P(HA,'#ff6b95')+El(33,34,6,9,'#ffb3c8','transform="rotate(-30 33 34)"'),hana:hana('#ff9cc0','#ffd95a'),
 kirakira:P('M50 8q5 37 42 42-37 5-42 42-5-37-42-42 37-5 42-42z','#8fd8f7'),onpu:P('M38 20 78 12v52a13 10 0 1 1-8-9V30L46 35v37a13 10 0 1 1-8-9z','#9b7be0'),
 ribon:P('M48 48C32 24 12 26 12 34v32c0 8 20 10 36-12z','#ff7ea6')+P('M52 48c16-24 36-22 36-14v32c0 8-20 10-36-12z','#ff7ea6')+Ci(50,51,10,'#e8467c'),
 chou:El(31,36,21,20,'#c39bf0')+El(69,36,21,20,'#c39bf0')+El(35,67,15,16,'#ffb3d4')+El(65,67,15,16,'#ffb3d4')+El(50,51,5,26,'#6b4a7d'),kumo:Ci(30,56,18,'#cfeafc')+Ci(50,44,23,'#cfeafc')+Ci(71,56,18,'#cfeafc')+P('M28 56h44v18H28z','#cfeafc'),
 usagi:El(35,24,10,22,'#fff')+El(65,24,10,22,'#fff')+El(35,25,5,15,'#ffb6c9')+El(65,25,5,15,'#ffb6c9')+El(50,60,33,28,'#fff')+kao(57),
 niji:[['#ff7d8e',42],['#ffc04d',34],['#8fd67a',26],['#7cc4f5',18]].map(a=>P(`M${50-a[1]} 76a${a[1]} ${a[1]} 0 0 1 ${2*a[1]} 0z`,a[0])).join('')+P('M40 76a10 10 0 0 1 20 0z','#fff'),
 neko:P('M20 48 22 14 46 28z','#ffd9a0')+P('M80 48 78 14 54 28z','#ffd9a0')+El(50,56,35,29,'#ffd9a0')+kao(54),
 ichigo:P('M50 90C22 74 14 50 24 36c8-10 18-6 26-6s18-4 26 6c10 14 2 38-26 54z','#f2485e')+[[36,48],[62,46],[49,58],[38,66],[61,65],[50,75]].map(a=>El(a[0],a[1],2,3.2,'#ffe6a3')).join('')+P('M50 34 30 24l12-4 8-10 8 10 12 4z','#5fbf6a'),
 ohkan:P('M14 78 10 32l22 18L50 18l18 32 22-18-4 46z','#ffd23f')+Ci(50,62,7,'#ff6b95')+Ci(28,64,5,'#7cc4f5')+Ci(72,64,5,'#7cc4f5'),
 cake:P('M18 52h64v34H18z','#ffe3b8')+P('M16 52c0-12 68-12 68 0 0 10-10 10-12 2-2 8-12 8-14 0-2 8-14 8-16 0-2 8-12 8-14 0-2 8-12 8-12-2z','#ff9cc0')+P('M46 24h8v20h-8z','#8fd8f7')+P('M50 6c8 8 6 16 0 16s-8-8 0-16z','#ffb02e'),
 tsuki:P('M62 10a42 42 0 1 0 28 60A36 36 0 0 1 62 10z','#ffe07a'),kuma:Ci(24,30,14,'#b98a5e')+Ci(76,30,14,'#b98a5e')+Ci(24,30,7,'#f0d2ac')+Ci(76,30,7,'#f0d2ac')+El(50,56,36,31,'#b98a5e')+El(50,65,15,11,'#f0d2ac')+Ci(37,50,4,'#4a2f22')+Ci(63,50,4,'#4a2f22')+El(50,60,5,4,'#4a2f22')};
const SID=Object.keys(SEAL),SHAJIME=8,seal=id=>`<svg viewBox="-6 -6 112 112"><g stroke="#fff" stroke-width="11" stroke-linejoin="round">${SEAL[id].replace(/stroke="#5a3a3a" stroke-width="3"/g,'')}</g><g>${SEAL[id]}</g></svg>`;
S.st??=[];S.got??=0;
const NAN='<svg viewBox="0 0 24 24" fill="none" stroke="#d9a5b6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5"/></svg>',GIFT='<svg viewBox="0 0 24 24"><path d="M4 11h16v10H4z" fill="#f6c6d5"/><path d="M3 7h18v4H3z" fill="#efaec2"/><path d="M10.5 7h3v14h-3z" fill="#fff"/><path d="M12 7C8 7 6 5.500 7 4s4 0 5 3c1-3 4-4.500 5-3s-1 3-5 3z" fill="#f0588e"/></svg>';
const stHtml=(a,i)=>`<span class="st" data-i="${i}" style="--x:${a[1]};--y:${a[2]};--s:${[.09,.14,.2][a[3]]};--r:${a[4]}deg">${seal(a[0])}</span>`;
function drawSt(){$('seals').innerHTML=S.st.map(stHtml).join('')}
function sealPanel(){$('colors').classList.add('off');$('clothes').innerHTML=`<button class="cl" data-x="" aria-label="ぜんぶ はがす">${NAN}</button>`+SID.map((id,i)=>i<SHAJIME+S.got?`<button class="cl" data-x="${id}" aria-label="シール">${seal(id)}</button>`:`<button class="cl lock" data-x="?" aria-label="おだいを やると もらえるよ">${GIFT}</button>`).join('')}
// シールとボタンの重なり。x,y はシールの中心（--g が1）、s は大きさ
function kasanaru(x,y,s,q=0){const t=$('stage').getBoundingClientRect(),cx=t.left+t.width/2+x*G,cy=t.bottom-t.height*.025-y*G,h=s*G/2*(1-q);return[...document.querySelectorAll('#left .rb,#top .rb')].some(b=>{const r=b.getBoundingClientRect();return r.width&&cx+h>r.left&&cx-h<r.right&&cy+h>r.top&&cy-h<r.bottom})}
// シールを出す所: ボタンの裏と顔の上をよけて選ぶ
function aki(){const t=$('stage').getBoundingClientRect(),w=Math.min(.6,t.width/2/G-.08),f=$('head').getBoundingClientRect(),fx=(f.left+f.width/2-t.left-t.width/2)/G,k=f.height/G,fy=(t.bottom-t.height*.025-f.bottom)/G;let b=[0,.12];
 for(let i=0;i<120;i++){const x=(Math.random()*2-1)*w,y=.08+Math.random()*.98;if(kasanaru(x,y,.15))continue;b=[+x.toFixed(3),+y.toFixed(3)];if(i>90||!(Math.abs(x-fx)<k*.17&&y>fy+k*.66&&y<fy+k*1.02))break}return b}
function sealTap(id){
 if(id==='?'){say('おだいを やると もらえるよ');ding([330,294]);const b=$('odaiB');b.classList.remove('puru');void b.offsetWidth;b.classList.add('puru');return}
 if(!id){S.st=[];ding([523,392])}else{if(S.st.length>=40)S.st.shift();const [x,y]=aki();S.st.push([id,x,y,1,Math.round(Math.random()*24-12)]);ding([1047,1319])}
 drawSt();keep();const l=$('seals').lastElementChild;if(id&&l)l.classList.add('pop')}
let G=1;const measure=()=>{G=$('stage').clientHeight*.85;$('stage').style.setProperty('--g',G+'px');size();tatsu();hakaru()};new ResizeObserver(measure).observe($('stage'));measure();
let dr=null;const overGomi=e=>{const r=$('gomi').getBoundingClientRect();return e.clientX>r.left-14&&e.clientX<r.right+14&&e.clientY>r.top-14&&e.clientY<r.bottom+14};
$('seals').onpointerdown=e=>{const t=e.target.closest('.st');if(!t||dr)return;e.preventDefault();dr={t,i:+t.dataset.i,x:e.clientX,y:e.clientY,a:[...S.st[+t.dataset.i]],m:false,id:e.pointerId};$('seals').setPointerCapture(e.pointerId)};
$('seals').onpointermove=e=>{if(!dr||e.pointerId!==dr.id)return;const dx=e.clientX-dr.x,dy=e.clientY-dr.y;if(!dr.m&&Math.hypot(dx,dy)<8)return;dr.m=true;$('stage').classList.add('drag');const a=S.st[dr.i],w=$('stage').clientWidth/2/G;a[1]=+Math.max(-w,Math.min(w,dr.a[1]+dx/G)).toFixed(3);a[2]=+Math.max(-.02,Math.min(1.14,dr.a[2]-dy/G)).toFixed(3);dr.t.style.setProperty('--x',a[1]);dr.t.style.setProperty('--y',a[2]);$('gomi').classList.toggle('hot',overGomi(e))};
const endDrag=e=>{if(!dr||e.pointerId!==dr.id)return;const d=dr,out=overGomi(e);dr=null;$('stage').classList.remove('drag');$('gomi').classList.remove('hot');if(d.m&&e.type==='pointerup'&&out){S.st.splice(d.i,1);ding([392,262])}else if(!d.m){S.st[d.i][3]=(S.st[d.i][3]+1)%3;ding([784+S.st[d.i][3]*200])}else{const a=S.st[d.i],s=[.09,.14,.2][a[3]];if(!$('app').classList.contains('miru'))for(let i=0;i<60&&kasanaru(a[1],a[2],s,.35);i++)a[1]=+(a[1]-(a[1]>0?.01:-.01)).toFixed(3);ding([880])}drawSt();keep()};   // ボタンの裏に置いたら、つかめる所まで内側へ寄せる（ボタンを隠している時はそのまま）
$('seals').onpointerup=endDrag;$('seals').onpointercancel=endDrag;
// ---------- 写真とアルバム（絵ではなく、服装・場所・シールの組み合わせを覚える） ----------
const AKEY='kisekae-album';let album=[];try{album=JSON.parse(localStorage.getItem(AKEY))||[]}catch{}
album.forEach(naosu);
const keepA=()=>{try{localStorage.setItem(AKEY,JSON.stringify(album))}catch{}};
const snap=()=>{const c={};for(const d of 'fuslkgp')if(S[d])c[ck(d,S[d])]=S.c[ck(d,S[d])]||0;for(const d of TS)if(S[d])c['e'+S[d]]=S.c['e'+S[d]]||0;return{f:S.f,h:S.h,u:S.u,s:S.s,l:S.l,k:S.k,g:S.g,m:S.m,n:S.n,w:S.w,p:S.p,lu:S.lu,c,b:S.b,x:S.x,z:S.z,px:S.px,pz:S.pz,st:S.st.map(a=>[...a]),a:+Math.max(.56,Math.min(1.4,$('stage').clientWidth/$('stage').clientHeight)).toFixed(3)}};
// 着た姿（写真とショーで使う）。me に表情の名前を渡すと、.niko の間だけその顔になる。写真は p.y の顔
function sugata(p,me){const im=(d,c='')=>`<img class="${c}" src="img/${d==='h'?'h_'+p.h:`${d}_${p[d]}${p.c[d+p[d]]||0}`}.webp?v=2" alt="">`,[ushiro,atama,tama]=kami({f:p.f||'tsuin',h:p.h},p.c.f||0),hc=n=>n?`<img class="hc" src="img/${n}.webp?v=2" alt="">`:'',s=TSUNAGI.includes(p.u)?'':im('s'),u=im('u'),ac=(d,c='')=>p[d]?`<img class="${c}" src="img/${ACC(p,d)}.webp?v=2" alt="">`:'';
 return `<span class="gs">${ac('w','hn')}${hc(ushiro)}<img src="img/${ash(p,p.c['l'+p.l]||0)}.webp?v=2" alt="">${p.k?im('k'):''}${SOTO.includes(p.u)?s+u:u+s}${ac('n')}${p.g?im('g')+(TESAGE.includes(p.g)?'<img src="img/'+TEE(p)+'.webp" alt="">':''):''}${hc(atama)}${me?`<img class="me" src="${yimg(me)}" alt="">`:HYOU.includes(p.y)?`<img src="${yimg(p.y)}" alt="">`:''}${ac('m')}${p.h?im('h','hh'):''}${tama?'<img class="hh" src="img/tama.webp" alt="">':''}</span>${p.p?`<span class="gp">${im('p')}</span>`:''}`}
const shot=(p,h)=>{const z=h/480;return `<span class="fr" style="width:${480*p.a*z}px;height:${h}px"><span class="shot" style="width:${480*p.a}px;transform:scale(${z});${basho(p,480*p.a/2/408)}"><span class="bg on b${p.b}"></span><span class="${ushironi(p)?'petoku':''}">${sugata(p)}</span>${p.st.map(stHtml).join('')}</span></span>`};
// 写真の顔は、とるたびに変わる
let shN=0;const SHAKAO=['winku','warai','niko','uttori'];
function shutter(){const hy=SHAKAO[shN++%4];album.unshift({...snap(),y:hy});if(album.length>60)album.length=60;keepA();const f=$('flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');ding([1568,2093],'square',.05);happy(1600,hy);
 const q=document.createElement('div');q.className='pola';q.innerHTML=shot(album[0],Math.min(300,$('stage').clientHeight*.6));$('stage').append(q);const a=$('albumB').getBoundingClientRect(),r=q.getBoundingClientRect(),x=a.left+a.width/2-r.left-r.width/2,y=a.top+a.height/2-r.top-r.height/2;
 q.animate([{transform:'scale(1.15) rotate(-3deg)',opacity:0},{transform:'rotate(-3deg)',opacity:1,offset:.12},{transform:'rotate(-3deg)',opacity:1,offset:.68},{transform:`translate(${x}px,${y}px) scale(.12)`,opacity:.7}],{duration:1500,easing:'ease-in-out'}).onfinish=()=>{q.remove();ding([1047])}}
let open=-1,sure=false;
for(const n of'daishi fuda hana teepu0 teepu1 teepu2 teepu3 kado ribon usagi neko haato'.split(' ')){const i=new Image;i.fetchPriority='low';i.src=`img/al_${n}.webp`;cache.push(i)}   // アルバムの飾りの先読み
const hari=n=>`--k:${[-2.5,1.8,-1.2,2.6,-1.9,1.1,2.2][n%7]}deg;--t:${[-4,3,5,-2,-6][n%5]}deg;--i:url(img/al_teepu${n%4}.webp)`;   // 写真の傾きとテープ。とった順の番号で決めるので、写真が増えても変わらない
function drawAlbum(){const b=$('abody');$('abar').hidden=open<0;$('abar').classList.toggle('sure',sure);
 $('album').classList.toggle('hitotsu',open>=0);if(open>=0){b.className='one';b.innerHTML='';const h=Math.min(b.clientHeight-62,(innerWidth-50)/album[open].a);b.innerHTML=`<div class="dai">${shot(album[open],h)}${'<i class="kado"></i>'.repeat(4)}</div>`;return}
 b.className='';b.innerHTML=album.length?album.map((p,i)=>`<button class="ph" style="${hari(album.length-i)}" data-i="${i}" aria-label="${i+1}まいめの しゃしん">${shot(p,Math.min(210,innerHeight*.42,((innerWidth-62)/2-14)/p.a))}</button>`).join(''):`<p class="none">まだ しゃしんが ないよ<br>カメラで とってみてね</p>`}
$('cameraB').onclick=shutter;$('albumB').onclick=()=>{open=-1;sure=false;$('album').hidden=false;drawAlbum();ding([659,784])};
$('aclose').onclick=()=>{if(open>=0){open=-1;sure=false;drawAlbum()}else $('album').hidden=true;ding([523])};
$('abody').onclick=e=>{const b=e.target.closest('.ph');if(b){open=+b.dataset.i;sure=false;drawAlbum();ding([784])}};
const kiru=p=>{for(const k of['h','u','s','l','k','g','m','n','w','p','lu','b'])S[k]=p[k]??'';S.f=p.f||'tsuin';Object.assign(S.c,{f:0},p.c);S.st=p.st.map(a=>[...a]);S.x=p.x||0;S.z=p.z||0;S.px=p.px??null;S.pz=p.pz??null;ugokasu();tatsu();drawSt();if(tab==='x')tab=mt;wear()};   // 記録した姿に着がえる
$('akiru').onclick=()=>{$('album').hidden=true;kiru(album[open]);ding([784,988,1175,1568])};
$('akesu').onclick=()=>{if(!sure){sure=true;drawAlbum();say('この しゃしんを けす？');return}album.splice(open,1);keepA();open=-1;sure=false;drawAlbum();ding([392,262])};$('ayame').onclick=()=>{sure=false;drawAlbum();ding([659])};
// ---------- お題（まちがいは なし。ぴったりの物があれば名前でほめる） ----------
// [文, 合うもの（頭 h: 上 u: スカート s: くつ k: 。色つきは 名前0〜3）, 場所]
const ODAI=[['あめの ひの おさんぽに いくよ。ぬれない くつは あるかな？','k:nagagutsu',6],['おひめさまの パーティーに いくよ。きらきらに しよう！','h:tiara k:garasu s:chuuru s:furiru g:paatii f:hime u:yuki s:yuki e:nekku',4],['ウサギさんと あそぶよ。ウサギさんに へんしん！','h:usagi u:usagi u:usakao k:usagi p:usagi p:tare g:usagi',2],
 ['ネコさんに なりたいな。ニャーン！','h:neko u:neko s:neko k:neko p:mike p:sabatora g:neko e:hige',0],['アイドルの ステージが はじまるよ！','u:idol s:idol k:idol u:jaketto s:kin h:ribon f:rooru e:hoppe',1],['おともだちの おたんじょうびかいに いくよ！','h:party h:ribon s:chuuru s:niji g:heart e:chooka e:nekku',3],['おはなばたけで ピクニック！','h:hana g:kago u:chou s:hanabira s:gingamu s:chekku k:suniikaa e:yousei',2],
 ['いちごがりに いくよ。いちごの ふくは あるかな？','h:ichigo u:ichigo g:kago',2],['よるの おほしさまを みに いくよ。ほしの ふくは どれかな？','h:hoshi u:hoshi s:hoshizora k:suniikaa g:hoshi e:hoshi',5],['きょうは さむいよ。あったかい ふくを きよう！','h:yuki h:santa u:santa u:yukigi k:yukigutsu k:santa u:seetaa u:aka u:kaade u:usagi l:tai l:regi k:buutsu k:usagi',0],
 ['ピンクの ものを みつけて きてみよう！','h:usagi u:idol0 u:seetaa0 u:shiro1 u:aka1 u:yukata1 u:usakao u:kusumi s:haato s:kobana u:usagi0 u:neko0 s:idol0 s:chuuru0 s:puriitsu1 s:mizutama1 s:neko0 l:tai1 l:regi0 k:idol0 k:ribon0 k:enamel1 k:nagagutsu1 k:neko0 k:usagi0 g:heart0 g:paatii1 e:megane e:nekku',0],['みずいろの ものを みつけて きてみよう！','u:seeraa u:yuki s:yuki u:idol2 u:usagi2 u:shiro2 u:seetaa1 u:yukata0 s:puriitsu0 s:mizutama2 s:chuuru1 s:idol2 l:tai3 k:garasu k:ribon2 k:nagagutsu2 k:idol2 k:usagi2 h:party g:paatii0 g:heart1',2],['きいろの ものを みつけて きてみよう！','h:hoshi u:ichigo u:karashi u:idol3 u:usagi3 s:chekku s:idol3 s:chuuru3 l:tai4 k:nagagutsu0 g:paatii3 k:idol3 k:usagi3 g:hoshi p:hiyoko e:hoshi',2],
 ['あしたは ようちえん。どんな ふくで いこうかな？','u:seeraa u:burausu u:shima u:kon u:aka u:kinari s:denimu s:konpan s:kon s:puriitsu k:enamel',0],['うみへ おでかけ！ みなとの ふくは どれかな？','u:seeraa u:shima u:boodaa s:puriitsu',8],['クマさんと もりの おちゃかい！','h:kuma s:chekku u:kaade s:koode s:gingamu k:enamel',2],['どうぶつさんと いっしょに おさんぽ！ だれと いく？','p:usagi p:tare p:mike p:sabatora p:inu p:hiyoko',6],['おかいものに いくよ。カバンを もっていこう！','g:heart g:kago g:paatii g:usagi g:neko g:hoshi',7],['びようしつに いこう！ すきな かみがたに してみてね','f:dango f:mitsu f:poni f:hime f:bobu f:rooru',0],['まほうつかいに へんしん！ ふしぎな かみの いろに してみよう','f:2 f:3 f:4',5],['えほんを よむよ。メガネを かけてみよう！','e:shikaku e:daen e:megane e:haato e:hoshi',0],['おそらを とびたいな。はねは あるかな？','e:yousei e:tenshi',2],
 ['おしごとの ひとに へんしん！ どの おしごとが いいかな？','k:kawa k:naasu g:kyuukyuu g:shashou g:tanken h:keisatsu u:keisatsu s:keisatsu h:patishie u:patishie s:patishie h:kangoshi u:kangoshi s:kangoshi h:weitoresu u:weitoresu s:weitoresu h:ca u:ca s:ca h:tanken u:tanken s:tanken h:shashou u:shashou s:shashou u:hoiku s:hoiku',7],['もうすぐ クリスマス！ サンタさんに へんしん！','k:santa g:purezento h:santa u:santa s:santa',5],['おいしい ケーキを つくるよ。パティシエに へんしん！','h:patishie u:patishie s:patishie g:keeki',0],['ひこうきや でんしゃの おしごとは どれかな？','g:shashou k:panpusu h:ca u:ca s:ca h:shashou u:shashou s:shashou',7],
 ['なつまつりに いくよ。ゆかたは あるかな？','u:yukata k:geta g:kinchaku f:dango',5],['ゆきが ふったよ！ ゆきだるまを つくりに いこう','u:yukigi k:yukigutsu h:yuki u:yuki',2]];
const HOME=['とっても すてき！','わあ、かわいい！','さいこうの おしゃれ！','にあってる！'];let od=-1,rest=[];
let vo;const pick=()=>{try{vo=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').startsWith('ja'))}catch{}};try{pick();speechSynthesis.onvoiceschanged=pick}catch{}
function say(t){if(!S.snd)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/ /g,''));u.lang='ja-JP';if(vo)u.voice=vo;u.rate=.92;u.pitch=1.25;speechSynthesis.speak(u)}catch{}}
const hits=w=>w.split(' ').map(x=>x.split(':')).filter(([d,n])=>!(d==='s'&&TSUNAGI.includes(S.u))&&(d==='e'&&S[TSUKERU[n]]===n||S[d]===n||d==='f'&&n===''+iro(d)||d!=='h'&&S[d]+iro(d)===n)).map(([d,n])=>d==='f'&&n.length<2?'かみの いろ':(d==='e'?find(d,n):find(d))[1]);
function odai(on){od=on;$('odai').hidden=on<0;$('odaiB').classList.toggle('on',on>=0);if(on<0)return;$('otext').textContent=ODAI[on][0];S.b=ODAI[on][2];if(tab==='x')tab='u';draw();say(ODAI[on][0])}
$('odaiB').onclick=()=>{if(!rest.length)rest=ODAI.map((_,i)=>i).sort(()=>Math.random()-.5);let n=rest.pop();if(n===od&&rest.length)n=rest.pop();ding([659,880,1047]);odai(n)};
$('otext').onclick=()=>say(ODAI[od][0]);$('oyame').onclick=()=>{odai(-1);ding([523])};
$('odone').onclick=()=>{const h=hits(ODAI[od][1]),t=h.length?`${h[0]}が ぴったり！`:HOME[Math.random()*HOME.length|0],id=SID[SHAJIME+S.got];odai(-1);happy(2600,'warai');jump();setTimeout(jump,800);burst('star',40,['#ffe27a','#ff9cc0','#a9d4f2','#fff']);setTimeout(()=>burst('heart',14,['#ff7fa8','#ffb0c8','#ff5c8d']),350);ding([523,659,784,1047,784,1047,1319]);
 if(id)S.got++;keep();$('prize').innerHTML=`<b>${t}</b>${id?`<span>${seal(id)}</span><i>あたらしい シールを もらったよ</i>`:`<span>${seal('hoshi')}</span>`}`;$('prize').hidden=false;say(t+(id?'。あたらしい シールを もらったよ':''));clearTimeout(odone.t);odone.t=setTimeout(()=>$('prize').hidden=true,4200);if(tab==='x')draw()};
const odone=$('odone');$('prize').onclick=()=>$('prize').hidden=true;
drawSt();draw();
