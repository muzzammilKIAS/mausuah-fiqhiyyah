{
const D=window.MF;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TASH=/[ً-ٰٟـۖ-ۭ]/g;
const nA=s=>String(s||'').replace(TASH,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
const nL=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/['`’‘ʿʾ\-]/g,'').replace(/\s+/g,' ');
const isAr=s=>/[؀-ۿ]/.test(s);
const fmt=n=>Number(n).toLocaleString('en-US');
const LS={get:(k,d)=>{try{return JSON.parse(localStorage.getItem('mf.'+k))??d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem('mf.'+k,JSON.stringify(v))}catch(e){}}};
const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',1800)};
const CAT={TH:['Taharah','#1f8a9e'],SL:['Solat & jenazah','#0b5f73'],ZK:['Zakat','#b8892b'],SM:['Puasa & iktikaf','#6b5ca5'],HJ:['Haji & umrah','#8a6d3b'],MU:['Muamalat','#3a6ea5'],NK:['Munakahat & keluarga','#c2477a'],JN:['Jenayah','#d2402a'],QD:['Kehakiman & siyasah','#455a9c'],MK:['Makanan & pakaian','#d97b29'],AD:['Adab & sosial','#4f8a8b'],US:['Usul & istilah','#6d7a80'],AQ:['Ibadah umum & lain','#8e5ba8']};
const MZ=[['hanafi','حنفي','Hanafi','#2f6db5'],['maliki','مالكي','Maliki','#b07a1f'],['syafii','شافعي',"Syafi'i",'#0f8a74'],['hanbali','حنبلي','Hanbali','#c0392b']];
const GL={'الألف':'أ','الباء':'ب','التاء':'ت','الثاء':'ث','الجيم':'ج','الحاء':'ح','الخاء':'خ','الدال':'د','الذال':'ذ','الراء':'ر','الزاي':'ز','السين':'س','الشين':'ش','الصاد':'ص','الضاد':'ض','الطاء':'ط','الظاء':'ظ','العين':'ع','الغين':'غ','الفاء':'ف','القاف':'ق','الكاف':'ك','اللام':'ل','الميم':'م','النون':'ن','الهاء':'هـ','الواو':'و','الياء':'ي'};
let TEKS=false;
const E=D.E, I=D.I, B=D.B, T=D.T;
const byId=new Map(E.map((e,i)=>[e.id,i]));
const LETTERS=[...new Set(E.map(e=>e.l))];
E.forEach(e=>{e.x=e.x||[];e.kA=nA(e.t);e.kL=nL((e.rm||'')+' | '+(e.bm||'')+' | '+(e.al||''));e.kB=nL((e.bm||'').split(/[;,(]/)[0]).trim();e.kAl=nL(e.al||'');e.back=[]});
E.forEach(e=>(e.r||[]).forEach(([,tid])=>{if(tid!=null&&byId.has(tid)&&tid!==e.id)E[byId.get(tid)].back.push(e.id)}));
const issueById=new Map(I.map(x=>[x.id,x]));
let tash=LS.get('tash',true), fs=LS.get('fs',1), lang=LS.get('lang','ab'), theme=LS.get('theme','');
const LANGL={ab:'Arab + BM',b:'BM sahaja',a:'Arab sahaja'};
document.documentElement.style.setProperty('--fs',fs);
const SV=(d,sw=1.8)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={
 home:SV('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>'),
 book:SV('<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20"/><path d="M8 7h8M8 10.5h5"/>'),
 scale:SV('<path d="M12 3v18M7 21h10M5 7h14"/><path d="M5 7l-3 6.5a3 3 0 0 0 6 0z"/><path d="M19 7l-3 6.5a3 3 0 0 0 6 0z"/>'),
 graph:SV('<circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="18" r="2.2"/><circle cx="12" cy="13" r="1.6"/><path d="M12 7.2v4.2M10.7 14.1l-4.1 2.4M13.3 14.1l4.1 2.4"/>'),
 tree:SV('<circle cx="12" cy="12" r="3"/><path d="M12 3a9 9 0 0 1 9 9h-6M12 3v6M3 12a9 9 0 0 0 9 9v-6M3 12h6M21 12a9 9 0 0 1-9 9"/>'),
 shelf:SV('<path d="M4 4h4v16H4zM10 4h4v16h-4z"/><path d="m16 5.2 3.6-1 3.3 15.4-3.6 1z"/>'),
 quiz:SV('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.3-2.5 3.8"/><path d="M12 17.2h.01" stroke-width="2.6"/>'),
 save:SV('<path d="M6 3h12v18l-6-4.2L6 21z"/>'),
 info:SV('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01" stroke-width="2.4"/>'),
 search:SV('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',2.2),
 more:SV('<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>'),
 sun:SV('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
 moon:SV('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
 arrow:SV('<path d="M5 12h14M13 6l6 6-6 6"/>',2),
 back:SV('<path d="M19 12H5M11 6l-6 6 6 6"/>',2)
};
const NAV=[['','Utama','home','Halaman utama, carian dan madah hari ini','#0b4a52'],['m','Madah','book',"Cari dan baca 3,010 istilah Mawsu'ah",'#0b5f73'],['k','Mazhab','scale','Banding pendapat empat mazhab','#2f6db5'],['g','Peta konsep','graph','Lihat hubungan antara istilah','#6b5ca5'],['p','Pohon topik','tree','Teroka topik fiqh secara berlapis','#b8892b'],['b','Kitab','shelf','Garis masa kitab muktabar mazhab','#8a6d3b'],['q','Kuiz','quiz','Uji kefahaman anda','#c2477a'],['s','Simpanan','save','Madah yang anda tanda dan sejarah bacaan','#0f8a74'],['a','Tentang','info','Sumber, kaedah dan panduan','#6d7a80']];
$('#nav').innerHTML=NAV.map(([k,n,i])=>`<a href="#/${k}" title="${n}">${IC[i]}<span>${n}</span></a>`).join('');
$('#bnav').innerHTML=`<a href="#/" data-k="">${IC.home}<span>Utama</span></a><a href="#/m" data-k="m">${IC.book}<span>Madah</span></a><button type="button" class="fab" id="bsearch" aria-label="Cari">${IC.search}<span>Cari</span></button><a href="#/k" data-k="k">${IC.scale}<span>Mazhab</span></a><button type="button" id="bmore" data-k="*">${IC.more}<span>Lagi</span></button>`;
$('#mls').innerHTML=NAV.map(([k,n,i,d])=>`<a href="#/${k}" data-k="${k}"><span class="tic">${IC[i]}</span><b>${n}</b><span>${d}</span></a>`).join('');
const more=$('#more');
const openMore=()=>{more.classList.add('on');setTimeout(()=>($('#mls a.on')||$('#mls a'))?.focus(),30)};
const closeMore=()=>more.classList.remove('on');
$('#bmore').onclick=openMore;$('#mclose').onclick=closeMore;
more.addEventListener('click',ev=>{if(ev.target===more||ev.target.closest('#mls a'))closeMore()});
const totop=$('#totop');addEventListener('scroll',()=>totop.classList.toggle('on',scrollY>700),{passive:true});
totop.onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
const applyTheme=t=>{theme=t;if(t)document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme;const b=$('#thbtn');const dk=t==='dark'||(!t&&matchMedia('(prefers-color-scheme:dark)').matches);if(b)b.innerHTML=dk?IC.sun:IC.moon;document.querySelector('meta[name=theme-color]')?.setAttribute('content',dk?'#05232a':'#072f35')};
applyTheme(theme);
$('#thbtn').onclick=()=>{const isDark=theme==='dark'||(!theme&&matchMedia('(prefers-color-scheme:dark)').matches);applyTheme(isDark?'light':'dark');LS.set('theme',theme)};
const TX=s=>tash?s:String(s||'').replace(TASH,'');
const app=$('#app');
const cat=b=>CAT[b]||['Lain-lain','#6d7a80'];
const marked=()=>LS.get('bm',[]);
const isMarked=k=>marked().includes(k);
const saveLbl=on=>`<svg class="ico" viewBox="0 0 24 24" fill="${on?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4.2L6 21z"/></svg>${on?'Disimpan':'Simpan'}`;
const toggleMark=k=>{let m=marked();m=m.includes(k)?m.filter(x=>x!==k):[k,...m];LS.set('bm',m);return m.includes(k)};
const pushHist=k=>{let h=LS.get('hist',[]).filter(x=>x!==k);h.unshift(k);LS.set('hist',h.slice(0,40))};
const cite=e=>`al-Mawsu'ah al-Fiqhiyyah al-Kuwaytiyyah (Kuwait: Wizarat al-Awqaf wa al-Syu'un al-Islamiyyah), jld. ${e.j}, hlm. ${e.p}, madah «${nA(e.t)}».`;
const narrow=()=>matchMedia('(max-width:900px)').matches;
const dayIdx=n=>{const d=new Date();return (d.getFullYear()*372+d.getMonth()*31+d.getDate())%n};

/* ---------- search ---------- */
function searchE(q,lim=60,inText=false){
 q=q.trim(); if(!q) return [];
 const out=[];
 if(isAr(q)){const a=nA(q);for(const e of E){let s=-1;if(e.kA===a)s=0;else if(e.kA.startsWith(a))s=1;else if(e.kA.includes(a))s=2;else if(inText&&TEKS&&(e.kD??=nA(e.d)).includes(a))s=4;if(s>=0)out.push([s,e])}}
 else{const l0=nL(q).trim(),l1=l0.replace(/([aiu])k$/,'$1');const seen=new Set();for(const l of l1!==l0&&l1.length>=3?[l0,l1]:[l0])for(const e of E){if(seen.has(e))continue;let s=-1;const rm=nL(e.rm||'');if(e.kAl&&(' '+e.kAl+' ').includes(' '+l+' '))s=0;else if(rm===l||e.kB===l)s=e.x.length?1.5:0.5;else if(rm.startsWith(l)||e.kB.startsWith(l))s=e.x.length?2.5:1;else if(e.kL.includes(l))s=e.kL.split(/[ ;,|]+/).some(w=>w.startsWith(l))?3:4;else if(inText&&TEKS&&l.length>=3&&(e.kT??=nL((e.td||'')+' '+(e.th||''))).includes(l))s=5;if(s>=0){seen.add(e);out.push([l===l0?s:s+.25,e])}}}
 out.sort((a,b)=>a[0]-b[0]||a[1].kA.length-b[1].kA.length);
 return out.slice(0,lim).map(x=>x[1]);
}
function searchI(q){const a=isAr(q)?nA(q):nL(q);return I.filter(x=>isAr(q)?nA(x.title+' '+x.path).includes(a):nL(x.tajuk+' '+x.soalan+' '+x.bab+' '+x.id).includes(a))}
function searchB(q){const a=isAr(q)?nA(q):nL(q);return B.filter(b=>isAr(q)?nA(b.t+' '+b.a+' '+(b.k||'')).includes(a):nL(b.lat||'').includes(a))}
function searchT(q){if(!isAr(q))return[];const a=nA(q);const r=[];for(const n of T){if(nA(n[3]).includes(a)){r.push(n);if(r.length>12)break}}return r.sort((x,y)=>x[2]-y[2])}

/* ---------- palette ---------- */
const pal=$('#pal'),pin=$('#pin'),pres=$('#pres');let psel=0,plinks=[];
function openPal(q=''){pal.classList.add('on');pin.value=q;renderPal();setTimeout(()=>pin.focus(),20)}
function closePal(){pal.classList.remove('on')}
function resultsHTML(q,ne=8){
  let h='';
  const e=searchE(q,ne,true),i=searchI(q).slice(0,5),b=searchB(q).slice(0,4),t=searchT(q).slice(0,5);
  if(e.length)h+='<div class="gh">Madah</div>'+e.map(x=>`<a href="#/m/${x.id}"><span><b>${esc(x.rm||'')}</b> <span class="mute">${esc(x.bm||'')}</span></span><span class="art ar">${esc(nA(x.t))}</span></a>`).join('');
  if(i.length)h+='<div class="gh">Masalah khilaf</div>'+i.map(x=>`<a href="#/k/${x.id}"><span><b>${esc(x.tajuk)}</b> <span class="mute">${esc(x.bab)}</span></span></a>`).join('');
  if(b.length)h+='<div class="gh">Kitab</div>'+b.map(x=>`<a href="#/b/${x.id}"><span class="mute">${esc(x.m)} · w. ${esc(x.dy||'')}H</span><span class="art ar">${esc(x.t)}</span></a>`).join('');
  if(t.length)h+='<div class="gh">Pohon topik Jami\' al-Fiqh</div>'+t.map(x=>`<a href="#/p/${x[0]}"><span class="mute">${fmt(x[4])} perenggan</span><span class="art ar">${esc(x[3])}</span></a>`).join('');
  if(!h)h='<div class="gh tips">Tiada padanan. Cuba ejaan lain (cth. <b>wudhu</b> atau <b>wuduk</b>) atau taip dalam tulisan Arab.</div>';
  return h;
}
function renderPal(){
 const q=pin.value.trim();let h='';
 if(!q){const hs=LS.get('hist',[]).slice(0,6).map(k=>histLink(k)).join('');h='<div class="gh tips">Taip istilah dalam tulisan rumi, Melayu atau Arab. Contoh: <b>wuduk</b> · <b>riba</b> · <b>nikah</b> · <bdi class="ar">صلاة</bdi> · <bdi class="ar">خيار</bdi></div>'+(hs?'<div class="gh">Baru dibaca</div>'+hs:'')}
 else h=resultsHTML(q);
 pres.innerHTML=h;plinks=$$('a',pres);psel=0;plinks[0]?.classList.add('sel');
}
function histLink(k){const [t,id]=k.split(':');if(t==='m'&&byId.has(+id)){const x=E[byId.get(+id)];return `<a href="#/m/${x.id}"><span><b>${esc(x.rm||'')}</b> <span class="mute">baru dibaca</span></span><span class="art ar">${esc(nA(x.t))}</span></a>`}if(t==='k'&&issueById.has(id)){const x=issueById.get(id);return `<a href="#/k/${x.id}"><span><b>${esc(x.tajuk)}</b> <span class="mute">baru dibaca</span></span></a>`}return ''}
pin.addEventListener('input',renderPal);
pin.addEventListener('keydown',ev=>{if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){ev.preventDefault();plinks[psel]?.classList.remove('sel');psel=(psel+(ev.key==='ArrowDown'?1:-1)+plinks.length)%Math.max(plinks.length,1);plinks[psel]?.classList.add('sel');plinks[psel]?.scrollIntoView({block:'nearest'})}else if(ev.key==='Enter'){if(plinks[psel]){location.hash=plinks[psel].getAttribute('href');closePal()}else{location.hash='#/m?q='+encodeURIComponent(pin.value);closePal()}}});
pres.addEventListener('click',ev=>{if(ev.target.closest('a'))closePal()});
pal.addEventListener('click',ev=>{if(ev.target===pal)closePal()});
$('#kopen').onclick=()=>openPal();$('#bsearch').onclick=()=>openPal();$('#pclose').onclick=closePal;
document.addEventListener('keydown',ev=>{
 if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();pal.classList.contains('on')?closePal():openPal()}
 else if(ev.key==='Escape'){closePal();closeMore()}
 else if(ev.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){ev.preventDefault();openPal()}
 else if(!/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&(ev.key==='ArrowLeft'||ev.key==='ArrowRight')){const a=$(ev.key==='ArrowRight'?'[data-next]':'[data-prev]');if(a)location.hash=a.getAttribute('href')}
});

/* ---------- views ---------- */
const petikan=e=>e.h?esc(TX(e.h).replace(/◆\s*/g,'').slice(0,180))+'…':'';
let todayE=null;
function home(){
 const cnt={};E.forEach(e=>cnt[e.b]=(cnt[e.b]||0)+1);
 const cats=Object.entries(cnt).sort((a,b)=>b[1]-a[1]);const mx=cats[0][1];
 const withH=E.filter(e=>e.hh&&e.bm);const today=withH[dayIdx(withH.length)];
 const iss=I[dayIdx(I.length)];todayE=today;
 const tryW=[['wuduk',0],['solat',0],['riba',0],['nikah',0],['zakat',0],['خيار',1]];
 app.innerHTML=`<section class="band deep hero"><div class="wrap">
 <div><p class="arT">الموسوعة الفقهية</p><h1>Mausu'ah Fiqhiyyah <em>interaktif</em></h1>
 <p class="lead">Ensiklopedia fiqh lengkap huruf alif hingga ya: ta'rif, hukum dan istilah berkaitan bagi setiap madah, berserta perbandingan empat mazhab terus daripada kitab muktabar.</p>
 <form class="search" id="hs" role="search" autocomplete="off">${IC.search}<input id="hq" placeholder="Taip istilah: wuduk, riba, نكاح…" aria-label="Cari madah" aria-controls="hres" aria-autocomplete="list"><button class="btn pri" type="submit">${IC.search}<span>Cari</span></button><div class="hres" id="hres" role="listbox"></div></form>
 <div class="try"><span>Cuba:</span>${tryW.map(([w,a])=>`<a href="#/m?q=${encodeURIComponent(w)}"${a?' class="ar"':''}>${esc(w)}</a>`).join('')}</div>
 <div class="stats"><div><b>${fmt(E.length)}</b><span>madah Kuwaytiyyah</span></div><div><b>45</b><span>jilid bercetak</span></div><div><b>${I.length}</b><span>masalah khilaf</span></div><div><b>${fmt(B.length)}</b><span>kitab mazhab</span></div><div><b>${fmt(T.length)}</b><span>nod pohon topik</span></div></div></div>
 <div><svg id="rose" viewBox="-335 -335 670 670" role="img" aria-label="Roset huruf: bilangan madah bagi setiap huruf. Tekan huruf untuk melihat madahnya."></svg><p class="mute" style="text-align:center;font-size:14px;margin:6px 0 0">Tekan mana-mana huruf untuk melihat madahnya</p></div>
 </div></section>
 <section class="band"><div class="wrap">
  <div class="shd"><h2>Apa yang anda ingin lakukan?</h2></div>
  <div class="tiles">${NAV.slice(1,7).map(([k,n,i,d,c])=>`<a class="tile" href="#/${k}" style="--c:${c}"><span class="tic">${IC[i]}</span><b>${n}</b><span>${d}</span></a>`).join('')}</div>
 </div></section>
 <section class="band" style="padding-top:0"><div class="wrap g3">
  <a class="panel card feat" href="#/m/${today.id}" style="gap:8px"><span class="kick">Madah hari ini</span><span class="t ar" style="font-size:42px">${esc(TX(today.t))}</span><b>${esc(today.rm)} — ${esc(today.bm)}</b><span class="ar mute" id="todayh" style="font-size:18px;line-height:1.9">${petikan(today)}</span><span class="meta" style="color:var(--goldInk);font-weight:700">Baca madah ini →</span></a>
  <a class="panel card feat" href="#/k/${iss.id}" style="gap:10px"><span class="kick">Khilaf pilihan · ${esc(iss.bab)}</span><b style="font:700 23px/1.25 var(--disp)">${esc(iss.tajuk)}</b><span>${esc(iss.soalan)}</span><div class="pills">${MZ.map(m=>pillH(iss,m)).join('')}</div></a>
  <div class="panel"><h3>Madah mengikut bab</h3><p class="mute" style="margin:-4px 0 8px;font-size:14px">Tekan satu bab untuk melihat senarai madahnya.</p><div class="bars">${cats.map(([k,n])=>`<a class="row" href="#/m?c=${k}"><span>${esc(cat(k)[0])}</span><span class="track"><span class="fill" style="display:block;width:${(n/mx*100).toFixed(1)}%;background:${cat(k)[1]}"></span></span><span class="n">${fmt(n)}</span></a>`).join('')}</div></div>
 </div></section>
 <section class="band" style="padding-top:0"><div class="wrap"><div class="shd"><h2>Contoh masalah khilaf</h2><a class="btn" href="#/k">Lihat semua ${I.length} masalah ${IC.arrow}</a></div><div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))">${I.filter((x,i)=>I.findIndex(y=>y.bab===x.bab)===i).slice(0,6).map(issueCard).join('')}</div></div></section>`;
 const hq=$('#hq'),hr=$('#hres');let hsel=-1,ht;
 const hlinks=()=>$$('a',hr);
 const showH=()=>{const q=hq.value.trim();if(!q){hr.classList.remove('on');hr.innerHTML='';return}hr.innerHTML=resultsHTML(q,6)+`<a href="#/m?q=${encodeURIComponent(q)}"><span><b>Lihat semua hasil untuk “${esc(q)}”</b></span><span class="go">${IC.arrow}</span></a>`;hr.classList.add('on');hsel=-1};
 hq.addEventListener('input',()=>{clearTimeout(ht);ht=setTimeout(showH,110)});
 hq.addEventListener('focus',()=>{if(hq.value.trim())showH()});
 hq.addEventListener('keydown',ev=>{const ls=hlinks();if(!ls.length)return;if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){ev.preventDefault();ls[hsel]?.classList.remove('sel');hsel=(hsel+(ev.key==='ArrowDown'?1:-1)+ls.length)%ls.length;ls[hsel].classList.add('sel');ls[hsel].scrollIntoView({block:'nearest'})}else if(ev.key==='Enter'&&hsel>=0){ev.preventDefault();location.hash=ls[hsel].getAttribute('href')}else if(ev.key==='Escape'){hr.classList.remove('on')}});
 if(!home.bound){home.bound=1;document.addEventListener('click',ev=>{const r=$('#hres');if(r&&!ev.target.closest('#hs'))r.classList.remove('on')})}
 $('#hs').onsubmit=ev=>{ev.preventDefault();location.hash='#/m?q='+encodeURIComponent(hq.value)};
 drawRose();
}
function drawRose(){
 const svg=$('#rose');if(!svg)return;const cnt={};E.forEach(e=>cnt[e.l]=(cnt[e.l]||0)+1);
 const n=LETTERS.length,mx=Math.max(...Object.values(cnt)),r0=92;let g='';
 const star=(R,k,rot)=>{let p=[];for(let i=0;i<k*2;i++){const a=Math.PI*i/k+rot,rr=i%2?R*0.72:R;p.push((rr*Math.cos(a)).toFixed(1)+','+(rr*Math.sin(a)).toFixed(1))}return p.join(' ')};
 g+=`<g class="spin"><polygon points="${star(84,16,0)}" fill="none" stroke="#d4b46a" stroke-width="1.5" opacity=".75"/><polygon points="${star(66,8,Math.PI/8)}" fill="#0b4a52" stroke="#d4b46a" stroke-width="2"/></g>`;
 g+=`<circle r="42" fill="#c5a059" stroke="#f1dfa6" stroke-width="2"/><text y="10" text-anchor="middle" fill="#1d1606" style="font:700 26px Reem Kufi,serif">فقه</text>`;
 LETTERS.forEach((L,i)=>{
  const a=-Math.PI/2-2*Math.PI*i/n, w=Math.PI/n*0.62, len=26+170*Math.sqrt(cnt[L]/mx);
  const P=(r,t)=>`${(r*Math.cos(t)).toFixed(1)},${(r*Math.sin(t)).toFixed(1)}`;
  const d=`M${P(r0,a-w*0.5)} L${P(r0+len*0.55,a-w)} L${P(r0+len,a)} L${P(r0+len*0.55,a+w)} L${P(r0,a+w*0.5)} Z`;
  const tx=(r0+len+20)*Math.cos(a),ty=(r0+len+20)*Math.sin(a);
  g+=`<g class="pet grow" style="animation-delay:${i*25}ms" data-l="${esc(L)}"><title>${esc(GL[L]||L)} · ${cnt[L]} madah</title><path d="${d}" fill="${i%2?'#46b8be':'#a6e2dd'}" opacity=".93"/><text x="${tx.toFixed(1)}" y="${(ty+8).toFixed(1)}" text-anchor="middle" fill="#e6f6f6" style="font:700 24px Amiri,serif">${esc(GL[L]||L)}</text></g>`;
 });
 svg.innerHTML=g;
 $$('.pet',svg).forEach(p=>p.onclick=()=>location.hash='#/m?l='+encodeURIComponent(p.dataset.l));
}
function pillH(x,m){const p=x.mz[m[0]]||{};const none=!p.hukum||p.hukum==='—';return `<span class="pill" style="background:${none?'var(--line)':m[3]};${none?'color:var(--mute)':''}"><b>${m[2]}</b><br>${esc(none?'—':p.hukum)}</span>`}
function issueCard(x){return `<a class="icard" href="#/k/${x.id}"><span class="meta">${esc(x.bab)}</span><b style="font-size:17px;line-height:1.3">${esc(x.tajuk)}</b><span class="mute" style="font-size:14px">${esc(x.soalan)}</span><div class="pills">${MZ.map(m=>pillH(x,m)).join('')}</div></a>`}

/* index */
function index(params){
 const L=params.get('l')||'',C=params.get('c')||'',Q=params.get('q')||'';
 app.innerHTML=`<section class="band deep"><div class="wrap"><h1>Indeks madah</h1><p class="mute">${fmt(E.length)} madah al-Mawsu'ah al-Fiqhiyyah al-Kuwaytiyyah, disusun ikut huruf. Tapis dengan huruf, bab atau carian Arab, rumi dan Melayu.</p></div></section>
 <section class="band"><div class="wrap idx"><aside class="side">
  <input class="inp" id="iq" placeholder="Cari madah…" value="${esc(Q)}" aria-label="Cari">
  <label class="chip" style="width:max-content"><input type="checkbox" id="itx"> Cari juga dalam teks ta'rif</label><label class="chip" style="width:max-content"><input type="checkbox" id="ixr"> Sembunyi rujukan silang</label>
  <details class="flt" ${narrow()&&!L?'':'open'}><summary>Huruf${L?`: <bdi class="ar">${esc(GL[L]||L)}</bdi>`:''}</summary><div class="letters">${LETTERS.map(l=>`<button type="button" data-l="${esc(l)}" class="${l===L?'on':''}" title="${esc(l)}">${esc(GL[l]||l)}</button>`).join('')}</div></details>
  <details class="flt" ${narrow()&&!C?'':'open'}><summary>Bab${C?`: ${esc(cat(C)[0])}`:''}</summary><div class="chips">${Object.entries(CAT).map(([k,[n,c]])=>`<button type="button" class="chip ${k===C?'on':''}" data-c="${k}"><span class="dot" style="background:${c}"></span>${n}</button>`).join('')}</div></details>
 </aside><div><div class="count" id="ic"></div><div class="cards" id="il"></div><div id="sent" style="height:40px"></div></div></div></section>`;
 const st={L,C,Q};
 const go=()=>{const p=new URLSearchParams();if(st.L)p.set('l',st.L);if(st.C)p.set('c',st.C);if(st.Q)p.set('q',st.Q);history.replaceState(null,'','#/m'+(p.toString()?'?'+p:''));run()};
 let tm;
 $$('.letters button').forEach(b=>b.onclick=()=>{clearTimeout(tm);st.Q=$('#iq').value;st.L=st.L===b.dataset.l?'':b.dataset.l;$$('.letters button').forEach(x=>x.classList.toggle('on',x.dataset.l===st.L));go()});
 $$('[data-c]').forEach(b=>b.onclick=()=>{clearTimeout(tm);st.Q=$('#iq').value;st.C=st.C===b.dataset.c?'':b.dataset.c;$$('[data-c]').forEach(x=>x.classList.toggle('on',x.dataset.c===st.C));go()});
 $('#iq').oninput=ev=>{clearTimeout(tm);tm=setTimeout(()=>{st.Q=ev.target.value;go()},160)};$('#itx').onchange=run;$('#ixr').onchange=run;
 let list=[],shown=0;
 function run(){
  list=st.Q.trim()?searchE(st.Q,5000,$('#itx').checked):E;
  list=list.filter(e=>(!st.L||e.l===st.L)&&(!st.C||e.b===st.C)&&!($('#ixr').checked&&e.x.length));
  $('#ic').textContent=`${fmt(list.length)} madah`+(st.L?` · huruf ${GL[st.L]||st.L}`:'')+(st.C?` · ${cat(st.C)[0]}`:'');
  $('#il').innerHTML='';shown=0;more();
 }
 function more(){const sl=list.slice(shown,shown+72);shown+=sl.length;$('#il').insertAdjacentHTML('beforeend',sl.map(entryCard).join(''))}
 const io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&shown<list.length)more()},{rootMargin:'600px'});io.observe($('#sent'));
 run();
}
function entryCard(e){return `<a class="card" href="#/m/${e.id}"><span class="t ar">${esc(TX(e.t))}</span><span class="rm">${esc(e.rm||'')}</span><span class="bm">${esc(e.bm||'')}</span>${e.x.length?`<span class="meta">Lihat <span class="ar" style="font-size:17px">${esc(e.x.map(x=>nA(x[0])).join('، '))}</span></span>`:''}<span class="meta"><span class="dot" style="background:${cat(e.b)[1]}"></span>${esc(cat(e.b)[0])} · jld. ${esc(e.j)}, hlm. ${esc(e.p)}</span></a>`}

