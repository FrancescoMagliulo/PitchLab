/* PitchLab – Importazione di un allenamento da PDF */
'use strict';
let IMP=null;
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('load '+src));document.head.appendChild(s);});}
async function getPdfJs(){if(window.__pdfjs)return window.__pdfjs;const lib=await import(new URL('pdf.min.mjs',location.href).href);lib.GlobalWorkerOptions.workerSrc=new URL('pdf.worker.min.mjs',location.href).href;window.__pdfjs=lib;return lib;}
async function getOcr(lang){if(!window.Tesseract)await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');return window.Tesseract.createWorker(lang||'ita');}
function impProgress(msg,pct){const m=$('#impMsg'),b=$('#impBar');if(m)m.textContent=msg;if(b)b.style.width=Math.round(Math.min(100,Math.max(0,pct||0)))+'%';}
function importPdfStart(){const i=document.createElement('input');i.type='file';i.accept='application/pdf,.pdf';i.addEventListener('change',()=>{const f=i.files&&i.files[0];if(f)importPdf(f);});i.click();}
async function importPdf(file){
 openSheet(head('📄 Importa da PDF')+`<p id="impMsg" class="mut">Apro il PDF…</p><div class="pbar"><i id="impBar"></i></div><p class="mut small">Il file resta sul tuo dispositivo: non viene inviato a nessuno.</p>`);
 let pdfjs;try{pdfjs=await getPdfJs();}catch(e){impProgress('Impossibile caricare il lettore PDF. Controlla di aver caricato su GitHub i file pdf.min.mjs e pdf.worker.min.mjs.',0);return;}
 let doc;try{doc=await pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;}catch(e){impProgress('Questo file non sembra un PDF valido.',0);return;}
 const N=Math.min(doc.numPages,24),pages=[];
 for(let p=1;p<=N;p++){impProgress('Leggo la pagina '+p+' di '+N+'…',p/N*40);const pg=await doc.getPage(p);const vp0=pg.getViewport({scale:1});const sc=Math.min(2,1500/Math.max(vp0.width,vp0.height));const vp=pg.getViewport({scale:sc});
  const cv=document.createElement('canvas');cv.width=Math.round(vp.width);cv.height=Math.round(vp.height);const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);await pg.render({canvasContext:cx,viewport:vp}).promise;
  const tc=await pg.getTextContent();const items=tc.items.filter(it=>it.str&&it.str.trim()).map(it=>{const [a,b2,c2,d,e,f]=pdfjs.Util.transform(vp.transform,it.transform);const h=Math.hypot(c2,d)||10;return {t:it.str,x0:e/cv.width,x1:(e+it.width*sc)/cv.width,y0:(f-h)/cv.height,y1:f/cv.height};});
  pages.push({cv,lines:groupLines(items)});}
 const chars=pages.reduce((s,p)=>s+p.lines.reduce((a,l)=>a+l.t.length,0),0);let ocrNote='';
 if(chars<40*N){let worker=null;try{impProgress('Il PDF contiene solo immagini: riconosco il testo (OCR)… la prima volta può servire un minuto.',42);worker=await getOcr('ita');
   for(let p=0;p<N;p++){impProgress('Riconosco il testo: pagina '+(p+1)+' di '+N+'…',45+p/N*50);const r=await worker.recognize(pages[p].cv);const W=pages[p].cv.width,H=pages[p].cv.height;
    const nb=o=>({x0:o.bbox.x0/W,x1:o.bbox.x1/W,y0:o.bbox.y0/H,y1:o.bbox.y1/H});
    pages[p].lines=((r.data&&r.data.lines)||[]).filter(l=>l.text&&l.text.trim()).map(l=>Object.assign({t:l.text.replace(/\s+/g,' ').trim(),w:(l.words||[]).filter(w=>w.text&&w.text.trim()).map(w=>Object.assign({t:w.text.trim()},nb(w)))},nb(l)));}}
  catch(e){ocrNote='Non sono riuscito a leggere il testo (serve la connessione internet per il riconoscimento). Ho creato un esercizio per pagina: completa tu titoli e descrizioni.';}
  finally{if(worker)try{await worker.terminate();}catch(_){}}}
 impProgress('Preparo gli esercizi…',98);
 IMP=parseImport(pages);IMP.note=ocrNote;IMP.pages=pages;impReview();}
