/* PitchLab – Allenamenti, presenze, valutazioni e scelta esercizi */
'use strict';
function pAllen(){const td=today(),next=S.trWhen==='next';
 const L=data.trainings.filter(t=>next?t.date>=td:t.date<td).sort((a,b)=>next?(a.date+a.time).localeCompare(b.date+b.time):(b.date+b.time).localeCompare(a.date+a.time));
 let h=`<h1>Allenamenti</h1><div class="seg"><button type="button" class="${next?'on':''}" data-action="trWhen" data-v="next">In programma</button><button type="button" class="${!next?'on':''}" data-action="trWhen" data-v="past">Svolti</button></div>`;
 if(!L.length)h+=`<div class="empty"><div class="big">📋</div><p>${next?'Nessun allenamento in programma.':'Nessun allenamento svolto.'}</p></div>`;
 h+=L.map(t=>{const c=trAttCount(t);return `<div class="card click" data-action="openTraining" data-id="${t.id}"><div class="kicker">${esc(fmtD(t.date))}${t.time?' · ore '+esc(t.time):''}${t.date===td?' · <span class="lime">OGGI</span>':''}</div><div class="ctitle">${esc(t.title||'Allenamento')}</div>
<div class="mut small">${t.items.length} esercizi · ${trDur(t)} min${t.phase?' · '+esc(t.phase):''}${c.n?' · presenti '+c.p+'/'+c.n:''}</div></div>`;}).join('');
 return h+`<button type="button" class="fab" data-action="newTraining">+ Allenamento</button>`;}