/* entry */
function proseBM(s){return String(s||'').split('\n').map(l=>l.trim()).filter(Boolean).map(l=>l.startsWith('◆')?`<h4>${esc(l.slice(1).trim().replace(/:$/,''))}</h4>`:`<p>${esc(l)}</p>`).join('')}
function dual(ar,bm){return (lang!=='b'||!bm?prose(ar):'')+(lang!=='a'&&bm?`<div class="trb" lang="ms"><div class="lbl">Terjemahan bahasa Melayu</div>${proseBM(bm)}</div>`:'')}
function prose(s){return String(s||'').split('\n').map(l=>l.trim()).filter(Boolean).map(l=>l.startsWith('◆')?`<h4 class="ar">${esc(TX(l.slice(1).trim().replace(/:$/,'')))}</h4>`:`<p class="ar">${esc(TX(l))}</p>`).join('')}
function entry(id){
 const i=byId.get(id);if(i==null){app.innerHTML='<section class="band"><div class="wrap"><h2>Madah tidak dijumpai</h2><a class="btn" href="#/m">Ke indeks</a></div></section>';return}
 const e=E[i],pv=E[i-1],nx=E[i+1];pushHist('m:'+id);
 const rel=(e.r||[]);const back=e.back.filter(b=>!rel.some(r=>r[1]===b)).slice(0,24);
 app.innerHTML=`<section class="band deep ehead"><div class="wrap">
  <nav class="crumbs" aria-label="Laluan"><a href="#/">Utama</a><span>›</span><a href="#/m">Indeks madah</a><span>›</span><a href="#/m?l=${encodeURIComponent(e.l)}">Huruf ${esc(GL[e.l]||e.l)}</a></nav>
  <div class="meta" style="color:#cfe3e4"><a href="#/m?c=${e.b}" class="chip" style="background:transparent;color:#fff;border-color:#ffffff40"><span class="dot" style="background:${cat(e.b)[1]}"></span>${esc(cat(e.b)[0])}</a><span>Jilid ${esc(e.j)}, halaman ${esc(e.p)}</span></div>
  <p class="big ar">${esc(TX(e.t))}</p><div class="sub"><b>${esc(e.rm||'')}</b> — ${esc(e.bm||'')}</div>
  <div class="tools"><div class="tgrp"><small>Tindakan</small><div class="row2"><button class="btn" id="bmk" type="button">${saveLbl(isMarked('m:'+id))}</button><button class="btn" id="cpy" type="button">Salin rujukan</button></div></div><div class="tgrp"><small>Paparan bahasa</small><div class="seg" role="group" aria-label="Paparan bahasa">${['ab','b','a'].map(k=>`<button type="button" data-lg="${k}" class="${lang===k?'on':''}" aria-pressed="${lang===k}">${LANGL[k]}</button>`).join('')}</div></div><div class="tgrp"><small>Saiz teks &amp; baris</small><div class="row2"><button class="btn" id="fm" type="button" aria-label="Kecilkan teks">A−</button><button class="btn" id="fp" type="button" aria-label="Besarkan teks">A+</button><button class="btn" id="tsh" type="button">${tash?'Sembunyi baris':'Tunjuk baris'}</button></div></div></div>
 </div></section>
 <section class="band"><div class="wrap egrid"><article class="prose">
  ${e.x.length?xrefPanel(e):`<div class="sec" style="border:0;margin:0;padding:0"><h3>Ta'rif dan pengenalan</h3>${dual(e.d,e.td)}</div>`}
  ${e.h?`<div class="sec"><h3>Hukum <span class="ar mute" style="font-size:18px">${esc(TX(e.ht||''))}</span>${e.tht&&lang!=='a'?` <span class="mute" style="font-size:15px;font-weight:500">(${esc(e.tht.replace(/:\s*$/,''))})</span>`:''}</h3>${dual(e.h,e.th)}</div>`:''}
  ${e.o&&e.o.length?`<div class="sec"><h3>Kandungan madah (${e.o.length} tajuk)</h3><ol class="outl ${lang==='b'?'ltr':'ar'}">${e.o.map((o,i)=>`<li class="${lang==='b'?'':'ar'}">${lang!=='b'||!(e.ob&&e.ob[i])?esc(TX(o)):''}${lang!=='a'&&e.ob&&e.ob[i]?`<span class="ob">${esc(e.ob[i])}</span>`:''}</li>`).join('')}</ol></div>`:''}
  <div class="sec"><h3>Rujukan</h3><p class="cite">al-Mawsu'ah al-Fiqhiyyah al-Kuwaytiyyah (Kuwait: Wizarat al-Awqaf wa al-Syu'un al-Islamiyyah), jld. ${esc(e.j)}, hlm. ${esc(e.p)}, madah «<bdi class="ar">${esc(nA(e.t))}</bdi>».</p></div>
  <div class="pager">${pv?`<a class="btn" data-prev href="#/m/${pv.id}">${IC.back}<bdi class="ar">${esc(nA(pv.t))}</bdi></a>`:'<span></span>'}${nx?`<a class="btn" data-next href="#/m/${nx.id}"><bdi class="ar">${esc(nA(nx.t))}</bdi> →</a>`:''}</div>
 </article><aside class="side">
  ${rel.length||back.length?`<div class="panel"><h3>Rangkaian istilah</h3><svg id="mini" viewBox="-160 -160 320 320"></svg></div>`:''}
  ${rel.length?`<div class="panel"><h3>Istilah berkaitan</h3><div class="chips">${rel.map(([t,tid])=>tid!=null&&byId.has(tid)?`<a class="chip ar" href="#/m/${tid}" style="font-size:18px">${esc(nA(t))}</a>`:`<span class="chip ar mute" style="font-size:18px">${esc(nA(t))}</span>`).join('')}</div></div>`:''}
  ${back.length?`<div class="panel"><h3>Dirujuk oleh</h3><div class="chips">${back.map(b=>`<a class="chip ar" href="#/m/${b}" style="font-size:18px">${esc(nA(E[byId.get(b)].t))}</a>`).join('')}</div></div>`:''}
  ${relatedIssues(e)}
 </aside></div></section>`;
 $('#bmk').onclick=ev=>{const on=toggleMark('m:'+id);ev.currentTarget.innerHTML=saveLbl(on);ev.currentTarget.setAttribute('aria-pressed',on);toast(on?'Disimpan ke Simpanan':'Dibuang daripada Simpanan')};
 $('#cpy').onclick=()=>{navigator.clipboard?.writeText(cite(e)).then(()=>toast('Rujukan disalin'),()=>toast(cite(e)))};
 $('#tsh').onclick=()=>{const sy=scrollY;tash=!tash;LS.set('tash',tash);entry(id);scrollTo(0,sy)};
 $$('[data-lg]').forEach(b=>b.onclick=()=>{const sy=scrollY;lang=b.dataset.lg;LS.set('lang',lang);entry(id);scrollTo(0,sy);$(`[data-lg="${lang}"]`)?.focus({preventScroll:true})});
 const setFs=v=>{fs=Math.min(1.6,Math.max(.8,v));LS.set('fs',fs);document.documentElement.style.setProperty('--fs',fs)};
 $('#fm').onclick=()=>setFs(fs-.1);$('#fp').onclick=()=>setFs(fs+.1);
 drawMini(e,rel,back);
}
function xrefPanel(e){return `<div class="panel" style="display:grid;gap:14px"><h3 style="margin:0">Madah rujukan silang</h3><p style="margin:0">Mawsu'ah tidak membahaskan istilah ini di sini, sebaliknya merujuk pembaca kepada:</p>${lang!=='a'?`<p class="mute" style="margin:0" lang="ms"><b>Terjemahan:</b> ${/^\s*ر[\s:]/.test(nA(e.d))?'Rujuk':'Lihat'} ${e.x.map(([t,tid])=>{const g=tid!=null&&byId.has(tid)?E[byId.get(tid)]:null;return g?`${esc(g.rm||t)} (${esc(g.bm||'')})`:`${esc(t)} (bukan madah tersendiri)`}).join('; ')}.</p>`:''}${e.xn?`<p class="mute" style="margin:0;font-size:14px">${esc(e.xn)}</p>`:''}${e.x.map(([t,tid])=>{const g=tid!=null&&byId.has(tid)?E[byId.get(tid)]:null;return g?`<a class="card" href="#/m/${g.id}" style="background:var(--bg)"><span class="t ar" style="font-size:32px">${esc(TX(g.t))}</span><b>${esc(g.rm||'')} — ${esc(g.bm||'')}</b><span class="ar mute" style="font-size:18px;line-height:1.9">${esc(nA(g.d).replace(/◆/g,'').slice(0,220))}…</span><span class="meta">Baca madah ini · jld. ${esc(g.j)}, hlm. ${esc(g.p)}</span></a>`:`<span class="chip ar mute" style="font-size:20px">${esc(t)} (bukan madah tersendiri)</span>`}).join('')}</div>`}
function relatedIssues(e){const a=e.kA.replace(/^ال/,'');if(a.length<3||e.x.length)return '';const hits=I.filter(x=>nA(x.path).split(/[\s>()]+/).some(w=>w.replace(/^(و|ب|ل)?ال/,'')===a)).slice(0,4);return hits.length?`<div class="panel"><h3>Khilaf berkaitan</h3>${hits.map(x=>`<p><a href="#/k/${x.id}"><b>${esc(x.tajuk)}</b></a></p>`).join('')}</div>`:''}
function drawMini(e,rel,back){
 const svg=$('#mini');if(!svg)return;
 const ns=[...rel.map(([t,tid])=>({t:nA(t),id:tid,k:'r'})),...back.map(b=>({t:nA(E[byId.get(b)].t),id:b,k:'b'}))].slice(0,18);
 let g='';ns.forEach((n,i)=>{const a=-Math.PI/2+2*Math.PI*i/ns.length,x=118*Math.cos(a),y=118*Math.sin(a);g+=`<line x1="0" y1="0" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${n.k==='r'?'#3fb6c1':'#c8341f'}" stroke-width="1.5" opacity=".6"/>`});
 g+=`<circle r="44" fill="#0b4f5c"/><text y="8" text-anchor="middle" fill="#fff" style="font:700 22px Amiri,serif">${esc(nA(e.t).slice(0,10))}</text>`;
 ns.forEach((n,i)=>{const a=-Math.PI/2+2*Math.PI*i/ns.length,x=118*Math.cos(a),y=118*Math.sin(a);const ok=n.id!=null&&byId.has(n.id);g+=`<g ${ok?`data-id="${n.id}" style="cursor:pointer"`:''}><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${ok?8:5}" fill="${n.k==='r'?'#3fb6c1':'#c8341f'}"/><text x="${x.toFixed(1)}" y="${(y+(y<0?-13:24)).toFixed(1)}" text-anchor="middle" fill="currentColor" style="font:15px Amiri,serif">${esc(n.t.slice(0,14))}</text></g>`});
 svg.innerHTML=g;$$('[data-id]',svg).forEach(n=>n.onclick=()=>location.hash='#/m/'+n.dataset.id);
}