function groupLines(items){items.sort((a,b)=>(a.y1-b.y1)||(a.x0-b.x0));const L=[];items.forEach(it=>{const l=L.find(z=>Math.abs(z.y1-it.y1)<0.008&&it.x0-z.x1<0.05&&it.x0>=z.x0-0.01);if(l){l.t+=(it.x0-l.x1>0.003?' ':'')+it.t;l.x1=Math.max(l.x1,it.x1);l.y0=Math.min(l.y0,it.y0);l.w.push(it);}else L.push(Object.assign({w:[it]},it));});return L.map(l=>Object.assign(l,{t:l.t.replace(/\s+/g,' ').trim()}));}
const NOISE=/gemini notebook|setup operativo|^pagina \d+/i;
function goodLine(t){const s=t.replace(/[^A-Za-zÀ-ÿ]/g,'');return t.length>=14&&s.length/t.length>0.62&&t.split(' ').length>=3;}
function cleanLine(t){return t.replace(/^[^A-Za-zÀ-ÿ0-9(]+/,'').replace(/^(?:[A-Z]{1,2}\)|[|\[\]@®©]+)\s*/,'').replace(/^(?:ED|B|A|C)\s+(?=Fase|Vincolo|Trigger|Dinamica|Regol|Obiettiv)/,'').replace(/\s+[|]+$/,'').trim();}
function secOf(t){t=t.toLowerCase();if(/attivaz|riscald/.test(t))return 'A';if(/defatic|stretch|scarico/.test(t))return 'D';if(/partita|gara\b|11v11|11 contro 11/.test(t))return 'P';return 'C';}
function catOf(t,sec){t=t.toLowerCase();const R=[[/portier/,'POR'],[/rondo|possesso|non direzionat/,'POS'],[/dribbl|1 ?(v|contro) ?1|duell/,'DRI'],[/tiro|finalizz/,'TIR'],[/pressing|transiz/,'PRE'],[/costruz|uscita/,'COS'],[/difes|marcatur/,'DIF'],[/piazzat|corner|punizion/,'PIA'],[/atletic|forza|velocit|resistenz/,'ATL'],[/passagg|trasmission/,'PAS'],[/partita|tema|direzionat/,'SSG']];for(const [re,c] of R)if(re.test(t))return c;return sec==='A'?'ATT':sec==='D'?'DEF':sec==='P'?'SSG':'COS';}
function libMatch(title){const tok=s=>new Set(s.toLowerCase().replace(/[^a-zà-ÿ0-9 ]/g,' ').split(' ').filter(w=>w.length>2&&!/^(con|per|del|della|dei|delle|nel|sul|tra|fra|una|uno)$/.test(w)));const A=tok(title);if(!A.size)return null;let best=null,bs=0;
 LIB.forEach(e=>{const B=tok(e.title);let inter=0;A.forEach(w=>{if(B.has(w))inter++;});const s=inter/(A.size+B.size-inter);if(s>bs){bs=s;best=e;}});return bs>=0.5?best:null;}
