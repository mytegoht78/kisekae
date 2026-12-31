// へんしん と ファッションショー（index.html と asobi.js のあとに読む）
let HAYA=1;   // 確認用。小さくすると早送り
const $el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild},ms=t=>new Promise(r=>setTimeout(r,t*HAYA));
const made=(a,t)=>Promise.race([a.finished.catch(()=>{}),ms(t*2)]);   // 動きの終わりを待つ（重い端末でも順番がくずれない）
const yukkuri=matchMedia('(prefers-reduced-motion:reduce)').matches;
// 変身セット [名前, 着る物（種類:名前+色番号）, 場所]。1行足せば増える
const HEN=[['キラキラ アイドル','f:rooru2 h:ribon u:idol0 s:idol0 k:idol0 g:',1],['おひめさま','f:hime1 h:tiara u:burausu0 s:chuuru0 k:garasu0 g:paatii0',1],['ウサギさん','f:dango0 h:usagi u:usagi0 s:chuuru0 k:usagi0 g: p:usagi0',2],['ネコさん','f:bobu0 h:neko u:neko0 s:neko0 k:neko0 g:neko0 p:mike0',0],
 ['ほしの まほうつかい','f:hime4 h:hoshi u:hoshi0 s:hoshizora0 k:suniikaa0 g:hoshi0',1],['いちごの ようせい','f:mitsu5 h:ichigo u:ichigo0 s:mizutama0 k:enamel0 g:kago0',2],['おはなの ようせい','f:hime2 h:hana u:seetaa0 s:furiru0 k:ribon0 g:kago0',2],['こおりの プリンセス','f:hime3 h:tiara u:yuki0 s:yuki0 k:garasu0 g:paatii0',1],['クマさん','f:mitsu0 h:kuma u:kon0 s:chekku0 k:buutsu0 g:heart0 p:inu0',0],['うみの セーラーさん','f:poni3 h: u:seeraa0 s:puriitsu0 k:ribon0 g:usagi0',2]];