/* mazhab */
function mazhab(params){
 const mode=params.get('v')||'kad';const babs=[...new Set(I.map(x=>x.bab))];
 const filled=I.reduce((s,x)=>s+MZ.filter(m=>x.mz[m[0]]?.hukum&&x.mz[m[0]].hukum!=='—').length,0);
 app.innerHTML=`<section class="band deep"><div class="wrap"><h1>Perbandingan empat mazhab</h1><p class="mute" style="max-width:46em">${I.length} masalah khilaf masyhur. Setiap pendapat disokong petikan kitab muktabar mazhab itu sendiri, berserta jilid dan halaman, ayat dan hadis yang paling kerap dijadikan dalil. ${filled} daripada ${I.length*4} pendapat mempunyai nas terpilih.</p>
 <div class="tools"><a class="btn ${mode==='kad'?'pri':''}" href="#/k?v=kad">Kad</a><a class="btn ${mode==='matriks'?'pri':''}" href="#/k?v=matriks">Matriks</a></div></div></section>
 <section class="band"><div class="wrap">${mode==='matriks'?`<div class="tbl"><table class="stack"><thead><tr><th>Masalah</th>${MZ.map(m=>`<th>${m[2]}</th>`).join('')}</tr></thead><tbody>${I.map(x=>`<tr><td><a href="#/k/${x.id}">${esc(x.tajuk)}</a><br><span class="mute">${esc(x.bab)}</span></td>${MZ.map(m=>{const p=x.mz[m[0]]||{};const no=!p.hukum||p.hukum==='—';return `<td><span class="hk ${no?'none':''}" style="background:${m[3]};font-size:13px">${esc(no?'—':p.hukum)}</span></td>`}).join('')}</tr>`).join('')}</tbody></table></div>`
 :babs.map(b=>`<h2 style="margin-top:28px">${esc(b)}</h2><div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))">${I.filter(x=>x.bab===b).map(issueCard).join('')}</div>`).join('')}</div></section>`;
}
function issue(id){
 const x=issueById.get(id);if(!x){location.hash='#/k';return}
 pushHist('k:'+id);const k=I.indexOf(x),pv=I[k-1],nx=I[k+1];
 const cnt=x.counts||{};const order=['حنفي','مالكي','شافعي','حنبلي','ظاهري'];const cmx=Math.max(1,...order.map(o=>cnt[o]||0));
 app.innerHTML=`<section class="band deep"><div class="wrap">
  <nav class="crumbs" aria-label="Laluan"><a href="#/">Utama</a><span>›</span><a href="#/k">Perbandingan mazhab</a><span>›</span><span>${esc(x.bab)}</span></nav>
  <h1>${esc(x.tajuk)}</h1><p style="font-size:19px;max-width:44em">${esc(x.soalan)}</p>
  <p class="ar" style="font-size:20px;color:#9fe3e8;margin:0">${esc(x.path.split('>').map(s=>s.trim()).slice(-3).join(' ‹ '))}</p>
  <div class="tools"><button class="btn" id="bmk" type="button">${saveLbl(isMarked('k:'+id))}</button><button class="btn" id="trx" type="button">Tunjuk terjemahan</button><a class="btn" href="#/p/${x.tpos??''}">Lihat dalam pohon topik</a></div>
 </div></section>
 <section class="band"><div class="wrap">
  <div class="g3 dua"><div><h2>Ringkasan</h2><p style="font-size:18px">${esc(x.ringkasan)}</p></div>
  <div class="panel"><h3>Jejak dalam ${fmt(x.total)} perenggan kitab</h3><div class="bars">${order.map(o=>`<div class="row"><span>${esc(o==='ظاهري'?'Zahiri':MZ.find(m=>m[1]===o)?.[2])}</span><span class="track"><span class="fill" style="display:block;width:${((cnt[o]||0)/cmx*100).toFixed(1)}%;background:${MZ.find(m=>m[1]===o)?.[3]||'#6d7a80'}"></span></span><span class="n">${cnt[o]||0}</span></div>`).join('')}</div></div></div>
  <div class="mzg" style="margin-top:24px">${MZ.map(m=>mzCard(x,m)).join('')}</div>
  ${(x.quran||[]).length||(x.hadith||[]).length?`<div class="sec"><h2>Dalil yang paling kerap dirujuk</h2><div class="g3">
   ${(x.quran||[]).map(q=>`<div class="panel"><div class="meta">${esc(q.surah)} · ayat ${q.a1}${q.a2&&q.a2!==q.a1?'–'+q.a2:''}</div><p class="quran ar">${esc(q.text)}</p></div>`).join('')}
   ${(x.hadith||[]).map(h=>`<div class="panel"><div class="meta">Hadis</div>${h.matn?`<p class="ar" style="font-size:21px;line-height:1.9">«${esc(h.matn)}»</p>`:''}<p class="ar mute" style="font-size:16px">${esc(h.text)}</p></div>`).join('')}
  </div></div>`:''}
  ${x.kuiz?`<div class="sec"><h2>Uji faham</h2><div class="panel qz" id="mq"></div></div>`:''}
  <div class="pager">${pv?`<a class="btn" data-prev href="#/k/${pv.id}">${IC.back}${esc(pv.tajuk)}</a>`:'<span></span>'}${nx?`<a class="btn" data-next href="#/k/${nx.id}">${esc(nx.tajuk)} →</a>`:''}</div>
 </div></section>`;
 $('#bmk').onclick=ev=>{const on=toggleMark('k:'+id);ev.currentTarget.innerHTML=saveLbl(on);ev.currentTarget.setAttribute('aria-pressed',on);toast(on?'Disimpan ke Simpanan':'Dibuang daripada Simpanan')};
 $('#trx').onclick=ev=>{const on=$$('.tr').some(t=>t.hidden);$$('.tr').forEach(t=>t.hidden=!on);ev.target.textContent=on?'Sembunyi terjemahan':'Tunjuk terjemahan'};
 $$('.q .more').forEach(b=>b.onclick=()=>{const s=b.previousElementSibling;s.textContent=s.dataset.full;b.remove()});
 if(x.kuiz)mcq($('#mq'),x.kuiz,()=>{});
}
function mzCard(x,m){
 const p=x.mz[m[0]]||{};const no=!p.hukum||p.hukum==='—';
 return `<div class="mz" style="border-top:6px solid ${m[3]}"><div class="hd"><span class="nm">${m[2]}</span><span class="ar" style="font-size:20px;color:${m[3]}">${m[1]}</span></div>
 <div><span class="hk ${no?'none':''}" style="background:${m[3]}">${esc(no?'Tiada nas terpilih':p.hukum)}</span></div>
 <p style="margin:0">${esc(p.huraian||'')}</p>
 ${(p.q||[]).map(q=>{const full=q.text;const short=full.length>420?full.slice(0,420)+'…':full;return `<blockquote class="q ar" style="border-color:${m[3]}"><span data-full="${esc(TX(full))}">${esc(TX(short))}</span>${full.length>420?' <button class="more" type="button">baca penuh</button>':''}</blockquote>${q.tr?`<div class="tr" hidden>${esc(q.tr)}</div>`:''}<div class="meta"><span class="ar" style="font-size:16px">${esc(q.book)}</span> · ${esc(q.author||'')}${q.death?` (w. ${esc(String(q.death).replace(/\D+/g,''))}H)`:''} · jld. ${esc(q.vol??'-')}, hlm. ${esc(q.page??'-')}</div>`}).join('')}
 </div>`;
}
function mcq(box,k,cb){
 box.innerHTML=`<p style="font-size:18px;font-weight:700">${esc(k.soalan)}</p>${k.pilihan.map((o,i)=>`<button class="opt" type="button" data-i="${i}">${String.fromCharCode(65+i)}. ${esc(o)}</button>`).join('')}<p class="fb mute"></p>`;
 $$('.opt',box).forEach(b=>b.onclick=()=>{if(box.dataset.done)return;box.dataset.done=1;const i=+b.dataset.i,ok=i===k.jawapan;b.classList.add(ok?'ok':'bad');$$('.opt',box)[k.jawapan].classList.add('ok');$('.fb',box).textContent=(ok?'Tepat. ':'Belum tepat. ')+(k.penjelasan||'');cb(ok)});
}

