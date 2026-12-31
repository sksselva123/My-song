const I={p:'images/image1.jpg',q:'images/image2.jpg',c:'images/image3.jpg',h:'images/image4.jpg'};
const S=[["Rathinamo Muthinamo",54,'p',"Rathinamo_Muthinamo.mp3"],["Avaru Nokinal Evaru",66,'q',"avaru_nokinal_evaru.mp3"],["Aruyirae Manipaya",44,'c',"aruyirae_manipaya.mp3"],["Kannukulle",99,'h',"kannukulle.mp3"],["Magale",49,'p',"magale.mp3"],["Munbe Vaa",90,'q',"Munbe_Vaa.mp3"],["Nee Vanthai En Vazhvile",69,'c',"nee_vanthai_en_vazhvile.mp3"],["Oruthikaga Valkira Jathi",84,'h',"oruthikaga_valkira_jathi.mp3"],["Pathavaikum Parvaikara",53,'p',"pathavaikum_parvaikara.mp3"],["Santhithome Kanakalil",30,'q',"santhithome_kanakalil.mp3"],["Vaseegara",36,'c',"vaseegara.mp3"],["Aeroplane 1",11,'p',"aeroplane 1.mp3"],["Anjaan BGM 1",25,'q',"anjaanbgm1.mp3"],["Anjaan BGM 2",54,'c',"anjaan bgm2.mp3"],["Om Fa Fa Fa",60,'h',"om Fa fa fa.mp3"],["Unnakul Nane",55,'p',"unnakul nane.mp3"],["Pookkal Pookkum",44,'h',"pookkal_pookkum.mp3"],["Yen En Vazhvil Vanthai",68,'p',"yen_en_vazhvil_vanthai_.mp3"],["Moongil Thottam",13,'p',"Moongil thottam.mp3"],["Kangal Irandal",23,'q',"kangal irandal.mp3"],["Oorum Blood",58,'c',"Oorum blood.mp3"],["Udungada Sangu",41,'h',"udungada sangu.mp3"],["Vizhiye Kalangathey",33,'p',"Vizhiye kalangathey.mp3"],["Superman",33,'q',"Superman.mp3"]].map(x=>({t:x[0],d:x[1],th:x[2],url:x[3],big:x[0],len:x[1]}));
const $=i=>document.getElementById(i),au=$('au');let n=5,pos=0,on=false,shuf=false,only=false,fav=[];
try{fav=JSON.parse(localStorage.fav||'[]')}catch(e){}
const f=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const bg=(el,k,size,at)=>{if(!I[k]||!size)return;el.style.background=`url(${I[k]}) ${at}/${size} no-repeat`};
$('cv').src=I.c;bg($('sb'),'p','340px','-60px -126px');bg($('favs'),'h','cover','center 20%');
const go=v=>{document.querySelectorAll('figure').forEach(f=>f.classList.remove('active'));$(v).classList.add('active');window.scrollTo({top:0,behavior:'smooth'})};
function row(i,top,num,disp){const s=S[i],b=document.createElement('button');b.className='row a';b.style.top=top+'px';b.style.height=(num?41:30)+'px';
b.innerHTML=`<img src="${I[s.th]}" alt="" style="object-position:${['center 20%','center 60%','center 35%','center 80%'][i%4]}">`+(num?`<span class="n">${String(disp||i+1).padStart(2,'0')}</span>`:'')+`<span>${s.t}${num?`<small>Tamil • ${f(s.d)}</small>`:''}</span><i>${(i===n&&on)?'❚❚':'▶'}</i>`;if(i===n)b.style.borderColor='#d9a441';b.onclick=()=>play(i);return b}
function lists(){const q=$('q').value.trim().toLowerCase(),nz=q.replace(/[^a-z0-9]/g,''),nm=t=>t.toLowerCase().replace(/[^a-z0-9]/g,'');
const h=q?S.map((s,i)=>i).filter(i=>nm(S[i].t).includes(nz)).slice(0,4):[n,...[10,11,3,0,1,2].filter(i=>i!==n)].slice(0,4);
$('recent').replaceChildren(...h.map((i,k)=>row(i,424+k*32)));
$('all').replaceChildren(...S.map((s,i)=>i).filter(i=>!only||fav.includes(i)).map((i,k)=>row(i,k*49,1,only?k+1:i+1)));const lc=$('libcount');if(lc)lc.textContent=only?(fav.length?`Favourites \u2022 ${fav.length} song${fav.length===1?'':'s'}`:'Favourites \u2022 no songs yet'):S.length+' songs';if(only&&!fav.length)$('all').innerHTML='<div style="padding:14px 8px;font-size:11px;color:#888">No favourites yet \u2014 tap \u2665 on a song in the Player to add it here.</div>'}
const ART=S.map((s,i)=>'pqch'[i%4]),BIG={p:['220px','0 -33px'],q:['220px','-30px -70px'],c:['cover','50% 20%'],h:['cover','50% 80%']},SM={p:['60px','-6px -8px'],q:['60px','-20px -30px'],c:['100px','-32px -17px'],h:['100px','-1px -41px']};let shown=n;
function pop(id,c){const e=$(id);e.classList.remove(c);void e.offsetWidth;e.classList.add(c)}
function paint(){const s=S[n],k=ART[n];if(shown!==n){shown=n;pop('art','mass');pop('pp','mass');pop('t','rise')}$('t').textContent=s.big;$('ft').textContent=s.t;$('a').textContent='A. R. Rahman  •  Tamil Hits';
$('cv').src=I[S[n].th];document.querySelector('[data-p]').textContent=on?'❚❚':'▶';
$('seek').max=s.len;$('seek').value=pos;$('seek').style.setProperty('--p',pos/s.len*100+'%');$('cur').textContent=f(pos);$('dur').textContent=f(s.len);
bg($('art'),k,...BIG[k]);$('pp').style.background='#d9a441';$('pp').style.color='#111';$('pp').textContent=on?'❚❚':'▶';
$('love').textContent=fav.includes(n)?'♥':'♡';$('sh').style.color=shuf?'#d9a441':'#999'}
function run(v){on=v;if(S[n].url){if(!au.src||!decodeURIComponent(au.src).endsWith(S[n].url)){au.src=S[n].url}v?au.play().catch(()=>{on=false;paint()}):au.pause()}lists();paint()}
function load(i){au.pause();n=i;pos=0;if(S[i].url)au.src=S[i].url;else au.removeAttribute('src')}
function play(i){if(i!==n)load(i);run(true);go('player')}
function step(d){let i=(n+d+S.length)%S.length;if(shuf&&d>0)i=(n+1+Math.floor(Math.random()*(S.length-1)))%S.length;const w=on;load(i);run(w)}
document.querySelector('[data-p]').onclick=()=>run(!on);
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>go(b.dataset.v));
document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{const v=b.dataset.nav;if(v==='home')go('home');else if(v==='search'){go('home');setTimeout(()=>$('q').focus(),80)}else if(v==='player'){go('player')}else if(v==='fav'){only=true;lists();go('library')}else if(v==='lib'){only=false;lists();go('library')}});
$('pp').onclick=()=>run(!on);$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);$('sh').onclick=()=>{shuf=!shuf;paint()};
$('love').onclick=()=>{fav=fav.includes(n)?fav.filter(x=>x!==n):[...fav,n];try{localStorage.fav=JSON.stringify(fav)}catch(e){}lists();paint()};
$('favs').onclick=()=>{only=true;lists()};$('menu').onclick=()=>{only=false;lists()};
$('q').oninput=lists;
$('seek').oninput=e=>{pos=+e.target.value;if(S[n].url)au.currentTime=pos;paint()};
$('file').onchange=e=>{const x=e.target.files[0];if(!x)return;S[n].url=URL.createObjectURL(x);load(n);run(true)};
au.onloadedmetadata=()=>{S[n].len=S[n].d=au.duration;lists();paint()};au.ontimeupdate=()=>{if(S[n].url){pos=au.currentTime;paint()}};au.onended=()=>step(1);
function fit(){const w=document.documentElement.clientWidth;$('stage').style.zoom=w<700?w/274:(w>=940?Math.min(1.5,w/940):Math.min(1.4,w/300))}
onresize=fit;fit();lists();paint();