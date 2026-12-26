/* PitchLab – Libreria esercizi, editor degli schemi e immagini */
'use strict';
function pEsercizi(){const mine=data.exercises.length;
 let h=`<h1>Esercizi</h1><input id="exQ" placeholder="🔍 Cerca tra ${LIB.length+mine} esercizi…" value="${esc(S.exQ)}" style="margin-bottom:10px"><div class="chips">`+
 [['ALL','Tutti'],['MINE','⭐ Miei ('+mine+')']].concat(Object.entries(CATS)).map(([k,l])=>`<button type="button" class="chip ${S.exCat===k?'on':''}" data-action="exCat" data-v="${k}">${esc(l)}</button>`).join('')+`</div><div id="exList">${exItems()}</div>`;
 return h+`<button type="button" class="fab" data-action="newEx">+ Esercizio</button>`;}
function exItems(){const q=S.exQ.trim().toLowerCase(),c=S.exCat;
 const L=allEx().filter(e=>(c==='ALL'||(c==='MINE'?e.mine:e.cat===c))&&(!q||e.title.toLowerCase().includes(q)||(e.desc||'').toLowerCase().includes(q)));
 if(!L.length)return `<div class="empty"><div class="big">📚</div><p>${c==='MINE'?'Non hai ancora esercizi tuoi. Creane uno con il pulsante qui sotto.':'Nessun esercizio trovato.'}</p></div>`;
 return `<p class="mut small">${L.length} esercizi</p>`+L.map(e=>`<div class="card click excard" data-action="viewEx" data-id="${esc(e.id)}"><div class="row" style="justify-content:space-between"><div class="kicker">${esc(CATS[e.cat]||'')}</div>${e.mine?'<span class="mine">Miei</span>':''}</div><div class="exrow"><div class="grow"><div class="ctitle">${esc(e.title)}</div><div class="mut small">⏱️ ${e.dur} min · 👥 ${esc(e.players)} · Intensità ${intDots(e.int)}</div></div>${hasVis(e)?`<div class="exthumb">${visHTML(e,'t')}</div>`:''}</div></div>`).join('');}