/* graph */
function graph(){
 app.innerHTML=`<section class="band deep"><div class="wrap"><h1>Peta konsep istilah</h1><p class="mute" style="max-width:46em">Setiap titik ialah satu madah; garisan menyambung madah dengan istilah berkaitan (al-alfaz zat al-silah) dan rujukan silang ("انظر") yang disenaraikan oleh Mawsu'ah sendiri. Seret untuk menggerak, tatal untuk zum, klik titik untuk membaca.</p></div></section>
 <section class="band"><div class="wrap"><div class="viz"><canvas id="gcv"></canvas><div class="float"><input class="inp" id="gq" placeholder="Cari titik… (Arab/rumi)"><span class="chip" style="background:#ffffffdd;color:#10282e" id="gst">Menyusun…</span></div><div class="gside" id="gside"></div></div>
 <div class="chips" style="margin-top:14px">${Object.entries(CAT).map(([k,[n,c]])=>`<button type="button" class="chip on" data-gc="${k}"><span class="dot" style="background:${c}"></span>${n}</button>`).join('')}</div></div></section>`;
 if(!window.d3){$('#gst').textContent='Perpustakaan grafik gagal dimuat (perlu internet).';return}
 const deg=new Map();const links=[];
 E.forEach(e=>[...(e.r||[]),...e.x].forEach(([,t])=>{if(t!=null&&byId.has(t)&&t!==e.id){links.push({source:e.id,target:t});deg.set(e.id,(deg.get(e.id)||0)+1);deg.set(t,(deg.get(t)||0)+1)}}));
 const nodes=E.filter(e=>deg.has(e.id)).map(e=>({id:e.id,e,d:deg.get(e.id)}));
 const cv=$('#gcv'),ctx=cv.getContext('2d');let W,H,dpr=devicePixelRatio||1,tf=d3.zoomIdentity,hover=null,sel=null,hi=new Set(),off=new Set();
 const size=()=>{W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;draw()};
 const sim=SIM=d3.forceSimulation(nodes).force('link',d3.forceLink(links).id(d=>d.id).distance(28).strength(.5)).force('charge',d3.forceManyBody().strength(-26).distanceMax(320)).force('x',d3.forceX().strength(.04)).force('y',d3.forceY().strength(.04)).alphaDecay(.03).on('tick',draw).on('end',()=>$('#gst').textContent=`${fmt(nodes.length)} madah · ${fmt(links.length)} pautan`);
 function draw(){
  if(!W)return;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);ctx.save();ctx.translate(W/2+tf.x,H/2+tf.y);ctx.scale(tf.k,tf.k);
  ctx.lineWidth=.6/tf.k;
  for(const l of links){if(off.has(l.source.e?.b)||off.has(l.target.e?.b))continue;const on=sel&&(l.source===sel||l.target===sel);ctx.strokeStyle=on?'#ff6a4d':'rgba(159,227,232,.18)';ctx.lineWidth=(on?1.6:.6)/tf.k;ctx.beginPath();ctx.moveTo(l.source.x,l.source.y);ctx.lineTo(l.target.x,l.target.y);ctx.stroke()}
  for(const n of nodes){if(off.has(n.e.b))continue;const r=2+Math.sqrt(n.d)*1.6;ctx.fillStyle=hi.size&&!hi.has(n.id)?'rgba(120,140,145,.35)':cat(n.e.b)[1];ctx.beginPath();ctx.arc(n.x,n.y,r,0,7);ctx.fill();if(n===sel||n===hover||hi.has(n.id)){ctx.strokeStyle='#fff';ctx.lineWidth=2/tf.k;ctx.stroke()}}
  ctx.fillStyle='#e6f6f6';ctx.textAlign='center';
  for(const n of nodes){if(off.has(n.e.b))continue;if(n.d>=9&&tf.k>0.7||tf.k>2.2||n===hover||n===sel||hi.has(n.id)){ctx.font=`${Math.max(11,14/Math.sqrt(tf.k))/tf.k*Math.min(tf.k,1.6)}px Amiri`;ctx.fillText(nA(n.e.t),n.x,n.y-(4+Math.sqrt(n.d)*1.6))}}
  ctx.restore();
 }
 const pick=ev=>{const r=cv.getBoundingClientRect();const[x,y]=tf.invert([ev.clientX-r.left-W/2,ev.clientY-r.top-H/2]);return sim.find(x,y,12/tf.k)};
 const zm=d3.zoom().scaleExtent([.2,8]).on('zoom',ev=>{tf=ev.transform;draw()});
 d3.select(cv).call(zm).on('dblclick.zoom',null);
 cv.addEventListener('mousemove',ev=>{const n=pick(ev);if(n!==hover){hover=n;draw()}const t=$('#tip');if(n){t.style.display='block';t.style.left=ev.clientX+12+'px';t.style.top=ev.clientY+12+'px';t.textContent=`${nA(n.e.t)} · ${n.e.rm||''} — ${n.e.bm||''}`}else t.style.display='none'});
 cv.addEventListener('mouseleave',()=>$('#tip').style.display='none');
 cv.addEventListener('click',ev=>{const n=pick(ev);sel=n||null;draw();const s=$('#gside');if(!n){s.style.display='none';return}s.style.display='block';s.innerHTML=`<p class="ar" style="font-size:30px;font-weight:700;margin:0">${esc(TX(n.e.t))}</p><b>${esc(n.e.rm||'')}</b> <span class="mute">${esc(n.e.bm||'')}</span><p class="ar mute" style="font-size:17px;line-height:1.8">${esc(nA(n.e.d).replace(/◆/g,'').slice(0,170))}…</p><a class="btn pri" href="#/m/${n.id}">Baca madah</a>`});
 $('#gq').oninput=ev=>{const q=ev.target.value.trim();hi=new Set(q?searchE(q,40).map(e=>e.id):[]);const f=nodes.find(n=>hi.has(n.id));if(f){sel=f;tf=d3.zoomIdentity.translate(-f.x*1.6,-f.y*1.6).scale(1.6);d3.select(cv).call(zm.transform,tf)}draw()};
 $$('[data-gc]').forEach(b=>b.onclick=()=>{b.classList.toggle('on');off.has(b.dataset.gc)?off.delete(b.dataset.gc):off.add(b.dataset.gc);draw()});
 const ro=new ResizeObserver(size);ro.observe(cv);
}