function parseImport(pages){const res={title:'',date:'',time:'',coach:'',blocks:[]};const HDR=/(blocco|esercizio|fase|parte|step)\s*(\d+)\s*[|:\-–—.]\s*(.+)/i;
 pages.forEach((pg,pi)=>{const L=pg.lines.filter(l=>!NOISE.test(l.t));const all=L.map(l=>l.t).join('\n');
  const dm=all.match(/data\s*:?\s*(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})/i);if(dm&&!res.date){const yy=dm[3].length===2?'20'+dm[3]:dm[3];res.date=yy+'-'+pad(dm[2])+'-'+pad(dm[1]);}
  const om=all.match(/ora\s*:?\s*(\d{1,2})[:.](\d{2})/i);if(om&&!res.time)res.time=pad(om[1])+':'+om[2];
  const mm=all.match(/mister\s*:\s*([A-Za-zÀ-ÿ' ]{3,40}?)(?:\s{2,}|\s+durata|\n|$)/i);if(mm&&!res.coach)res.coach=mm[1].trim();
  if(!res.title){const tm=all.match(/(?:sessione\s+)?allenamento\s*:\s*\n?\s*([^\n]{2,50})/i);if(tm)res.title='Allenamento '+tm[1].trim();}
  const hi=L.findIndex(l=>HDR.test(l.t));if(hi<0)return;const hl=L[hi];let ht=hl.t.match(HDR)[3].trim();let from=null,to=null;
  const tr=ht.match(/\(\s*(\d{1,3})\s*[^\d\s\-–]{0,3}\s*[-–]\s*(\d{1,3})/)||ht.match(/(\d{1,3})\s*['’′°]\s*[-–]\s*(\d{1,3})/);if(tr){from=Number(tr[1]);to=Number(tr[2]);ht=ht.slice(0,tr.index).trim();}
  ht=ht.replace(/[\s|(),.;:\-–]+$/,'').trim();
  const after=L.filter((l,i)=>i>hi);const words=[];after.forEach(l=>(l.w&&l.w.length?l.w:[l]).forEach(w=>{if(/[A-Za-zÀ-ÿ]{3,}/.test(w.t))words.push(w);}));
  const top=Math.min(0.5,hl.y1+0.02);let crop={x:0,y:top,w:1,h:0.98-top};const cxw=w=>(w.x0+w.x1)/2;
  const R=words.filter(w=>cxw(w)>0.5),Lw=words.filter(w=>cxw(w)<0.5),pct=(a,q)=>{a=a.slice().sort((m,n)=>m-n);return a[Math.floor(q*(a.length-1))];};
  if(words.length>=12&&R.length/words.length>=0.62){const bx=Math.max(0.3,pct(R.map(w=>w.x0),0.08)-0.015);crop={x:0.02,y:top,w:bx-0.02,h:0.97-top};}
  else if(words.length>=12&&Lw.length/words.length>=0.62){const bx=Math.min(0.7,pct(Lw.map(w=>w.x1),0.92)+0.015);crop={x:bx,y:top,w:0.98-bx,h:0.97-top};}
  const inCrop=w=>crop.w<0.99&&cxw(w)>=crop.x&&cxw(w)<=crop.x+crop.w&&(w.y0+w.y1)/2>=crop.y;
  const T=after.map(l=>{if(!l.w||!l.w.length)return inCrop(l)?null:l;const k=l.w.filter(w=>!inCrop(w));if(!k.length)return null;return Object.assign({},l,{t:k.map(w=>w.t).join(' ')});}).filter(Boolean);
  const val=re=>{for(let i=0;i<T.length;i++){const m=T[i].t.match(re);if(m)return (m[1]||'').trim()||(T[i+1]?T[i+1].t:'');}return '';};
  const area=val(/^\W*(?:area|spazio|campo)\s*:\s*(.*)$/i),gioc=val(/^\W*giocatori\s*:\s*(.*)$/i),vol=val(/^\W*(?:volume|serie|durata)\s*:\s*(.*)$/i),mat=val(/^\W*materiale\s*:\s*(.*)$/i);
  const desc=[];let cur='';const txtL=T.filter(l=>!/^\W*(area|spazio|campo|giocatori|volume|serie|durata|materiale)\s*:/i.test(l.t)&&!/operativo/i.test(l.t));
  txtL.forEach(l=>{const t=cleanLine(l.t);if(!goodLine(t)&&!(cur&&/^[a-zà-ÿ]/.test(t)&&t.length>3)){if(/^[A-ZÀ-Ý][\wÀ-ÿ&' ]{2,34}(\([^)]*\))?:?$/.test(t)&&t.split(' ').length<=6&&/(fase|vincolo|trigger|dinamica|obiettiv|regol|rotazion|struttura|innesco|azione|princip)/i.test(t)){if(cur)desc.push(cur);cur=t.replace(/:$/,'')+':';}return;}
   if(cur&&(/^[a-zà-ÿ(]/.test(t)||/:$/.test(cur)))cur+=' '+t;else{if(cur)desc.push(cur);cur=t;}});if(cur)desc.push(cur);
  const org=[area&&'Area '+area,gioc&&'Giocatori '+gioc,vol&&'Volume '+vol].filter(Boolean).join(' · ');
  const descTxt=(org?'Organizzazione: '+org+'\n':'')+desc.map((d,k)=>(k===0?'Svolgimento: ':'')+d.replace(/\s+/g,' ')).join('\n');
  const gm=(gioc||'').match(/\d+(?:\s*[-–]\s*\d+)?/);const sec=secOf(ht+' '+all.slice(0,200));
  res.blocks.push({on:true,page:pi,title:ht||('Esercizio '+(res.blocks.length+1)),sec,cat:catOf(ht,sec),dur:from!=null&&to!=null&&to>from?to-from:15,players:gm?gm[0].replace(/\s/g,''):'',mat:mat||'',desc:descTxt,crop,useImg:true,lib:null});});
 if(!res.blocks.length)pages.forEach((pg,pi)=>{if(pi===0&&pages.length>1)return;const L=pg.lines.filter(l=>!NOISE.test(l.t));const first=L.find(l=>l.t.length>4);
  res.blocks.push({on:true,page:pi,title:first?first.t.slice(0,60):'Esercizio '+(pi+1),sec:'C',cat:'COS',dur:15,players:'',mat:'',desc:L.slice(1).map(l=>cleanLine(l.t)).filter(goodLine).join('\n'),crop:{x:0,y:0,w:1,h:1},useImg:true,lib:null});});
 res.blocks.forEach(b=>{const m=libMatch(b.title);if(m)b.libSug=m.id;});
 if(!res.title)res.title='Allenamento importato';return res;}
function cropThumb(b){const cv=IMP.pages[b.page].cv,c=b.crop;return shrink(cv,520,{x:c.x*cv.width,y:c.y*cv.height,w:c.w*cv.width,h:c.h*cv.height});}
function impReview(){const R=IMP;const opts=(sel)=>SECS.map(([k,l])=>`<option value="${k}" ${sel===k?'selected':''}>${l}</option>`).join('');
 openSheet(head('📄 Controlla e crea')+`${R.note?`<p class="warn small">${esc(R.note)}</p>`:`<p class="mut small" style="margin-top:0">Ho trovato <b class="w">${R.blocks.length}</b> esercizi. Controlla i dati, correggi se serve e premi “Crea allenamento”.</p>`}
<label for="iTitle">Titolo allenamento</label><input id="iTitle" maxlength="70" value="${esc(R.title)}">
<div class="grid2"><div><label for="iDate">Data</label><input id="iDate" type="date" value="${esc(R.date||today())}"></div><div><label for="iTime">Ora</label><input id="iTime" type="time" value="${esc(R.time||'18:00')}"></div></div>
${R.blocks.map((b,i)=>{const s=b.libSug&&getEx(b.libSug);return `<div class="card inner imp ${b.on?'':'off'}" data-i="${i}"><div class="row" style="justify-content:space-between"><b class="lime">Esercizio ${i+1}</b><label class="sw2"><input type="checkbox" data-change="impOn" data-i="${i}" ${b.on?'checked':''}> Includi</label></div>
<label>Titolo</label><input data-change="imp" data-f="title" data-i="${i}" maxlength="70" value="${esc(b.title)}">
<div class="grid2"><div><label>Parte</label><select data-change="imp" data-f="sec" data-i="${i}">${opts(b.sec)}</select></div><div><label>Minuti</label><input type="number" min="1" max="240" data-change="imp" data-f="dur" data-i="${i}" value="${esc(b.dur)}"></div></div>
<div class="grid2"><div><label>Giocatori</label><input data-change="imp" data-f="players" data-i="${i}" maxlength="20" value="${esc(b.players)}"></div><div><label>Categoria</label><select data-change="imp" data-f="cat" data-i="${i}">${Object.entries(CATS).map(([k,v])=>`<option value="${k}" ${b.cat===k?'selected':''}>${esc(v)}</option>`).join('')}</select></div></div>
<label>Descrizione</label><textarea rows="5" data-change="imp" data-f="desc" data-i="${i}">${esc(b.desc)}</textarea>
<label>Immagine</label><div class="impimg"><img src="${cropThumb(b)}" alt="Immagine esercizio ${i+1}" id="impImg${i}"></div>
<div class="row wrap" style="margin-top:6px"><button type="button" class="btn sec sm" data-action="impCrop" data-v="${i}">✂️ Ritaglia</button><label class="sw2"><input type="checkbox" data-change="impImgOn" data-i="${i}" ${b.useImg?'checked':''}> Usa l'immagine</label></div>
${s?`<div class="sug"><span>Simile a un esercizio della libreria: <b>${esc(s.title)}</b></span><label class="sw2"><input type="checkbox" data-change="impLib" data-i="${i}" ${b.lib?'checked':''}> Usa quello della libreria</label></div>`:''}</div>`;}).join('')}
<div class="err" id="err"></div><button type="button" class="btn full" data-action="impCreate" style="margin-top:12px">✅ Crea allenamento</button>`);}
function impCrop(i){const b=IMP.blocks[i],cv=IMP.pages[b.page].cv;const src=shrink(cv,1200);S.crop={i,c:Object.assign({},b.crop)};
 openSheet(head('✂️ Ritaglia l\'immagine')+`<p class="mut small" style="margin-top:0">Trascina il dito sull'immagine per scegliere la parte da tenere (di solito lo schema).</p>
<div class="cropbox" id="cropBox"><img src="${src}" alt="Pagina del PDF" draggable="false"><div class="crect" id="cRect"></div></div>
<div class="row wrap center-row"><button type="button" class="btn sec sm" data-action="cropPre" data-v="l">◧ Metà sinistra</button><button type="button" class="btn sec sm" data-action="cropPre" data-v="r">◨ Metà destra</button><button type="button" class="btn sec sm" data-action="cropPre" data-v="a">⬜ Tutta la pagina</button></div>
<button type="button" class="btn full" data-action="cropOk" style="margin-top:8px">✅ Usa questo ritaglio</button>`);cropDraw();}
function cropDraw(){const r=$('#cRect');if(!r||!S.crop)return;const c=S.crop.c;Object.assign(r.style,{left:c.x*100+'%',top:c.y*100+'%',width:c.w*100+'%',height:c.h*100+'%'});}
let cropDrag=null;
document.addEventListener('pointerdown',e=>{const box=e.target.closest('#cropBox');if(!box||!S.crop)return;e.preventDefault();const r=box.getBoundingClientRect();const p=ev=>[Math.max(0,Math.min(1,(ev.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(ev.clientY-r.top)/r.height))];const [x,y]=p(e);cropDrag={p,x,y};try{box.setPointerCapture(e.pointerId);}catch(_){}});
document.addEventListener('pointermove',e=>{if(!cropDrag)return;const [x,y]=cropDrag.p(e);const c=S.crop.c;c.x=Math.min(x,cropDrag.x);c.y=Math.min(y,cropDrag.y);c.w=Math.abs(x-cropDrag.x);c.h=Math.abs(y-cropDrag.y);cropDraw();});
document.addEventListener('pointerup',()=>{if(!cropDrag)return;cropDrag=null;const c=S.crop.c;if(c.w<0.05||c.h<0.05){Object.assign(c,{x:0,y:0,w:1,h:1});cropDraw();}});
async function impCreate(){const R=IMP;const title=$('#iTitle').value.trim()||'Allenamento',date=$('#iDate').value||today(),time=$('#iTime').value;const B=R.blocks.filter(b=>b.on);
 if(!B.length){$('#err').textContent='Includi almeno un esercizio.';return;}const items=[];
 for(const b of B){let exId;if(b.lib&&b.libSug)exId=b.libSug;else{const e={id:'m'+uid(),title:(b.title||'Esercizio').slice(0,70),cat:b.cat,dur:Number(b.dur)||15,players:b.players||'—',int:2,desc:b.desc||'',mat:b.mat||'',video:'',mine:true,src:'pdf'};
   if(b.useImg){const cv=R.pages[b.page].cv,c=b.crop;const url=shrink(cv,1100,{x:c.x*cv.width,y:c.y*cv.height,w:c.w*cv.width,h:c.h*cv.height});const k='im'+uid();await IDB.put(k,url);e.img=k;}
   data.exercises.unshift(e);exId=e.id;}
  items.push({uid:uid(),sec:b.sec,ex:exId,dur:Number(b.dur)||15});}
 const ord={A:0,C:1,P:2,D:3};items.sort((a,b)=>ord[a.sec]-ord[b.sec]);
 const tr={id:uid(),date,time,title,phase:'',goal:'',notes:'Importato da PDF',items,att:{},fb:{}};data.trainings.push(tr);save();IMP=null;closeSheet();S.tab='allenamenti';openPage('training',tr.id,'prog');toast('Allenamento importato ✅ Esercizi salvati nei Miei');}
/* azioni */
Object.assign(ACT,{
 importPdf(el,id,v,pid){importPdfStart();},
 impCrop(el,id,v,pid){impCrop(Number(v));},
 cropPre(el,id,v,pid){{const c=S.crop.c;Object.assign(c,v==='l'?{x:0,y:0,w:.5,h:1}:v==='r'?{x:.5,y:0,w:.5,h:1}:{x:0,y:0,w:1,h:1});cropDraw();return;}},
 cropOk(el,id,v,pid){{const i=S.crop.i;IMP.blocks[i].crop=S.crop.c;IMP.blocks[i].useImg=true;S.crop=null;impReview();setTimeout(()=>{const im=$('#impImg'+i);if(im)im.scrollIntoView({block:'center'});},50);return;}},
 impCreate(el,id,v,pid){impCreate();}
});