function newTrainingSheet(){openSheet(head('Nuovo allenamento')+`<div class="choice" data-action="tplList"><div class="ci">📦</div><div><b>Allenamento pronto</b><div class="mut small">Scegli tra ${TPL.length} sedute già fatte in base alla fase e all'obiettivo. Poi puoi modificarla come vuoi (ibrido).</div></div></div>
<div class="choice" data-action="blankTraining"><div class="ci">✏️</div><div><b>Crea il tuo allenamento</b><div class="mut small">Parti da zero e scegli gli esercizi dalla libreria (${LIB.length}) e dai tuoi esercizi “Miei”, oppure creane di nuovi.</div></div></div>
<div class="choice" data-action="importPdf"><div class="ci">📄</div><div><b>Importa da PDF</b><div class="mut small">Carica un allenamento in PDF: PitchLab riconosce gli esercizi, li salva nei tuoi “Miei” con le immagini e crea la seduta.</div></div></div>`);}
function tplListSheet(){openSheet(head('Allenamenti pronti')+`<div class="grid2"><div><label for="tplPhase">Fase</label><select id="tplPhase" data-change="tplF"><option value="">Tutte</option>${FASI.map(f=>`<option ${S.tplPhase===f?'selected':''}>${f}</option>`).join('')}</select></div>
<div><label for="tplGoal">Obiettivo</label><select id="tplGoal" data-change="tplF"><option value="">Tutti</option>${OBIETTIVI.map(f=>`<option ${S.tplGoal===f?'selected':''}>${f}</option>`).join('')}</select></div></div><div id="tplList" style="margin-top:12px">${tplItems()}</div>`);}
function tplItems(){const L=TPL.filter(t=>(!S.tplPhase||t.phase===S.tplPhase)&&(!S.tplGoal||t.goal===S.tplGoal));
 if(!L.length)return `<div class="empty"><p>Nessun allenamento pronto con questi filtri.</p></div>`;
 return L.map(t=>{const d=t.items.reduce((s,i)=>s+i[2],0);return `<div class="card inner"><div class="ctitle">${esc(t.title)}</div><div class="mut small">${esc(t.phase)} · ${esc(t.goal)} · ${d} min</div>
<details><summary>Vedi esercizi (${t.items.length})</summary>${t.items.map(i=>{const e=getEx(i[1]);return `<div class="small hist">${SECS.find(s=>s[0]===i[0])[1]} · ${esc(e?e.title:'')} · ${i[2]}'</div>`;}).join('')}</details>
<button type="button" class="btn sm" data-action="useTpl" data-id="${t.id}" style="margin-top:8px">Usa questo</button></div>`;}).join('');}
function dateSheet(tplId){const t=TPL.find(x=>x.id===tplId);openSheet(head(t?'Quando?':'Nuovo allenamento')+`
<label for="nTitle">Titolo</label><input id="nTitle" maxlength="70" value="${esc(t?t.title:'')}" placeholder="Es. Possesso e pressing">
<div class="grid2"><div><label for="nDate">Data *</label><input id="nDate" type="date" value="${today()}"></div><div><label for="nTime">Ora</label><input id="nTime" type="time" value="18:00"></div></div>
<div class="err" id="err"></div><button type="button" class="btn full" data-action="createTraining" data-id="${t?t.id:''}" style="margin-top:12px">Crea allenamento →</button>`);}
function createTraining(tplId){const date=$('#nDate').value;if(!date){$('#err').textContent='Scegli la data.';return;}
 const t=TPL.find(x=>x.id===tplId);
 const tr={id:uid(),date,time:$('#nTime').value,title:$('#nTitle').value.trim()||(t?t.title:'Allenamento'),phase:t?t.phase:'',goal:t?t.goal:'',notes:'',items:t?t.items.filter(i=>getEx(i[1])).map(i=>({uid:uid(),sec:i[0],ex:i[1],dur:i[2]})):[],att:{},fb:{}};
 data.trainings.push(tr);save();closeSheet();S.tab='allenamenti';openPage('training',tr.id,'prog');toast('Allenamento creato ✅');}
function pgTraining(){const t=data.trainings.find(x=>x.id===S.page.id);if(!t)return '';if(!S.sub)S.sub='prog';const c=trAttCount(t);
 let h=backBar('Allenamento')+`<div class="card hero"><div class="row" style="justify-content:space-between;align-items:flex-start"><div style="min-width:0"><div class="kicker">${esc(fmtD(t.date,true))}${t.time?' · ore '+esc(t.time):''}</div><div class="tname">${esc(t.title)}</div>
<div class="meta">${t.phase?esc(t.phase):''}${t.goal?' · '+esc(t.goal):''}</div></div><button type="button" class="btn sec sm" data-action="editTraining" data-id="${t.id}">✏️</button></div>
<div class="stats three"><div class="stat"><b>${trDur(t)}'</b><small>Durata</small></div><div class="stat"><b>${t.items.length}</b><small>Esercizi</small></div><div class="stat"><b>${c.n?c.p+'/'+c.n:'–'}</b><small>Presenti</small></div></div></div>`;
 h+=subtabs([['prog','Programma'],['pres','Presenze'],['val','Valutazioni']]);
 if(S.sub==='prog'){SECS.forEach(([k,l])=>{const I=t.items.filter(i=>i.sec===k);const d=I.reduce((s,i)=>s+(Number(i.dur)||0),0);
   h+=`<div class="sec"><div class="sech"><span>${l}</span><span class="mut">${d} min</span></div>`+I.map((i,idx)=>{const e=getEx(i.ex);return `<div class="item"><div class="grow click" data-action="viewEx" data-id="${esc(i.ex)}"><div class="iname">${e?esc(e.title):'<i>Esercizio eliminato</i>'}${e&&e.mine?' <span class="mine">Miei</span>':''}</div><div class="mut small">${e?esc(CATS[e.cat]||''):''}</div></div>
<input type="number" class="dur" min="0" max="240" value="${esc(i.dur)}" data-change="itemDur" data-uid="${i.uid}" aria-label="Minuti"><span class="mut small">min</span>
<div class="ibtn"><button type="button" data-action="itemMove" data-uid="${i.uid}" data-v="-1" ${idx===0?'disabled':''} aria-label="Su">▲</button><button type="button" data-action="itemMove" data-uid="${i.uid}" data-v="1" ${idx===I.length-1?'disabled':''} aria-label="Giù">▼</button><button type="button" data-action="itemDel" data-uid="${i.uid}" aria-label="Rimuovi">✕</button></div></div>`;}).join('')+
   `<button type="button" class="addbtn" data-action="addEx" data-v="${k}">+ Aggiungi esercizio</button></div>`;});
  h+=`<label for="trNotes">Note dell'allenamento</label><textarea id="trNotes" rows="3" data-change="trNotes" placeholder="Obiettivi, osservazioni, materiale da preparare…">${esc(t.notes)}</textarea>
<div class="row wrap" style="margin-top:14px"><button type="button" class="btn" data-action="printTraining">📄 Crea PDF</button><button type="button" class="btn sec" data-action="dupTraining" data-id="${t.id}">📄 Duplica</button><button type="button" class="btn danger" data-action="delTraining" data-id="${t.id}">🗑️ Elimina</button></div>`;}
 else if(S.sub==='pres'){const P=sortedPlayers();if(!P.length)return h+`<div class="empty"><p>Aggiungi prima i giocatori nella Rosa.</p></div>`;
  h+=`<div class="row wrap" style="margin-bottom:12px"><button type="button" class="btn sm" data-action="allPresent">✅ Tutti presenti</button><span class="mut small">P = presente · A = assente · G = giustificato · I = infortunato</span></div>`+
  P.map(p=>{const v=t.att[p.id]||'';return `<div class="prow"><span class="num sm ${ruolo(p.role).r}">${esc(p.number||'–')}</span><span class="grow pn">${esc(pName(p))}</span><div class="pbtns">${Object.keys(PRES).map(k=>`<button type="button" class="pb ${k} ${v===k?'on':''}" data-action="att" data-pid="${p.id}" data-v="${k}" title="${PRES[k]}">${k}</button>`).join('')}</div></div>`;}).join('');}
 else{const any=Object.keys(t.att).length;const P=sortedPlayers().filter(p=>!any||t.att[p.id]==='P');
  if(!P.length)return h+`<div class="empty"><p>${any?'Nessun giocatore presente.':'Aggiungi prima i giocatori nella Rosa.'}</p></div>`;
  h+=`<p class="mut small">${any?'Sono mostrati solo i giocatori presenti.':'Segna le presenze per vedere solo i presenti.'} I dati si salvano da soli.</p>`+
  P.map(p=>{const f=t.fb[p.id]||{};return `<div class="card fb"><div class="row"><span class="num sm ${ruolo(p.role).r}">${esc(p.number||'–')}</span><b class="grow">${esc(pName(p))}</b>
<select class="voto" data-change="fb" data-f="voto" data-pid="${p.id}" aria-label="Voto"><option value="">Voto</option>${[4,4.5,5,5.5,6,6.5,7,7.5,8,8.5,9,9.5,10].map(n=>`<option ${String(f.voto)===String(n)?'selected':''}>${n}</option>`).join('')}</select></div>
<div class="grid2" style="margin-top:8px"><select data-change="fb" data-f="role" data-pid="${p.id}" aria-label="Ruolo provato"><option value="">Ruolo provato: abituale</option>${RUOLI.map(r=>`<option value="${r.c}" ${f.role===r.c?'selected':''}>Provato: ${r.c} – ${esc(r.n)}</option>`).join('')}</select>
<select data-change="fb" data-f="esito" data-pid="${p.id}" aria-label="Esito"><option value="">Esito nuovo ruolo</option>${ESITI.map(e=>`<option ${f.esito===e?'selected':''}>${e}</option>`).join('')}</select></div>
<input style="margin-top:8px" data-change="fb" data-f="note" data-pid="${p.id}" maxlength="200" placeholder="Nota (impegno, atteggiamento, aspetti da migliorare…)" value="${esc(f.note)}"></div>`;}).join('');}
 return h;}
function sortedPlayers(){const o={POR:0,DIF:1,CEN:2,ATT:3};return data.players.slice().sort((a,b)=>(o[ruolo(a.role).r]-o[ruolo(b.role).r])||((Number(a.number)||999)-(Number(b.number)||999)));}
function editTrainingSheet(t){openSheet(head('Modifica allenamento')+`<label for="eTitle">Titolo</label><input id="eTitle" maxlength="70" value="${esc(t.title)}">
<div class="grid2"><div><label for="eDate">Data *</label><input id="eDate" type="date" value="${esc(t.date)}"></div><div><label for="eTime">Ora</label><input id="eTime" type="time" value="${esc(t.time)}"></div></div>
<div class="grid2"><div><label for="ePhase">Fase</label><select id="ePhase"><option value="">—</option>${FASI.map(f=>`<option ${t.phase===f?'selected':''}>${f}</option>`).join('')}</select></div><div><label for="eGoal">Obiettivo</label><select id="eGoal"><option value="">—</option>${OBIETTIVI.map(f=>`<option ${t.goal===f?'selected':''}>${f}</option>`).join('')}</select></div></div>
<div class="err" id="err"></div><button type="button" class="btn full" data-action="saveTrainingInfo" data-id="${t.id}" style="margin-top:12px">💾 Salva</button>`);}
function pickerSheet(){openSheet(head('Aggiungi a: '+SECS.find(s=>s[0]===S.picker.sec)[1])+`<div class="row"><input id="pkQ" placeholder="🔍 Cerca esercizio…" data-change="pk"><select id="pkCat" data-change="pk" style="max-width:45%"><option value="ALL">Tutte le categorie</option><option value="MINE">⭐ Miei</option>${Object.entries(CATS).map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('')}</select></div>
<button type="button" class="addbtn" data-action="newEx" style="margin-top:10px">⭐ Crea un nuovo esercizio “Mio”</button><div id="pkList" style="margin-top:8px">${pkItems()}</div>
<button type="button" class="btn full" data-action="closeRender" style="margin-top:12px">Fatto</button>`);}
function pkItems(){const q=($('#pkQ')?$('#pkQ').value:'').trim().toLowerCase(),c=$('#pkCat')?$('#pkCat').value:'ALL';
 const L=allEx().filter(e=>(c==='ALL'||(c==='MINE'?e.mine:e.cat===c))&&(!q||e.title.toLowerCase().includes(q)||(CATS[e.cat]||'').toLowerCase().includes(q)));
 if(!L.length)return `<div class="empty"><p>Nessun esercizio trovato.</p></div>`;
 return L.slice(0,200).map(e=>`<div class="item"><div class="grow click" data-action="viewEx" data-id="${esc(e.id)}" data-keep="1"><div class="iname">${esc(e.title)}${e.mine?' <span class="mine">Miei</span>':''}</div><div class="mut small">${esc(CATS[e.cat]||'')} · ${e.dur}' · ${esc(e.players)} gioc. ${intDots(e.int)}</div></div><button type="button" class="btn sm" data-action="pickEx" data-id="${esc(e.id)}">+</button></div>`).join('');}
/* azioni */
Object.assign(ACT,{
 trWhen(el,id,v,pid){S.trWhen=v;render();},
 newTraining(el,id,v,pid){newTrainingSheet();},
 tplList(el,id,v,pid){tplListSheet();},
 blankTraining(el,id,v,pid){dateSheet('');},
 useTpl(el,id,v,pid){dateSheet(id);},
 createTraining(el,id,v,pid){createTraining(id);},
 openTraining(el,id,v,pid){closeSheet();S.tab='allenamenti';openPage('training',id,'prog');},
 editTraining(el,id,v,pid){{const t=curTraining();if(t)editTrainingSheet(t);return;}},
 saveTrainingInfo(el,id,v,pid){{const t=curTraining();const d=$('#eDate').value;if(!d){$('#err').textContent='Scegli la data.';return;}Object.assign(t,{title:$('#eTitle').value.trim()||'Allenamento',date:d,time:$('#eTime').value,phase:$('#ePhase').value,goal:$('#eGoal').value});save();closeSheet();render();toast('Salvato');return;}},
 delTraining(el,id,v,pid){if(confirm('Eliminare questo allenamento con presenze e valutazioni?')){data.trainings=data.trainings.filter(x=>x.id!==id);save();back();toast('Allenamento eliminato');}},
 dupTraining(el,id,v,pid){{const t=curTraining();const n={id:uid(),date:today(),time:t.time,title:t.title+' (copia)',phase:t.phase,goal:t.goal,notes:t.notes,items:t.items.map(i=>Object.assign({},i,{uid:uid()})),att:{},fb:{}};data.trainings.push(n);save();S.page={k:'training',id:n.id};S.sub='prog';render();window.scrollTo(0,0);toast('Copia creata con data di oggi: modificala con ✏️');return;}},
 addEx(el,id,v,pid){S.picker={tid:S.page.id,sec:v};pickerSheet();},
 pickEx(el,id,v,pid){{const t=data.trainings.find(x=>x.id===(S.picker&&S.picker.tid));const ex=getEx(id);if(t&&ex){t.items.push({uid:uid(),sec:S.picker.sec,ex:id,dur:ex.dur});save();toast('Aggiunto: '+ex.title);el.textContent='✓';}return;}},
 pickerBack(el,id,v,pid){pickerSheet();},
 itemMove(el,id,v,pid){{const t=curTraining();const i=t.items.findIndex(x=>x.uid===el.dataset.uid);if(i<0)return;const sec=t.items[i].sec;const d=Number(v);let j=i+d;while(j>=0&&j<t.items.length&&t.items[j].sec!==sec)j+=d;if(j<0||j>=t.items.length)return;const tmp=t.items[i];t.items[i]=t.items[j];t.items[j]=tmp;save();render();return;}},
 itemDel(el,id,v,pid){{const t=curTraining();t.items=t.items.filter(x=>x.uid!==el.dataset.uid);save();render();return;}},
 att(el,id,v,pid){{const t=curTraining();t.att[pid]=t.att[pid]===v?undefined:v;if(!t.att[pid])delete t.att[pid];save();render();return;}},
 allPresent(el,id,v,pid){{const t=curTraining();data.players.forEach(p=>{t.att[p.id]=(p.status==='inf')?'I':'P';});save();render();toast('Presenze segnate');return;}}
});