/* tree */
let TR=null,SIM=null;
function buildTree(){if(TR)return TR;const map=new Map();const root={pos:-1,t:'Jami\' al-Fiqh',c:0,children:[],lv:-1};map.set(-1,root);for(const[pos,par,lv,t,c]of T){const n={pos,t,c,lv,children:[]};map.set(pos,n);(map.get(par)||root).children.push(n)}const fix=n=>{const s=n.children.reduce((a,ch)=>a+fix(ch),0);n.own=Math.max(0,n.c-s);if(n.pos===-1)n.c=s;return n.c||s};fix(root);TR={root,map};return TR}
function tree(pos){
 app.innerHTML=`<section class="band deep"><div class="wrap"><h1>Pohon topik fiqh</h1><p class="mute" style="max-width:46em">Al-Syajarah al-Mawdu'iyyah Jami' al-Fiqh: ${fmt(27491)} nod topik (${fmt(T.length)} dipaparkan di sini, hingga lima aras) yang memetakan ${fmt(1099270)} pautan perenggan dalam 100 kitab. Saiz lengkok mengikut bilangan perenggan. Tekan untuk mendalami, tekan bahagian tengah untuk kembali.</p></div></section>
 <section class="band"><div class="wrap tgrid"><div><svg id="sun" viewBox="-310 -310 620 620"></svg></div><div><div class="crumb" id="tcr"></div><h2 class="ar" id="tti" style="font-size:34px;margin:12px 0 4px"></h2><p class="mute" id="tco"></p><div class="bars" id="tch"></div></div></div></section>`;
 if(!window.d3){$('#tco').textContent='Perpustakaan grafik gagal dimuat (perlu internet).';return}
 const {root,map}=buildTree();
 const h=d3.hierarchy(root).sum(d=>d.children.length?d.own:d.c).sort((a,b)=>b.value-a.value);
 d3.partition().size([2*Math.PI,h.height+1])(h);h.each(d=>d.cur=d);
 const R=300/4.2;
 const arc=d3.arc().startAngle(d=>d.x0).endAngle(d=>d.x1).padAngle(d=>Math.min((d.x1-d.x0)/2,.004)).padRadius(R*1.5).innerRadius(d=>d.y0*R).outerRadius(d=>Math.max(d.y0*R,d.y1*R-1.5));
 const top=['#0b5f73','#c8341f','#b8892b','#3a6ea5','#6b5ca5'];
 const color=d=>{let a=d;while(a.depth>1)a=a.parent;const i=a.parent?a.parent.children.indexOf(a):0;return d3.interpolateRgb(top[i%5],'#e6f6f6')(Math.min(.65,(d.depth-1)*.17))};
 const svg=d3.select('#sun');const g=svg.append('g');
 const vis=d=>d.y1<=4&&d.y0>=1&&d.x1>d.x0;
 const path=g.selectAll('path').data(h.descendants().slice(1)).join('path').attr('fill',color).attr('fill-opacity',d=>vis(d.cur)?.95:0).attr('pointer-events',d=>vis(d.cur)?'auto':'none').attr('d',d=>arc(d.cur));
 path.on('click',(ev,d)=>focus(d)).on('mousemove',(ev,d)=>{const t=$('#tip');t.style.display='block';t.style.left=ev.clientX+12+'px';t.style.top=ev.clientY+12+'px';t.textContent=`${d.data.t} · ${fmt(d.value)} perenggan`}).on('mouseleave',()=>$('#tip').style.display='none');
 const center=g.append('circle').attr('r',R).attr('fill','#0b4f5c').style('cursor','pointer');
 const ctext=g.append('text').attr('text-anchor','middle').attr('fill','#fff').attr('dy','.35em').style('font','700 20px Amiri,serif').style('pointer-events','none');
 let cur=h;
 function focus(p){
  if(!p.children&&p!==h)p=p.parent;cur=p;
  h.each(d=>d.target={x0:Math.max(0,Math.min(1,(d.x0-p.x0)/(p.x1-p.x0)))*2*Math.PI,x1:Math.max(0,Math.min(1,(d.x1-p.x0)/(p.x1-p.x0)))*2*Math.PI,y0:Math.max(0,d.y0-p.depth),y1:Math.max(0,d.y1-p.depth)});
  const tr=svg.transition().duration(matchMedia('(prefers-reduced-motion:reduce)').matches?0:650);
  path.transition(tr).tween('data',d=>{const i=d3.interpolate(d.cur,d.target);return t=>d.cur=i(t)}).filter(function(d){return +this.getAttribute('fill-opacity')||vis(d.target)}).attr('fill-opacity',d=>vis(d.target)?.95:0).attr('pointer-events',d=>vis(d.target)?'auto':'none').attrTween('d',d=>()=>arc(d.cur));
  ctext.text(p===h?'الفقه':(p.data.t.length>12?p.data.t.slice(0,11)+'…':p.data.t));
  side(p);history.replaceState(null,'','#/p/'+(p.data.pos>=0?p.data.pos:''));
 }
 center.on('click',()=>focus(cur.parent||h));
 function side(p){
  const anc=p.ancestors().reverse();
  $('#tcr').innerHTML=anc.map((a,i)=>`<button type="button" data-k="${i}">${esc(a.depth?a.data.t:'الفقه')}</button>`).join('');
  $$('#tcr button').forEach(b=>b.onclick=()=>focus(anc[+b.dataset.k]));
  $('#tti').textContent=p.depth?p.data.t:'الفقه الإسلامي';
  $('#tco').textContent=`${fmt(p.value)} perenggan dipautkan · ${p.children?.length||0} cabang`;
  const ch=(p.children||[]).slice(0,40);const mx=ch[0]?.value||1;
  $('#tch').innerHTML=ch.map((c,i)=>`<a class="row" href="javascript:void 0" data-i="${i}" style="grid-template-columns:minmax(0,1fr) minmax(0,8em) 4.5em"><span class="ar" style="font-size:18px">${esc(c.data.t)}</span><span class="track"><span class="fill" style="display:block;width:${(c.value/mx*100).toFixed(1)}%;background:${color(c)}"></span></span><span class="n">${fmt(c.value)}</span></a>`).join('')||'<p class="mute">Nod daun (paras terdalam yang dipaparkan).</p>';
  $$('#tch a').forEach(a=>a.onclick=ev=>{ev.preventDefault();focus(ch[+a.dataset.i])});
 }
 const start=pos!=null&&pos!==''?h.descendants().find(d=>d.data.pos===+pos):null;
 focus(start||h);
}