const fuku=([,w,b])=>{const o={f:'tsuin',h:'',u:'idol',s:'idol',k:'idol',g:'',p:S.p,c:{},b,st:[],a:1};if(S.p)o.c['p'+S.p]=S.c['p'+S.p]||0;for(const x of w.split(' ')){const [,d,n,c]=x.match(/^(.):([a-z]*)(\d?)$/);o[d]=n;if(n&&d!=='h')o.c[ck(d,n)]=+c||0}o.lu=TSUNAGI.includes(o.u)?S.lu:o.u;return naosu(o)};
const eda=p=>{const n=['u','k','g','p',...(TSUNAGI.includes(p.u)?[]:['s'])].filter(d=>p[d]).map(d=>`${d}_${p[d]}${p.c[d+p[d]]||0}`);if(p.h)n.push('h_'+p.h);n.push(ash(p,p.c['l'+p.l]||0));if(TESAGE.includes(p.g))n.push('te');return[...n,...kami({f:p.f||'tsuin',h:p.h},p.c.f||0).filter(Boolean)]};
const yomu=p=>Promise.race([Promise.all(eda(p).map(n=>{const i=new Image;i.src=`img/${n}.webp?v=2`;return i.decode().catch(()=>{})})),new Promise(r=>setTimeout(r,2500))]);   // 絵がそろうまで（長くても2.5秒）待つ
// ---------- へんしん ----------
let isogashii=false,mae=null,nokori=[],barT;
async function henshin(){if(isogashii)return;isogashii=true;hideBar();$('prize').hidden=true;$('odai').hidden||odai(-1);
 if(!nokori.length)nokori=HEN.map((_,i)=>i).sort(()=>Math.random()-.5);const e=HEN[nokori.pop()],p=fuku(e),A=$('app'),G=$('girl'),parts=[['kami','ushiro'],['u'],['s'],['l','k'],['g','te'],['hat','tama']],hk=(ids,v)=>ids.forEach(i=>$(i).classList.toggle('hikari',v));
 mae=snap();const yo=yomu(p);A.classList.add('hen','kao');parts.forEach(x=>hk(x,true));say('キラキラ、へんしん！');ding([523,659,784,1047,1319,1568],'triangle',.09);burst('star',40,['#fff','#ffe27a','#ff9cc0','#a9d4f2']);
 const M=$('move');if(!yukkuri)M.animate([{transform:'none'},{transform:'translateY(-7%)'}],{duration:900*HAYA,fill:'forwards',easing:'ease-out',id:'uku'});
 await ms(950);await yo;
 // 光っている間に、絵を全部とりかえる
 for(const k of['f','h','u','s','l','k','g','p','lu'])S[k]=p[k];S.b=p.b;Object.assign(S.c,p.c);if(tab==='x')tab=mt;$('petB').classList.add('mada');draw();
 const mw=yukkuri?null:M.animate([0,1,2,3,4,5,6].map(i=>({transform:`translateY(-7%) scaleX(${i%2?-1:1})`})),{duration:1500*HAYA,easing:'cubic-bezier(.3,0,.5,1)'});
 const R=[...document.querySelectorAll('#maho .wa')];if(!yukkuri)R.forEach((r,i)=>r.animate([{bottom:'0%',opacity:0,transform:'translateX(-50%) scale(.7)'},{opacity:1,offset:.2},{opacity:1,offset:.75},{bottom:'88%',opacity:0,transform:'translateX(-50%) scale(1.15)'}],{duration:1300*HAYA,delay:i*230*HAYA,easing:'ease-in-out'}));
 ding([784,988,1175,1568,1976,2349],'sine',.08);await(mw?made(mw,1500):ms(1500));M.getAnimations().forEach(a=>a.id==='uku'||a.cancel());
 const Y=[.12,.4,.56,.95,.55,.03],N=[659,784,880,988,1175,1568];
 for(let i=0;i<parts.length;i++){if(i===2&&TSUNAGI.includes(S.u)||i===4&&!S.g||i===5&&!S.h)continue;hk(parts[i],false);if(!i){A.classList.remove('kao');happy(700)}parts[i].forEach(id=>$(id).animate([{scale:'1.14',opacity:.4},{scale:'.98',opacity:1,offset:.6},{scale:'1'}],{duration:320*HAYA}));kirari(Y[i]);ding([N[i],N[i]*1.5],'triangle',.1);await ms(400)}
 parts.forEach(x=>hk(x,false));M.getAnimations().forEach(a=>a.id==='uku'&&a.cancel());A.classList.remove('hen','kao');
 const f=$('flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');$('petB').classList.remove('mada');if(S.p)$('petB').animate([{scale:'0'},{scale:'1.15',offset:.7},{scale:'1'}],{duration:450*HAYA});
 happy(2400);jump();burst('star',40,['#ffe27a','#ff9cc0','#a9d4f2','#fff']);burst('heart',12,['#ff7fa8','#ffb0c8']);ding([784,988,1175,1568,1175,1568],'triangle');say(e[0]+'に、へんしん！');keep();
 $('hname').textContent=`${e[0]}に へんしん！`;isogashii=false;clearTimeout(barT);barT=setTimeout(()=>{$('hbar').hidden=false;barT=setTimeout(hideBar,9000)},2000*HAYA)}   // 足元まで見せてから、ボタンを出す
