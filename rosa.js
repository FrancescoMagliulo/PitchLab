/* PitchLab – Rosa, scheda giocatore e test */
'use strict';
function pRosa(){const t=data.team,P=data.players,cnt=r=>P.filter(p=>ruolo(p.role).r===r).length;
 let h=`<div class="card hero"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><div class="tname">${esc(t.name)}</div>
<div class="meta"><span class="badge">${esc(t.category)}</span> &nbsp;Stagione ${esc(t.season)}${t.coach?' · Mister '+esc(t.coach):''}</div></div>
<button type="button" class="btn sec sm" data-action="editTeam">✏️ Modifica</button></div>
<div class="stats"><div class="stat"><b>${P.length}</b><small>Giocatori</small></div><div class="stat"><b>${P.filter(p=>p.status==='ok'||!p.status).length}</b><small>Disponibili</small></div><div class="stat"><b>${P.filter(p=>p.status==='inf').length}</b><small>Infortunati</small></div><div class="stat"><b>${P.filter(p=>p.status==='sq').length}</b><small>Squalificati</small></div></div></div>`;
 if(!P.length)return h+`<div class="empty"><div class="big">👥</div><p>Nessun giocatore in rosa.<br>Aggiungi il primo con il pulsante qui sotto.</p></div><button type="button" class="fab" data-action="newPlayer">+ Giocatore</button>`;
 h+=`<div class="row" style="margin-bottom:10px"><input id="cerca" placeholder="🔍 Cerca giocatore…" value="${esc(S.cerca)}"><button type="button" class="btn sec sm nowrap" data-action="teamTest">⏱️ Test squadra</button></div><div class="chips">`+
  [['TUTTI','Tutti ('+P.length+')'],['POR','Portieri ('+cnt('POR')+')'],['DIF','Difensori ('+cnt('DIF')+')'],['CEN','Centrocampisti ('+cnt('CEN')+')'],['ATT','Attaccanti ('+cnt('ATT')+')']]
  .map(([k,l])=>`<button type="button" class="chip ${S.filtro===k?'on':''}" data-action="filtro" data-v="${k}">${l}</button>`).join('')+`</div><div id="lista">${lista()}</div>`;
 return h+`<button type="button" class="fab" data-action="newPlayer">+ Giocatore</button>`;}
function lista(){const q=S.cerca.trim().toLowerCase();let out='';
 ['POR','DIF','CEN','ATT'].forEach(r=>{if(S.filtro!=='TUTTI'&&S.filtro!==r)return;
  const L=data.players.filter(p=>ruolo(p.role).r===r&&(!q||pName(p).toLowerCase().includes(q)||String(p.number)===q)).sort((a,b)=>(Number(a.number)||999)-(Number(b.number)||999));
  if(!L.length)return;
  out+=`<h2>${REPARTI[r]}</h2>`+L.map(p=>{const rr=ruolo(p.role),alt=(p.alt||[]).join(', '),a=attStats(p.id);
   return `<div class="player" data-action="openPlayer" data-id="${p.id}" role="button" tabindex="0"><div class="num ${rr.r}">${esc(p.number||'–')}</div>
<div class="pinfo"><div class="pname">${esc(pName(p))}</div><div class="prole">${esc(rr.n)}${alt?' · prova: '+esc(alt):''}${a.pct!=null?' · presenze '+a.pct+'%':''}${backTxt(p)}</div></div>
<span class="st ${p.status||'ok'}">${STATI[p.status||'ok']}</span></div>`;}).join('');});
 return out||`<div class="empty"><p>Nessun giocatore trovato.</p></div>`;}