/* books */
function books(id){
 const LN=[['حنفي','Hanafi','#2f6db5'],['مالكي','Maliki','#b07a1f'],['شافعي',"Syafi'i",'#0f8a74'],['حنبلي','Hanbali','#c0392b'],['ظاهري','Zahiri','#6b5ca5'],['إباضي','Ibadi','#8a6d3b'],['عام','Umum','#6d7a80']];
 const y0=150,y1=1400,X=y=>((y-y0)/(y1-y0)*100).toFixed(2);const mxp=Math.max(...B.map(b=>b.p||0));
 const sel=id!=null?B.find(b=>b.id===+id):null;
 const ticks=[200,400,600,800,1000,1200,1350];
 const laneDots=(m,c)=>{const bs=B.filter(b=>b.m===m&&b.dy).sort((a,b)=>a.dy-b.dy||a.id-b.id);const off=[0,-9,9,-15,15];let prev=-999,k=0;return bs.map(b=>{k=(b.dy-prev<=6)?(k+1)%off.length:0;prev=b.dy;const s=10+Math.sqrt((b.p||1)/mxp)*26;return `<a class="bdot" href="#/b/${b.id}" title="${esc(b.t)} — w. ${b.dy}H" style="left:${X(b.dy)}%;top:calc(50% + ${off[k]}px);width:${s}px;height:${s}px;background:${c};${sel&&sel.id===b.id?'outline:3px solid var(--acc)':''}"></a>`}).join('')};
 app.innerHTML=`<section class="band deep"><div class="wrap"><h1>${B.length} kitab, sebelas abad</h1><p class="mute" style="max-width:46em">Garis masa kitab Jami' al-Fiqh mengikut tahun wafat pengarang (Hijrah) dan mazhab. Saiz titik mengikut bilangan perenggan. Kitab Syiah tidak dipaparkan.</p></div></section>
 <section class="band"><div class="wrap"><div class="tl"><div class="tbl" style="overflow-x:auto"><div style="min-width:640px">${LN.map(([m,n,c])=>`<div class="lane"><span class="lb" style="color:${c}">${n}</span><div class="tr2">${laneDots(m,c)}</div></div>`).join('')}<div class="axis">${ticks.map(t=>`<span style="left:${X(t)}%">${t}H</span>`).join('')}</div></div></div><p class="hint mute">Leret carta ke kiri untuk abad seterusnya →</p></div>
 ${sel?`<div class="panel" style="margin-top:20px"><p class="ar" style="font-size:36px;font-weight:700;margin:0">${esc(sel.t)}</p><p class="ar" style="font-size:20px;margin:.2em 0">${esc(sel.a)} <span class="mute">(${esc(sel.d||'')})</span></p><div class="meta"><span class="chip">${esc(LN.find(l=>l[0]===sel.m)?.[1]||sel.m)}</span><span class="chip ar">${esc(sel.s||'')}</span><span class="chip">${fmt(sel.p||0)} perenggan</span></div>${sel.desc?`<p class="ar" style="font-size:19px;line-height:1.9">${esc(sel.desc)}${sel.desc.length>=420?'…':''}</p>`:''}${sel.ed?`<p class="mute ar">${esc(sel.ed)}</p>`:''}</div>`:''}
 <div class="chips" style="margin:22px 0 12px" id="bf"><button class="chip on" data-m="" type="button">Semua</button>${LN.map(([m,n,c])=>`<button class="chip" data-m="${m}" type="button"><span class="dot" style="background:${c}"></span>${n}</button>`).join('')}</div>
 <div class="cards" id="bl"></div></div></section>`;
 const list=m=>$('#bl').innerHTML=B.filter(b=>!m||b.m===m).sort((a,b)=>(a.dy||9999)-(b.dy||9999)).map(b=>`<a class="card" href="#/b/${b.id}"><span class="t ar" style="font-size:22px">${esc(b.t)}</span><span class="ar mute" style="font-size:17px">${esc(b.a)}</span><span class="meta"><span class="dot" style="background:${LN.find(l=>l[0]===b.m)?.[2]||'#6d7a80'}"></span>${esc(LN.find(l=>l[0]===b.m)?.[1]||b.m)} · w. ${esc(b.dy||'?')}H · ${fmt(b.p||0)} perenggan</span></a>`).join('');
 list('');$$('#bf button').forEach(b=>b.onclick=()=>{$$('#bf button').forEach(x=>x.classList.toggle('on',x===b));list(b.dataset.m)});
 if(sel)window.scrollTo({top:0});
}