const hideBar=()=>{clearTimeout(barT);$('hbar').hidden=true};
function kirari(y){const m=$('maho'),b=$('girl').getBoundingClientRect(),o=m.getBoundingClientRect();for(let i=0;i<9;i++){const s=$el(`<i class="kr"></i>`),a=i/9*6.28;s.style.left=b.left-o.left+b.width/2+'px';s.style.top=b.top-o.top+b.height*(y*.93)+'px';$('stage').append(s);s.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*b.width*.55}px),calc(-50% + ${Math.sin(a)*b.width*.3}px)) scale(1) rotate(90deg)`,opacity:0}],{duration:620*HAYA,easing:'ease-out'}).onfinish=()=>s.remove()}}
// ---------- 音楽と拍手 ----------
const MEL=[69,0,72,0,77,76,0,72, 71,0,74,0,79,0,77,74, 76,0,79,0,76,74,0,71, 72,0,76,0,81,0,79,76, 77,0,76,77,0,81,0,77, 79,0,77,79,0,83,0,79, 84,0,79,0,76,79,0,84, 84,0,0,0,79,0,0,0],BAS=[41,43,40,45,41,43,48,48],WA=[[0,4,7],[0,4,7],[0,3,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,4,7]],hz=m=>440*2**((m-69)/12);
let ongaku=null,zatsu;
const noise=()=>{if(!zatsu){zatsu=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=zatsu.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return zatsu};
function startMusic(){if(!S.snd)return;try{ac??=new(window.AudioContext||webkitAudioContext);ac.resume();const m=ac.createGain();m.gain.value=.55;m.connect(ac.destination);let n=0,t=ac.currentTime+.1;const q=60/126/2;
 const tone=(f,t,l,v,ty)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0006,t+l);o.connect(g).connect(m);o.start(t);o.stop(t+l+.02)},
 hit=(t,f,l,v)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise();b.type='highpass';b.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0006,t+l);s.connect(b).connect(g).connect(m);s.start(t,Math.random()*.5,l+.02)};
 const go=()=>{while(t<ac.currentTime+.5){const i=n%64,b=i>>3,k=i&7,r=BAS[b];if(MEL[i])tone(hz(MEL[i]),t,.34,.13,'triangle');if(!(k&1))tone(hz(r+(k===4?7:0)),t,.3,.2,'triangle');if(k===2||k===6)for(const x of WA[b])tone(hz(r+24+x),t,.22,.04,'square');if(!(k&3))tone(k?90:70,t,.16,.35,'sine');hit(t,7000,.05,.05);if(k===4)hit(t,1800,.13,.1);t+=q;n++}};
 go();ongaku={m,i:setInterval(go,150)}}catch{}}
function stopMusic(f=.6){const o=ongaku;ongaku=null;if(!o)return;clearInterval(o.i);try{o.m.gain.setTargetAtTime(0,ac.currentTime,f/4);setTimeout(()=>o.m.disconnect(),f*1000+300)}catch{}}
function hakushu(l=2,v=.16){if(!S.snd)return;try{ac??=new(window.AudioContext||webkitAudioContext);const m=ac.createGain(),b=ac.createBiquadFilter(),t=ac.currentTime;b.type='bandpass';b.frequency.value=1500;b.Q.value=.7;m.gain.value=1;b.connect(m).connect(ac.destination);for(let i=0;i<l*32;i++){const s=ac.createBufferSource(),g=ac.createGain(),a=t+Math.random()*l,w=v*(.4+Math.random()*.6)*Math.min(1,(t+l-a)/.7+.1);s.buffer=noise();s.playbackRate.value=.7+Math.random()*.7;g.gain.setValueAtTime(w,a);g.gain.exponentialRampToValueAtTime(.0006,a+.05);s.connect(g).connect(b);s.start(a,Math.random()*.9,.06)}(owari??=new Set).add(m);setTimeout(()=>{m.disconnect();owari.delete(m)},l*1000+300)}catch{}}
let owari;
// ---------- ファッションショー ----------
let shNo=0;const JUN=['さいしょは','つぎは','3ばんめは','4ばんめは','さいごは'];
const looks=()=>{const now=snap(),kind=p=>['f','h','u','s','l','k','g'].map(d=>p[d]+(p.c[ck(d,p[d])]||0)).join(),L=[now],K=new Set([kind(now)]);for(const p of album){if(L.length>4)break;const q={...p,f:p.f||'tsuin'};if(!K.has(kind(q))){K.add(kind(q));L.push(q)}}for(const e of[...HEN].sort(()=>Math.random()-.5)){if(L.length>2)break;const q=fuku(e);if(!K.has(kind(q))){K.add(kind(q));L.push({...q,b:0})}}return L};
const model=(p,g)=>$el(`<div class="mdl" style="--g:${g}px"><div class="yure">${sugata(p,true)}</div></div>`);
async function show(){if(isogashii)return;isogashii=true;const no=++shNo,W=$('show'),B=$('butai'),L=looks(),ok=()=>no===shNo,w=async t=>{await ms(t);if(!ok())throw 0};
 hideBar();$('prize').hidden=true;$('odai').hidden||odai(-1);B.innerHTML='';$('smsg').hidden=true;$('smei').textContent='';W.className='';W.hidden=false;
 try{ding([523,659,784,1047]);say('ファッションショーの はじまり、はじまり！');const all=L.map(yomu);await w(1300);W.classList.add('aku');startMusic();hakushu(1.6);await w(1100);W.classList.add('aruku');
  for(let i=0;i<L.length;i++){const p=L[i],g=Math.min(innerHeight*.64,innerWidth*1.3);await all[i];if(!ok())throw 0;const m=model(p,g),y=m.firstChild,t=i&&i===L.length-1?JUN[4]:JUN[i];B.append(m);
   $('smei').textContent=`${t} ${DAN.f[1].find(x=>x[0]===(p.f||'tsuin'))[1]}と ${find('u',p.u)[1]}！`;say($('smei').textContent);
   const ayumi=y.animate(yukkuri?[{},{}]:[{transform:'rotate(-1.6deg)'},{transform:'translateY(-1.6%)',offset:.25},{transform:'rotate(1.6deg)',offset:.5},{transform:'translateY(-1.6%)',offset:.75},{transform:'rotate(-1.6deg)'}],{duration:950*HAYA,iterations:Infinity});
   const iri=m.animate([{transform:`translate(-50%,${-innerHeight*.27}px) scale(.36)`,opacity:0},{opacity:1,offset:.12},{transform:'translate(-50%,0) scale(1)',opacity:1}],{duration:2900*HAYA,easing:'cubic-bezier(.35,.1,.6,1)',fill:'both'});await made(iri,2900);if(!ok())throw 0;
   ayumi.cancel();m.classList.add('niko');y.animate([{transform:'none'},{transform:'scale(1.03,.95)',offset:.12},{transform:'translateY(-7%)',offset:.4},{transform:'scale(1.02,.97)',offset:.75},{transform:'none'}],{duration:750*HAYA});ding([1047,1319,1568],'triangle',.1);hakushu(2);hearts(7);for(let j=0;j<4;j++){pika();await w(430)}await w(700);
   m.classList.remove('niko');const de=m.animate([{transform:'translate(-50%,0)',opacity:1},{transform:`translate(calc(-50% + ${(i%2?-1:1)*(innerWidth*.5+g*.4)}px),0)`,opacity:1}],{duration:950*HAYA,easing:'ease-in',fill:'both'});await made(de,950);m.remove();if(!ok())throw 0}
  // みんなで ならぶ
  await w(350);B.innerHTML='';W.classList.add('fin');const n=L.length,ni=n>3&&innerWidth<innerHeight,ret=ni?3:n,g=Math.min(innerHeight*(ni?.37:.56),innerWidth*.96/(.47*ret+.1));   /* 縦の画面で4人以上なら2列 */ L.forEach((p,i)=>{const m=model({...p,p:n>3?'':p.p},g);m.classList.add('niko');const ato=ni&&i>2,x=ato?i-3-(n-4)/2:i-(ret-1)/2;m.style.left=50+x*g*.47/innerWidth*100+'%';m.style.bottom=`calc(var(--ashi) + ${ato?g*.8:0}px + ${!ni&&i%2?2.5:0}vh)`;m.style.zIndex=ato||!ni&&i%2?0:1;B.append(m);m.animate([{transform:'translate(-50%,8%) scale(.8)',opacity:0},{transform:'translate(-50%,0)',opacity:1}],{duration:450*HAYA,delay:i*130*HAYA,fill:'both',easing:'ease-out'});m.firstChild.animate(yukkuri?[{},{}]:[{transform:'none'},{transform:'translateY(-4%)'},{transform:'none'}],{duration:900,delay:i*110,iterations:Infinity,easing:'ease-in-out'})});
  $('smei').textContent='だいせいこう！ とっても すてきな ショーでした！';say($('smei').textContent);hakushu(4,.2);kamifubuki();hearts(12);await w(2600);$('smsg').hidden=false;await w(5200);stopMusic(2)}catch(e){if(e)console.error(e)}
 if(ok())isogashii=false}
function endShow(){shNo++;isogashii=false;stopMusic(.3);owari?.forEach(m=>m.disconnect());try{speechSynthesis.cancel()}catch{}$('show').hidden=true;$('butai').innerHTML='';$('hana').innerHTML=''}
const tobu=(h,x,y,k,o)=>{const H=$('hana');if(H.childElementCount>70)return;const s=$el(h);s.style.left=x+'px';s.style.top=y+'px';H.append(s);s.animate(k,{easing:'ease-out',...o,duration:o.duration*HAYA}).onfinish=()=>s.remove()};
const HEART='<svg class="ht" viewBox="0 0 24 24"><path d="M12 21C5 15.500 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7.500-10 13z" fill="C" stroke="#fff" stroke-width="1.500"/></svg>',IR=['#ff7fa8','#ffd23f','#8fd0f5','#c79bf0','#ff9f6b'];
const heart=(x,y)=>tobu(HEART.replace('C',IR[Math.random()*5|0]),x,y,[{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(calc(-50% + ${Math.random()*80-40}px),-22vh) scale(1.1) rotate(${Math.random()*50-25}deg)`,opacity:0}],{duration:1500});
const hearts=n=>{for(let i=0;i<n;i++)setTimeout(()=>$('show').hidden||heart(innerWidth*(.1+Math.random()*.8),innerHeight*(.72+Math.random()*.15)),i*110*HAYA)};
const pika=()=>tobu('<i class="pk"></i>',innerWidth*(Math.random()<.5?.06+Math.random()*.2:.74+Math.random()*.2),innerHeight*(.74+Math.random()*.1),[{transform:'translate(-50%,-50%) scale(.2)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:.85,offset:.3},{transform:'translate(-50%,-50%) scale(.6)',opacity:0}],{duration:380});
const kamifubuki=()=>{for(let i=0;i<46;i++)tobu(`<i class="kf" style="background:${IR[i%5]}"></i>`,Math.random()*innerWidth,-20,[{transform:'none'},{transform:`translate(${Math.random()*120-60}px,108vh) rotate(${400+Math.random()*700}deg)`}],{duration:2600+Math.random()*2600,delay:Math.random()*1500*HAYA,fill:'backwards',easing:'linear'})};
$('show').addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;heart(e.clientX,e.clientY);heart(e.clientX,e.clientY);ding([1047+Math.random()*400|0],'triangle',.07)});
$('hensB').onclick=henshin;$('showB').onclick=show;$('sclose').onclick=()=>{endShow();ding([523])};$('sowari').onclick=()=>{endShow();happy(1200);jump();ding([784,1047])};$('smou').onclick=()=>{endShow();show()};
$('hmodo').onclick=()=>{hideBar();if(mae)kiru(mae);ding([784,659,523])};$('hmou').onclick=()=>henshin();
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#hbar,#girl,#petB'))hideBar()},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!$('show').hidden)endShow()});