function exDetail(id,keep){const e=getEx(id);if(!e){toast('Esercizio non trovato');return;}
 openSheet(head(esc(e.title))+`<div class="row wrap" style="gap:6px;margin:6px 0 12px"><span class="badge g">${esc(CATS[e.cat]||'')}</span>${e.mine?'<span class="mine">Miei</span>':''}</div>
${hasVis(e)?`<div class="dgbox">${visHTML(e,'d')}</div>`:(e.mine?'':'<p class="mut small">🎨 Lo schema di questo esercizio arriverà con i prossimi aggiornamenti.</p>')}
${e.mine?`<div class="row wrap" style="margin-bottom:12px">${exImg(e)?`<button type="button" class="btn sec sm" data-action="imgPick" data-id="${e.id}">🖼️ Cambia immagine</button><button type="button" class="btn sec sm" data-action="imgDel" data-id="${e.id}">✕ Rimuovi immagine</button>`:`<button type="button" class="btn sec sm" data-action="dgEdit" data-id="${e.id}">✏️ ${getDiag(e)?'Modifica lo schema':'Disegna lo schema'}</button><button type="button" class="btn sec sm" data-action="imgPick" data-id="${e.id}">🖼️ Carica immagine</button>`}</div>`:''}
<div class="stats three"><div class="stat"><b>${e.dur}'</b><small>Durata</small></div><div class="stat"><b style="font-size:15px">${esc(e.players)}</b><small>Giocatori</small></div><div class="stat"><b>${intDots(e.int)}</b><small>Intensità</small></div></div>
<div class="desc">${esc(e.desc).split('\n').map(l=>{const m=l.match(/^(Organizzazione|Svolgimento|Varianti):\s*(.*)$/);return m?`<p><b class="lime">${m[1]}</b><br>${m[2]}</p>`:`<p>${l}</p>`;}).join('')}</div>
${e.mat?`<p><b class="lime">Materiale</b><br>${esc(e.mat)}</p>`:''}${e.video?`<a class="btn sec full" href="${esc(e.video)}" target="_blank" rel="noopener" style="display:block;text-align:center;text-decoration:none;margin-bottom:10px">▶️ Guarda il video</a>`:''}
${keep&&S.picker?`<button type="button" class="btn full" data-action="pickerBack">← Torna alla lista</button>`:''}
${e.mine?`<div class="row wrap"><button type="button" class="btn sec" data-action="editEx" data-id="${e.id}">✏️ Modifica</button><button type="button" class="btn danger" data-action="delEx" data-id="${e.id}">🗑️ Elimina</button></div>`:(keep?'':`<button type="button" class="btn sec full" data-action="dupEx" data-id="${e.id}">⭐ Copia nei Miei e personalizza</button>`)}`);}
function exForm(e){const isNew=!e||!e.mine;e=e||{cat:'ATT',dur:15,players:'',int:2,desc:'',mat:''};
 openSheet(head(isNew?'Nuovo esercizio “Mio”':'Modifica esercizio')+`<label for="xTitle">Titolo *</label><input id="xTitle" maxlength="70" value="${esc(e.title)}">
<label for="xCat">Categoria</label><select id="xCat">${Object.entries(CATS).map(([k,v])=>`<option value="${k}" ${e.cat===k?'selected':''}>${esc(v)}</option>`).join('')}</select>
<div class="grid2"><div><label for="xDur">Durata (min)</label><input id="xDur" type="number" min="1" max="240" value="${esc(e.dur)}"></div><div><label for="xPl">Giocatori</label><input id="xPl" maxlength="20" value="${esc(e.players)}" placeholder="Es. 10-14"></div></div>
<label for="xInt">Intensità</label><select id="xInt">${[[1,'Bassa'],[2,'Media'],[3,'Alta']].map(([k,v])=>`<option value="${k}" ${Number(e.int)===k?'selected':''}>${v}</option>`).join('')}</select>
<label for="xDesc">Descrizione</label><textarea id="xDesc" rows="6" maxlength="2000" placeholder="Organizzazione: …&#10;Svolgimento: …&#10;Varianti: …">${esc(e.desc)}</textarea>
<label for="xMat">Materiale</label><input id="xMat" maxlength="100" value="${esc(e.mat)}" placeholder="Es. coni, casacche, palloni">
<label for="xVid">Link video (facoltativo)</label><input id="xVid" type="url" maxlength="300" value="${esc(e.video)}" placeholder="Es. link YouTube o Instagram">
<div class="err" id="err"></div><button type="button" class="btn full" data-action="saveEx" data-id="${isNew?'':e.id}" style="margin-top:12px">💾 Salva nei Miei</button>`);}
function saveEx(id){const title=$('#xTitle').value.trim();if(!title){$('#err').textContent='Inserisci il titolo.';return;}
 let dur=parseInt($('#xDur').value,10);if(isNaN(dur)||dur<1)dur=10;if(dur>240)dur=240;
 const o={title,cat:$('#xCat').value,dur,players:$('#xPl').value.trim()||'—',int:Number($('#xInt').value)||2,desc:$('#xDesc').value.trim(),mat:$('#xMat').value.trim(),video:/^https?:\/\//i.test($('#xVid').value.trim())?$('#xVid').value.trim():'',mine:true};
 if(id){const e=data.exercises.find(x=>x.id===id);if(e)Object.assign(e,o);save();closeSheet();render();if(e)exDetail(id);toast('Esercizio salvato');return;}
 const e=Object.assign({id:'m'+uid()},o);data.exercises.unshift(e);
 if(S.picker){const t=data.trainings.find(x=>x.id===S.picker.tid);if(t)t.items.push({uid:uid(),sec:S.picker.sec,ex:e.id,dur:e.dur});save();closeSheet();render();toast('Esercizio creato e aggiunto ✅');return;}
 save();closeSheet();S.exCat='MINE';render();exDetail(e.id);toast('Salvato nei Miei ⭐ Ora puoi disegnare lo schema');}
const DG=window.PL_DG||null;
function getDiag(e){if(!e||!DG)return null;if(e.diagram&&e.diagram.items&&e.diagram.items.length)return e.diagram;return e.mine?null:(DG.lib[e.id]||null);}
function diagHTML(e,opt){const d=getDiag(e);return d?DG.svg(d,opt||{}):'';}
const DTOOLS=[['move','✋','Sposta'],['a','🔵','Squadra A'],['b','🔴','Squadra B'],['j','🟡','Jolly'],['g','🧤','Portiere'],['cone','🔺','Cono'],['ball','⚽','Palla'],['pole','🚧','Sagoma'],['mg','🥅','Porticina'],['goal','🥅','Porta'],['pass','➡️','Passaggio'],['run','⇢','Movimento'],['drib','〰️','Conduzione'],['zone','⬜','Zona'],['lbl','🔤','Lettera'],['del','🗑️','Cancella']];
const DHINT={move:'Trascina un elemento per spostarlo.',pass:'Trascina il dito: la linea segue il percorso (anche curvo).',run:'Trascina il dito per disegnare il movimento senza palla.',drib:'Trascina il dito per disegnare la conduzione palla.',zone:'Trascina in diagonale per disegnare una zona.',lbl:'Tocca un giocatore per dargli una lettera o un numero.',del:'Tocca un elemento per eliminarlo.'};
function dgOpen(eid){const e=data.exercises.find(x=>x.id===eid);if(!e)return;const src=getDiag(e);
 S.dg={eid,d:src?JSON.parse(JSON.stringify(src)):{f:'rect',items:[]},tool:(S.dg&&S.dg.tool)||'a',hist:[]};
 openSheet(head('✏️ Schema · '+esc(e.title))+`<div class="seg" id="dgF">${[['rect','Area libera'],['half','Metà campo'],['full','Campo intero']].map(([k,l])=>`<button type="button" class="${S.dg.d.f===k?'on':''}" data-action="dgField" data-v="${k}">${l}</button>`).join('')}</div>
<div class="dgtools" id="dgT">${DTOOLS.map(t=>`<button type="button" class="chip ${S.dg.tool===t[0]?'on':''}" data-action="dgTool" data-v="${t[0]}">${t[1]} ${t[2]}</button>`).join('')}</div>
<div class="dgwrap" id="dgEd">${DG.svg(S.dg.d,{id:'ed'})}</div><p class="mut small center" id="dgH">${DHINT[S.dg.tool]||'Tocca il campo per aggiungere l\'elemento.'}</p>
<div class="row wrap center-row"><button type="button" class="btn sec sm" data-action="dgUndo">↶ Annulla</button><button type="button" class="btn sec sm" data-action="dgClear">🗑️ Svuota</button></div>
<button type="button" class="btn full" data-action="dgSave" style="margin-top:8px">💾 Salva schema</button>`);}
function dgRefresh(){const w=$('#dgEd');if(w&&S.dg)w.innerHTML=DG.svg(S.dg.d,{id:'ed'});}
function dgSnap(){S.dg.hist.push(JSON.stringify(S.dg.d));if(S.dg.hist.length>60)S.dg.hist.shift();}
function dgHit(x,y,only){const it=S.dg.d.items;
 for(let i=it.length-1;i>=0;i--){const o=it[i];if(only&&o.t!==only)continue;if(o.x!=null&&o.t!=='circ'&&o.t!=='lad'&&Math.hypot(o.x-x,o.y-y)<5)return i;}
 if(only)return -1;
 for(let i=it.length-1;i>=0;i--){const o=it[i];if(o.pts){for(let k=0;k<o.pts.length;k+=2)if(Math.hypot(o.pts[k]-x,o.pts[k+1]-y)<4.5)return i;}
  if(o.t==='lad'&&x>=o.x&&x<=o.x+o.w&&Math.abs(y-o.y)<5)return i;if(o.t==='circ'&&Math.abs(Math.hypot(o.x-x,o.y-y)-o.r)<4)return i;}
 for(let i=it.length-1;i>=0;i--){const o=it[i];if(o.t==='zone'&&x>=Math.min(o.x1,o.x2)&&x<=Math.max(o.x1,o.x2)&&y>=Math.min(o.y1,o.y2)&&y<=Math.max(o.y1,o.y2))return i;}return -1;}
let dgDrag=null;
function dgPt(ev){const sv=$('#dgEd .dg');const r=sv.getBoundingClientRect();return [Math.max(1,Math.min(159,(ev.clientX-r.left)/r.width*160)),Math.max(1,Math.min(99,(ev.clientY-r.top)/r.height*100))];}
document.addEventListener('pointerdown',e=>{if(!S.dg||!e.target.closest('#dgEd'))return;e.preventDefault();const [x,y]=dgPt(e),g=S.dg,t=g.tool,R=v=>Math.round(v*10)/10;
 if('abjg'.includes(t)&&t.length===1){dgSnap();g.d.items.push({t:'p',c:t,x:R(x),y:R(y),l:''});dgRefresh();return;}
 if(['cone','ball','pole','mg','goal'].includes(t)){dgSnap();const o={t,x:R(x),y:R(y)};if(t==='mg'||t==='goal')o.r=null;g.d.items.push(o);dgRefresh();return;}
 if(['pass','run','drib'].includes(t)){dgSnap();const o={t,pts:[R(x),R(y),R(x),R(y)]};g.d.items.push(o);dgDrag={k:'line',o};return;}
 if(t==='zone'){dgSnap();const o={t:'zone',x1:R(x),y1:R(y),x2:R(x),y2:R(y)};g.d.items.splice(0,0,o);dgDrag={k:'zone',o};return;}
 const i=dgHit(x,y,t==='lbl'?'p':null);if(i<0)return;const o=g.d.items[i];
 if(t==='del'){dgSnap();g.d.items.splice(i,1);dgRefresh();return;}
 if(t==='lbl'){if(o.t!=='p')return;const v=prompt('Lettera o numero del giocatore (max 2 caratteri):',o.l||'');if(v==null)return;dgSnap();o.l=v.trim().slice(0,2).toUpperCase();dgRefresh();return;}
 if(t==='move'){dgSnap();dgDrag={k:'move',o,lx:x,ly:y};}});
document.addEventListener('pointermove',e=>{if(!dgDrag||!S.dg)return;const [x,y]=dgPt(e),R=v=>Math.round(v*10)/10,d=dgDrag;
 if(d.k==='line'){const p=d.o.pts,n=p.length;const px=p[n-4],py=p[n-3];if(Math.hypot(x-px,y-py)>9){p.splice(n-2,0,R(x),R(y));}p[p.length-2]=R(x);p[p.length-1]=R(y);}
 else if(d.k==='zone'){d.o.x2=R(x);d.o.y2=R(y);}
 else if(d.k==='move'){const dx=x-d.lx,dy=y-d.ly;d.lx=x;d.ly=y;const o=d.o;
  if(o.pts)for(let k=0;k<o.pts.length;k+=2){o.pts[k]=R(o.pts[k]+dx);o.pts[k+1]=R(o.pts[k+1]+dy);}
  else if(o.t==='zone'){o.x1=R(o.x1+dx);o.x2=R(o.x2+dx);o.y1=R(o.y1+dy);o.y2=R(o.y2+dy);}else{o.x=R(o.x+dx);o.y=R(o.y+dy);}}
 dgRefresh();});
document.addEventListener('pointerup',()=>{if(!dgDrag||!S.dg)return;const d=dgDrag;dgDrag=null;const it=S.dg.d.items;
 if(d.k==='line'){const p=d.o.pts;while(p.length>4&&Math.hypot(p[p.length-2]-p[p.length-4],p[p.length-1]-p[p.length-3])<2)p.splice(p.length-4,2);if(Math.hypot(p[p.length-2]-p[0],p[p.length-1]-p[1])<3){it.splice(it.indexOf(d.o),1);S.dg.hist.pop();}}
 if(d.k==='zone'&&(Math.abs(d.o.x2-d.o.x1)<4||Math.abs(d.o.y2-d.o.y1)<4)){it.splice(it.indexOf(d.o),1);S.dg.hist.pop();}
 dgRefresh();});
const IMG={};
const IDB={_p:null,
 db(){if(!this._p)this._p=new Promise((res,rej)=>{if(!window.indexedDB){rej(new Error('noidb'));return;}const r=indexedDB.open('pitchlab_img',1);r.onupgradeneeded=()=>r.result.createObjectStore('img');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});return this._p;},
 tx(mode,fn){return this.db().then(db=>new Promise((res,rej)=>{const t=db.transaction('img',mode),st=t.objectStore('img');const out=fn(st);t.oncomplete=()=>res(out&&out.result!==undefined?out.result:out);t.onerror=()=>rej(t.error);}));},
 put(k,v){IMG[k]=v;return this.tx('readwrite',s=>s.put(v,k)).catch(()=>{});},
 del(k){delete IMG[k];return this.tx('readwrite',s=>s.delete(k)).catch(()=>{});},
 all(){return this.db().then(db=>new Promise(res=>{const o={};const t=db.transaction('img','readonly');const c=t.objectStore('img').openCursor();c.onsuccess=()=>{const cur=c.result;if(cur){o[cur.key]=cur.value;cur.continue();}else res(o);};c.onerror=()=>res(o);})).catch(()=>({}));}};
function loadImgs(){IDB.all().then(o=>{Object.assign(IMG,o);if(Object.keys(o).length)render();});}
function fileToImg(file,max){return new Promise((res,rej)=>{const u=URL.createObjectURL(file);const im=new Image();im.onload=()=>{URL.revokeObjectURL(u);res(shrink(im,max||1100));};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('img'));};im.src=u;});}
function shrink(src,max,crop){const sw=crop?crop.w:(src.naturalWidth||src.width),sh=crop?crop.h:(src.naturalHeight||src.height),k=Math.min(1,max/Math.max(sw,sh));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(sw*k));c.height=Math.max(1,Math.round(sh*k));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(src,crop?crop.x:0,crop?crop.y:0,sw,sh,0,0,c.width,c.height);return c.toDataURL('image/jpeg',0.82);}
function exImg(e){return e&&e.img&&IMG[e.img]?IMG[e.img]:null;}
function visHTML(e,pre){const im=exImg(e);if(im)return `<img class="dgimg" src="${im}" alt="Immagine dell'esercizio">`;return diagHTML(e,{id:pre+e.id});}
const hasVis=e=>!!(exImg(e)||getDiag(e));
function pickImage(eid){const i=document.createElement('input');i.type='file';i.accept='image/*';i.addEventListener('change',async()=>{const f=i.files&&i.files[0];if(!f)return;
 try{const url=await fileToImg(f,1100);const e=data.exercises.find(x=>x.id===eid);if(!e)return;const k=e.img||('im'+uid());await IDB.put(k,url);e.img=k;save();closeSheet();render();exDetail(eid);toast('Immagine salvata ✅');}catch(err){toast('Immagine non valida');}});i.click();}