/* quiz */
function quiz(params){
 const mode=params.get('m')||'istilah';let sc=0,n=0,streak=0;const best=LS.get('best',{});
 app.innerHTML=`<section class="band deep"><div class="wrap"><h1>Kuiz fiqh</h1><p class="mute">Uji kefahaman istilah dan khilaf mazhab. Markah terbaik disimpan dalam pelayar ini.</p><div class="tools"><a class="btn ${mode==='istilah'?'pri':''}" href="#/q?m=istilah">Istilah Mawsu'ah</a><a class="btn ${mode==='mazhab'?'pri':''}" href="#/q?m=mazhab">Khilaf mazhab</a></div></div></section>
 <section class="band"><div class="wrap qz"><div class="score"><span>Markah <b id="qs">0</b>/<span id="qn">0</span></span><span>Berturut <b id="qk">0</b></span><span class="mute">Terbaik berturut: <span id="qb">${best[mode]||0}</span></span></div><div class="panel" id="qbox" style="margin-top:14px"></div><p><button class="btn pri" id="qnext" type="button">Soalan seterusnya ${IC.arrow}</button></p></div></section>`;
 const pool=E.filter(e=>e.bm&&e.bm.length>3&&!e.x.length),iq=I.filter(x=>x.kuiz);let lastId=null;
 const rnd=a=>a[Math.floor(Math.random()*a.length)];
 function next(){
  const box=$('#qbox');box.dataset.done='';
  let k;
  if(mode==='mazhab'){const cand=iq.length>1?iq.filter(x=>x.id!==lastId):iq;const x=rnd(cand);lastId=x.id;k={...x.kuiz};box.innerHTML='';const h=document.createElement('div');box.append(h);mcq(h,k,done);h.insertAdjacentHTML('beforeend',`<p><a href="#/k/${x.id}">Baca masalah: ${esc(x.tajuk)} →</a></p>`);return}
  const e=rnd(pool);const same=pool.filter(o=>o.b===e.b&&o.id!==e.id&&o.bm!==e.bm);const opts=[e];let tries=0;while(opts.length<4&&tries<60){tries++;const o=rnd(same.length>8&&tries<30?same:pool);if(!opts.some(x=>x.bm===o.bm))opts.push(o)}opts.sort(()=>Math.random()-.5);
  k={soalan:'',pilihan:opts.map(o=>o.bm),jawapan:opts.indexOf(e),penjelasan:`${e.rm}: ${e.bm} (jld. ${e.j}, hlm. ${e.p}).`};
  box.innerHTML=`<p class="ar" style="font-size:52px;font-weight:700;text-align:center;margin:.2em 0">${esc(TX(e.t))}</p><p class="mute" style="text-align:center">Apakah maksud istilah ini?</p><div id="qh"></div><p><a href="#/m/${e.id}">Baca madah ini</a></p>`;mcq($('#qh'),k,done);
 }
 function done(ok){n++;if(ok){sc++;streak++}else streak=0;$('#qs').textContent=sc;$('#qn').textContent=n;$('#qk').textContent=streak;if(streak>(best[mode]||0)){best[mode]=streak;LS.set('best',best);$('#qb').textContent=streak}}
 $('#qnext').onclick=next;next();
}