function playerForm(p){const isNew=!p;p=p||{status:'ok',role:'',alt:[],foot:'Destro'};
 openSheet(head(isNew?'Nuovo giocatore':'Modifica dati giocatore')+`
<div class="grid2"><div><label for="pName">Nome *</label><input id="pName" maxlength="30" value="${esc(p.name)}"></div><div><label for="pSur">Cognome *</label><input id="pSur" maxlength="30" value="${esc(p.surname)}"></div></div>
<div class="grid2"><div><label for="pNum">Numero maglia</label><input id="pNum" type="number" inputmode="numeric" min="1" max="99" value="${esc(p.number)}"></div><div><label for="pBirth">Data di nascita</label><input id="pBirth" type="date" value="${esc(p.birth)}"></div></div>
<label for="pRole">Ruolo principale *</label><select id="pRole"><option value="">— Scegli il ruolo —</option>${RUOLI.map(r=>`<option value="${r.c}" ${p.role===r.c?'selected':''}>${r.c} – ${esc(r.n)}</option>`).join('')}</select>
<label>Ruoli alternativi / da provare</label><div class="multi" id="pAlt">${RUOLI.map(r=>`<button type="button" class="chip ${(p.alt||[]).includes(r.c)?'on':''}" data-action="toggle" data-v="${r.c}" title="${esc(r.n)}">${r.c}</button>`).join('')}</div>
<div class="grid2"><div><label for="pFoot">Piede</label><select id="pFoot">${PIEDI.map(f=>`<option ${p.foot===f?'selected':''}>${f}</option>`).join('')}</select></div>
<div><label for="pStatus">Stato</label><select id="pStatus">${Object.entries(STATI).map(([k,v])=>`<option value="${k}" ${p.status===k?'selected':''}>${v}</option>`).join('')}</select></div></div>
<div class="grid2"><div><label for="pBack">Rientro previsto</label><input id="pBack" type="date" value="${esc(p.back)}"></div><div><label for="pReason">Motivo</label><input id="pReason" maxlength="60" placeholder="Es. distorsione, 2 giornate" value="${esc(p.reason)}"></div></div>
<p class="mut small" style="margin:6px 0 0">Rientro e motivo servono solo se il giocatore non è disponibile.</p>
<label for="pNotes">Note</label><textarea id="pNotes" rows="3" maxlength="500" placeholder="Es. carattere, recupero infortunio, osservazioni…">${esc(p.notes)}</textarea>
<div class="err" id="err"></div><button type="button" class="btn full" data-action="savePlayer" data-id="${isNew?'':p.id}" style="margin-top:10px">💾 Salva</button>
${isNew?'':`<button type="button" class="btn danger full" data-action="delPlayer" data-id="${p.id}" style="margin-top:10px">🗑️ Elimina giocatore</button>`}`);}
function savePlayer(id){const v=s=>($(s)?$(s).value:'').trim();const name=v('#pName'),surname=v('#pSur'),role=v('#pRole');let num=v('#pNum');const err=$('#err');
 if(!name||!surname){err.textContent='Inserisci nome e cognome.';return;}
 if(!role){err.textContent='Scegli il ruolo principale.';return;}
 if(num!==''){const n=parseInt(num,10);if(isNaN(n)||n<1||n>99){err.textContent='Il numero di maglia deve essere tra 1 e 99.';return;}num=String(n);
  const dup=data.players.find(p=>p.number===num&&p.id!==id);if(dup){err.textContent='Il numero '+num+' è già di '+pName(dup)+'.';return;}}
 const alt=[...document.querySelectorAll('#pAlt .chip.on')].map(b=>b.dataset.v).filter(c=>c!==role);
 const obj={name,surname,number:num,role,alt,birth:v('#pBirth'),foot:v('#pFoot'),status:v('#pStatus')||'ok',notes:v('#pNotes'),back:v('#pBack'),reason:v('#pReason')};if(obj.status==='ok'){obj.back='';obj.reason='';}
 if(id){const p=getP(id);if(p)Object.assign(p,obj);toast('Giocatore aggiornato');}
 else{data.players.push(Object.assign({id:uid(),created:new Date().toISOString(),attrs:{},tests:[]},obj));toast('Giocatore aggiunto ✅');}
 save();closeSheet();render();}