/* azioni */
Object.assign(ACT,{
 exCat(el,id,v,pid){S.exCat=v;render();},
 viewEx(el,id,v,pid){exDetail(id,!!el.dataset.keep);},
 newEx(el,id,v,pid){exForm(null);},
 editEx(el,id,v,pid){exForm(data.exercises.find(x=>x.id===id));},
 saveEx(el,id,v,pid){saveEx(id);},
 delEx(el,id,v,pid){{const used=data.trainings.some(t=>t.items.some(i=>i.ex===id));if(confirm(used?'Questo esercizio è usato in alcuni allenamenti. Eliminarlo comunque?':'Eliminare questo esercizio?')){{const ex=data.exercises.find(x=>x.id===id);if(ex&&ex.img)IDB.del(ex.img);}data.exercises=data.exercises.filter(x=>x.id!==id);save();closeSheet();render();toast('Esercizio eliminato');}return;}},
 dupEx(el,id,v,pid){{const e=getEx(id);const n=Object.assign({},e,{id:'m'+uid(),title:e.title+' (mio)',mine:true,diagram:getDiag(e)?JSON.parse(JSON.stringify(getDiag(e))):null});if(e.img&&IMG[e.img]){n.img='im'+uid();IDB.put(n.img,IMG[e.img]);}else delete n.img;data.exercises.unshift(n);save();exForm(n);toast('Copiato nei Miei ⭐');return;}},
 imgPick(el,id,v,pid){pickImage(id);},
 imgDel(el,id,v,pid){{const e=data.exercises.find(x=>x.id===id);if(e&&e.img&&confirm('Rimuovere l\'immagine?')){IDB.del(e.img);delete e.img;save();closeSheet();render();exDetail(id);}return;}},
 dgEdit(el,id,v,pid){dgOpen(id);},
 dgTool(el,id,v,pid){S.dg.tool=v;document.querySelectorAll('#dgT .chip').forEach(b=>b.classList.toggle('on',b.dataset.v===v));$('#dgH').textContent=DHINT[v]||'Tocca il campo per aggiungere l\'elemento.';},
 dgField(el,id,v,pid){dgSnap();S.dg.d.f=v;document.querySelectorAll('#dgF button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));dgRefresh();},
 dgUndo(el,id,v,pid){{const h=S.dg.hist.pop();if(h){S.dg.d=JSON.parse(h);dgRefresh();}else toast('Niente da annullare');return;}},
 dgClear(el,id,v,pid){if(S.dg.d.items.length&&confirm('Cancellare tutto lo schema?')){dgSnap();S.dg.d.items=[];dgRefresh();}},
 dgSave(el,id,v,pid){{const e=data.exercises.find(x=>x.id===S.dg.eid);if(e){e.diagram=S.dg.d.items.length?S.dg.d:null;save();}const id2=S.dg.eid;S.dg=null;closeSheet();render();exDetail(id2);toast('Schema salvato ✅');return;}}
});