/* saved */
function saved(){
 const m=marked(),h=LS.get('hist',[]);
 const row=k=>{const[t,id]=k.split(':');if(t==='m'&&byId.has(+id))return entryCard(E[byId.get(+id)]);if(t==='k'&&issueById.has(id))return issueCard(issueById.get(id));return ''};
 app.innerHTML=`<section class="band deep"><div class="wrap"><h1>Simpanan</h1><p class="mute">Madah dan masalah yang anda tanda, serta sejarah bacaan, disimpan dalam pelayar ini sahaja.</p></div></section>
 <section class="band"><div class="wrap"><h2>Ditanda (${m.length})</h2>${m.length?`<div class="cards">${m.map(row).join('')}</div>`:'<p class="mute">Belum ada. Tekan butang Simpan pada mana-mana madah atau masalah.</p>'}
 <h2 style="margin-top:32px">Baru dibaca</h2>${h.length?`<div class="cards">${h.slice(0,24).map(row).join('')}</div><p><button class="btn" id="clr" type="button">Kosongkan sejarah</button></p>`:'<p class="mute">Tiada sejarah lagi.</p>'}</div></section>`;
 $('#clr')&&($('#clr').onclick=()=>{LS.set('hist',[]);saved()});
}
function about(){
 app.innerHTML=`<section class="band deep"><div class="wrap"><h1>Tentang Mausu'ah ini</h1><p class="mute" style="max-width:46em">Sumber, kaedah dan batasan data.</p></div></section>
 <section class="band"><div class="wrap g3 g2">
 <div class="panel"><h3>Madah</h3><p>${fmt(E.length)} madah daripada <i>al-Mawsu'ah al-Fiqhiyyah</i> (Kuwait: Wizarat al-Awqaf wa al-Syu'un al-Islamiyyah, 45 jilid), dibaca daripada pangkalan Shamela setempat. Teks ta'rif dan hukum ialah petikan awal setiap madah, bertashkil seperti edisi bercetak; rujukan jilid dan halaman ialah halaman bercetak permulaan madah. Sebanyak ${fmt(E.filter(e=>e.x.length).length)} madah ialah rujukan silang ("انظر") yang dipautkan terus ke madah sasaran.</p></div>
 <div class="panel"><h3>Perbandingan mazhab</h3><p>${I.length} masalah dipilih melalui pohon topik Jami' al-Fiqh al-Islami. Bagi setiap mazhab, nas diambil daripada kitab muktamadnya (cth. Bada'i' al-Sana'i', Hasyiah al-Dasuqi, Mughni al-Muhtaj, Kasysyaf al-Qina'). Ayat al-Quran dalam rasm Uthmani daripada pangkalan Shamela; matan hadis daripada teks kitab yang memetiknya.</p></div>
 <div class="panel"><h3>Batasan</h3><p>Glosari Melayu, terjemahan Melayu, transliterasi, label hukum dan ringkasan khilaf ialah bantuan pembelajaran yang disediakan berbantukan AI berdasarkan nas yang dipaparkan sahaja; label "Tiada nas terpilih" bermaksud sampel ini belum memuatkan nas mazhab itu, bukan mazhab itu tiada pendapat. Semak nas asal sebelum memetik dalam penulisan atau fatwa. Kitab mazhab Syiah ditapis.</p></div>
 <div class="panel"><h3>Pintasan</h3><p><b>Ctrl/⌘ K</b> atau <b>/</b> — carian pantas · <b>← →</b> — madah atau masalah sebelum/seterus · <b>Esc</b> — tutup carian.</p></div>
 </div></section>`;
}

/* router */
function route(){
 const raw=location.hash.slice(1)||'/';const qi=raw.indexOf('?');const rawPath=qi>=0?raw.slice(0,qi):raw;const qs=qi>=0?raw.slice(qi+1):'';
 const dec=s=>{try{return decodeURIComponent(s)}catch(e){return s}};
 const parts=rawPath.split('/').filter(Boolean).map(dec);const params=new URLSearchParams(qs);
 const top=parts[0]||'';$$('#nav a').forEach(a=>{const on=a.getAttribute('href')==='#/'+top;a.classList.toggle('on',on);if(on)a.parentNode.scrollLeft=a.offsetLeft-a.parentNode.offsetLeft-(a.parentNode.clientWidth-a.offsetWidth)/2;on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 const inBar=['','m','k'].includes(top);$$('#bnav [data-k]').forEach(a=>a.classList.toggle('on',a.dataset.k==='*'?!inBar:a.dataset.k===top));$$('#mls a').forEach(a=>a.classList.toggle('on',a.dataset.k===top));closeMore();closePal();
 $('#tip').style.display='none';if(SIM){SIM.stop();SIM=null}
 if(top==='m'&&parts[1]&&!TEKS)app.innerHTML='<section class="band"><div class="wrap"><p>Memuatkan teks madah…</p></div></section>';
  else if(top==='m')parts[1]?entry(+parts[1]):index(params);
 else if(top==='k')parts[1]?issue(parts[1]):mazhab(params);
 else if(top==='g')graph();
 else if(top==='p')tree(parts[1]);
 else if(top==='b')books(parts[1]);
 else if(top==='q')quiz(params);
 else if(top==='s')saved();
 else if(top==='a')about();
 else home();
 if(!(top==='b'&&parts[1]))window.scrollTo(0,0);
}
addEventListener('hashchange',route);route();
/* teks penuh madah dimuat selepas paparan pertama */
function muatTeks(){const s=document.createElement('script');s.src=D.teks;
 s.onload=()=>{for(const [id,v] of Object.entries(window.MF_TEKS))Object.assign(E[byId.get(+id)],v);TEKS=true;
  if(/^#\/m\/./.test(location.hash))route();
  else if($('#todayh'))$('#todayh').innerHTML=petikan(todayE);
  else if($('#itx')?.checked)$('#itx').dispatchEvent(new Event($('#itx').onchange?'change':'input'))};
 s.onerror=()=>toast('Teks madah gagal dimuat. Muat semula halaman.');
 document.body.appendChild(s)}
muatTeks();
}