function radar(a){const n=ATTRS.length,c=150,R=110;const pt=(i,v)=>{const an=-Math.PI/2+i*2*Math.PI/n;return [c+Math.cos(an)*R*v/10,c+Math.sin(an)*R*v/10];};
 let g='';[2,4,6,8,10].forEach(l=>{g+=`<polygon points="${ATTRS.map((_,i)=>pt(i,l).join(',')).join(' ')}" class="rg"/>`;});
 ATTRS.forEach((x,i)=>{const [X,Y]=pt(i,10),[lx,ly]=pt(i,12.4);g+=`<line x1="${c}" y1="${c}" x2="${X}" y2="${Y}" class="rg"/><text x="${lx}" y="${ly}" class="rl" text-anchor="middle" dominant-baseline="middle">${esc(x[1].split(' ')[0])}</text>`;});
 const vals=ATTRS.map((x,i)=>pt(i,Number(a[x[0]])||0).join(',')).join(' ');
 return `<svg viewBox="-20 0 340 300" class="radar" role="img" aria-label="Grafico caratteristiche">${g}<polygon points="${vals}" class="rv"/></svg>`;}
function spark(vals){if(vals.length<2)return '';const w=240,h=50,mn=Math.min(...vals),mx=Math.max(...vals),r=mx-mn||1;
 const pts=vals.map((v,i)=>[(i*(w-10)/(vals.length-1))+5,h-5-(v-mn)*(h-10)/r]);
 return `<svg viewBox="0 0 ${w} ${h}" class="spark"><polyline points="${pts.map(p=>p.join(',')).join(' ')}"/>${pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3"/>`).join('')}</svg>`;}
function pgPlayer(){const p=getP(S.page.id);if(!p)return '';if(!S.sub)S.sub='prof';const rr=ruolo(p.role),a=attStats(p.id);
 let h=backBar('Scheda giocatore')+`<div class="card hero"><div class="row"><div class="num big ${rr.r}">${esc(p.number||'–')}</div><div style="flex:1;min-width:0"><div class="tname">${esc(pName(p))}</div>
<div class="meta">${esc(rr.n)}${p.foot?' · '+esc(p.foot):''}${age(p.birth)?' · '+age(p.birth):''}</div><div style="margin-top:6px"><span class="st ${p.status||'ok'}">${STATI[p.status||'ok']}</span><span class="small mut">${backTxt(p)}</span></div></div>
<button type="button" class="btn sec sm" data-action="editPlayer" data-id="${p.id}">✏️</button></div>
<div class="stats"><div class="stat"><b>${a.pct==null?'–':a.pct+'%'}</b><small>Presenze</small></div><div class="stat"><b>${a.p}/${a.n}</b><small>Allenamenti</small></div><div class="stat"><b>${avgVoto(p.id)}</b><small>Voto medio</small></div><div class="stat"><b>${p.tests.length}</b><small>Test</small></div></div></div>`;
 h+=subtabs([['prof','Profilo'],['test','Test'],['all','Allenam.'],['par','Partite']]);
 if(S.sub==='prof'){h+=`<div class="card">${radar(p.attrs)}</div><div class="card">${ATTRS.map(([k,l])=>{const v=Number(p.attrs[k])||0;return `<div class="slider"><div class="row" style="justify-content:space-between"><span>${l}</span><b id="v_${k}">${v||'–'}</b></div><input type="range" min="0" max="10" step="1" value="${v}" data-change="attr" data-k="${k}" aria-label="${l}"></div>`;}).join('')}<p class="mut small">Valori da 1 a 10. Lascia a 0 se non ancora valutato.</p></div>
${(p.alt||[]).length?`<div class="card"><div class="kicker">Ruoli da provare</div>${p.alt.map(c=>`<span class="badge g" style="margin:4px 4px 0 0">${c} · ${esc(ruolo(c).n)}</span>`).join('')}</div>`:''}
${p.notes?`<div class="card"><div class="kicker">Note</div><div style="white-space:pre-wrap">${esc(p.notes)}</div></div>`:''}`;}
 else if(S.sub==='test'){h+=`<button type="button" class="btn full" data-action="addTest" data-id="${p.id}" style="margin-bottom:12px">+ Registra test</button>`;
  const done=TESTS.filter(t=>p.tests.some(x=>x.type===t.k));
  if(!done.length)h+=`<div class="empty"><div class="big">⏱️</div><p>Nessun test registrato.</p></div>`;
  done.forEach(t=>{const L=p.tests.filter(x=>x.type===t.k).sort((a,b)=>a.date.localeCompare(b.date));const vals=L.map(x=>Number(x.value));
   const best=t.neu?null:(t.low?Math.min(...vals):Math.max(...vals));const last=L[L.length-1];let trend='';
   if(L.length>1&&!t.neu){const d=vals[vals.length-1]-vals[vals.length-2];const good=t.low?d<0:d>0;trend=d===0?'<span class="mut">=</span>':`<span class="${good?'up':'down'}">${good?'▲':'▼'} ${Math.abs(Math.round(d*100)/100)} ${t.u}</span>`;}
   h+=`<div class="card"><div class="row" style="justify-content:space-between"><div><div class="ctitle">${t.n}</div><div class="mut small">Ultimo: <b class="w">${last.value} ${t.u}</b> (${esc(fmtD(last.date))}) ${trend}${best!=null?' · Record: <b class="w">'+best+' '+t.u+'</b>':''}</div></div></div>${spark(vals)}
<details><summary>Storico (${L.length})</summary>${L.slice().reverse().map(x=>`<div class="row hist"><span>${esc(fmtD(x.date))}</span><b>${x.value} ${t.u}</b><button type="button" class="x sm" data-action="delTest" data-id="${x.id}" data-pid="${p.id}" aria-label="Elimina">✕</button></div>`).join('')}</details></div>`;});}
 else if(S.sub==='par'){h+=playerMatches(p);}
 else{const L=data.trainings.filter(t=>t.att[p.id]||t.fb[p.id]).sort((a,b)=>b.date.localeCompare(a.date));
  if(!L.length)h+=`<div class="empty"><div class="big">📋</div><p>Nessuna presenza o valutazione registrata.</p></div>`;
  h+=L.map(t=>{const f=t.fb[p.id]||{},s=t.att[p.id];return `<div class="card click" data-action="openTraining" data-id="${t.id}"><div class="row" style="justify-content:space-between"><div class="kicker">${esc(fmtD(t.date))}</div>${s?`<span class="pres ${s}">${PRES[s]}</span>`:''}</div><div class="ctitle">${esc(t.title||'Allenamento')}</div>
${f.voto?`<div>Voto: <b class="lime">${f.voto}</b></div>`:''}${f.role?`<div class="small">Provato come <b>${esc(ruolo(f.role).n)}</b>${f.esito?' → <span class="es '+esc(f.esito).replace(/ /g,'')+'">'+esc(f.esito)+'</span>':''}</div>`:''}${f.note?`<div class="mut small" style="margin-top:4px">${esc(f.note)}</div>`:''}</div>`;}).join('');}
 return h;}
function avgVoto(pid){const v=data.trainings.map(t=>t.fb[pid]&&Number(t.fb[pid].voto)).filter(x=>x>0);return v.length?(Math.round(v.reduce((a,b)=>a+b,0)/v.length*10)/10):'–';}
function testForm(pid){openSheet(head('Registra test')+`<label for="xType">Test</label><select id="xType">${TESTS.map(t=>`<option value="${t.k}">${t.n} (${t.u})</option>`).join('')}</select>
<div class="grid2"><div><label for="xDate">Data</label><input id="xDate" type="date" value="${today()}"></div><div><label for="xVal">Risultato</label><input id="xVal" type="text" inputmode="decimal" placeholder="Es. 1,85"></div></div>
<div class="err" id="err"></div><button type="button" class="btn full" data-action="saveTest" data-id="${pid}" style="margin-top:12px">💾 Salva test</button>`);}
function parseVal(s){const n=parseFloat(String(s).replace(',','.'));return isNaN(n)||n<0||n>100000?null:Math.round(n*100)/100;}
function teamTestForm(){const P=data.players.slice().sort((a,b)=>(Number(a.number)||999)-(Number(b.number)||999));
 if(!P.length){toast('Prima aggiungi i giocatori');return;}
 openSheet(head('Test di squadra')+`<p class="mut small" style="margin-top:0">Inserisci il risultato di ogni giocatore. Lascia vuoto chi non ha fatto il test.</p>
<div class="grid2"><div><label for="ttType">Test</label><select id="ttType">${TESTS.map(t=>`<option value="${t.k}" ${S.teamTest===t.k?'selected':''}>${t.n} (${t.u})</option>`).join('')}</select></div><div><label for="ttDate">Data</label><input id="ttDate" type="date" value="${today()}"></div></div>
<div style="margin-top:12px">${P.map(p=>`<div class="row ttrow"><span class="num sm ${ruolo(p.role).r}">${esc(p.number||'–')}</span><span class="grow">${esc(pName(p))}</span><input type="text" inputmode="decimal" class="ttv" data-pid="${p.id}" aria-label="Risultato ${esc(pName(p))}"></div>`).join('')}</div>
<div class="err" id="err"></div><button type="button" class="btn full" data-action="saveTeamTest" style="margin-top:12px">💾 Salva risultati</button>`);}
/* azioni */
Object.assign(ACT,{
 filtro(el,id,v,pid){S.filtro=v;render();},
 newPlayer(el,id,v,pid){playerForm(null);},
 openPlayer(el,id,v,pid){closeSheet();openPage('player',id,'prof');},
 editPlayer(el,id,v,pid){playerForm(getP(id));},
 savePlayer(el,id,v,pid){savePlayer(id);},
 delPlayer(el,id,v,pid){{const p=getP(id);if(p&&confirm('Eliminare '+pName(p)+' dalla rosa?')){data.players=data.players.filter(x=>x.id!==id);data.matches.forEach(m=>{Object.keys(m.lineup).forEach(k=>{if(m.lineup[k]===id)delete m.lineup[k];});m.bench=m.bench.filter(b=>b!==id);});save();closeSheet();S.page=null;render();toast('Giocatore eliminato');}return;}},
 addTest(el,id,v,pid){testForm(id);},
 saveTest(el,id,v,pid){{const p=getP(id),val=parseVal($('#xVal').value),d=$('#xDate').value;if(val==null||!d){$('#err').textContent='Inserisci data e risultato validi.';return;}p.tests.push({id:uid(),type:$('#xType').value,date:d,value:val});save();closeSheet();render();toast('Test registrato ✅');return;}},
 delTest(el,id,v,pid){{const p=getP(pid);if(p&&confirm('Eliminare questo risultato?')){p.tests=p.tests.filter(x=>x.id!==id);save();render();}return;}},
 teamTest(el,id,v,pid){teamTestForm();},
 saveTeamTest(el,id,v,pid){{const type=$('#ttType').value,d=$('#ttDate').value;if(!d){$('#err').textContent='Scegli la data.';return;}let n=0,bad=0;
  document.querySelectorAll('.ttv').forEach(i=>{if(i.value.trim()==='')return;const val=parseVal(i.value);if(val==null){bad++;return;}const p=getP(i.dataset.pid);if(p){p.tests.push({id:uid(),type,date:d,value:val});n++;}});
  if(bad){$('#err').textContent=bad+' valori non validi: correggili.';return;}if(!n){$('#err').textContent='Inserisci almeno un risultato.';return;}S.teamTest=type;save();closeSheet();render();toast(n+' risultati salvati ✅');return;}}
});
