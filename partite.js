/* PitchLab – Partite, formazione, avversari, tattica, gara e campionato */
'use strict';
function defaultDur(){const c=(data.team&&data.team.category)||'';if(/Under 17|Under 16|Allievi/.test(c))return 80;if(/Under 15|Under 14|Giovanissimi/.test(c))return 70;if(/Esordienti|Pulcini|Calcio a 5/.test(c))return 60;if(/Primi Calci|Piccoli/.test(c))return 40;return 90;}
function durOf(m){return Number(m.dur)||defaultDur();}
const rnd=m=>m.round?esc(m.round)+'ª giornata':'';
function shirt(m,p){if(!p)return '';const v=m.nums&&m.nums[p.id];return (v!=null&&v!=='')?v:(p.number||'');}
function basePos(mod,i){const s=(MODS[mod]||[])[i];return s?[s[1],s[2]]:[50,50];}
function posOf(m,ph,side,i){const v=(m.lay[ph]&&m.lay[ph][side][i])||m.lay.base[side][i];return v||basePos(side==='us'?m.module:m.oppModule,i);}
function matchTitle(m){const us=esc(data.team.name),op=esc(m.opp||'Avversario');return m.home?`${us} <span class="mut">vs</span> ${op}`:`${op} <span class="mut">vs</span> ${us}`;}
function result(m){if(m.gf===''||m.ga===''||m.gf==null||m.ga==null)return '';const a=Number(m.gf),b=Number(m.ga);const r=a>b?'V':a<b?'S':'N';return `<span class="res ${r}">${m.home?a+'-'+b:b+'-'+a} ${r}</span>`;}
function pPartite(){if(S.mWhen==='camp')return pCamp();const td=today(),next=S.mWhen!=='done';
 const L=data.matches.filter(m=>next?!m.done:m.done).sort((a,b)=>next?(a.date+a.time).localeCompare(b.date+b.time):(b.date+b.time).localeCompare(a.date+a.time));
 let h=`<h1>Partite</h1>${mSeg()}`;
 if(!L.length)h+=`<div class="empty"><div class="big">🏟️</div><p>${next?'Nessuna partita in programma.':'Nessuna partita archiviata.<br>Conclusa una partita, la trovi qui.'}</p></div>`;
 h+=L.map(m=>`<div class="card click" data-action="openMatch" data-id="${m.id}"><div class="row" style="justify-content:space-between"><div class="kicker">${esc(fmtD(m.date))}${m.time?' · ore '+esc(m.time):''}${m.round?' · '+rnd(m):''}</div>${result(m)}</div><div class="ctitle">${matchTitle(m)}</div><div class="mut small">${m.home?'🏠 Casa':'✈️ Trasferta'}${m.comp?' · '+esc(m.comp):''} · ${esc(m.module)} · ${Object.keys(m.lineup).length} titolari${next&&m.date<td?' · <span class="warn">Da concludere</span>':''}</div></div>`).join('');
 return h+`<button type="button" class="fab" data-action="newMatch">+ Partita</button>`;}
function matchForm(m){const isNew=!m;m=m||{date:today(),time:'15:00',home:true,opp:'',comp:'Campionato',round:'',dur:''};
 openSheet(head(isNew?'Nuova partita':'Modifica partita')+`<label for="mOpp">Avversario *</label><input id="mOpp" maxlength="40" value="${esc(m.opp)}">
<div class="grid2"><div><label for="mDate">Data *</label><input id="mDate" type="date" value="${esc(m.date)}"></div><div><label for="mTime">Ora</label><input id="mTime" type="time" value="${esc(m.time)}"></div></div>
<div class="grid2"><div><label for="mHome">Campo</label><select id="mHome"><option value="1" ${m.home?'selected':''}>🏠 Casa</option><option value="0" ${!m.home?'selected':''}>✈️ Trasferta</option></select></div><div><label for="mComp">Competizione</label><input id="mComp" maxlength="30" value="${esc(m.comp)}"></div></div>
<div class="grid2"><div><label for="mRound">Giornata</label><input id="mRound" type="number" inputmode="numeric" min="1" max="60" placeholder="Es. 5" value="${esc(m.round)}"></div><div><label for="mDur">Durata (min)</label><input id="mDur" type="number" inputmode="numeric" min="10" max="130" value="${esc(m.dur||defaultDur())}"></div></div>
<div class="err" id="err"></div><button type="button" class="btn full" data-action="saveMatch" data-id="${isNew?'':m.id}" style="margin-top:12px">💾 Salva</button>
${isNew?'':`<button type="button" class="btn danger full" data-action="delMatch" data-id="${m.id}" style="margin-top:10px">🗑️ Elimina partita</button>`}`);}
function modSelect(id,ch,val){return `<select id="${id}" data-change="${ch}">${Object.keys(MODULI).map(g=>`<optgroup label="${g}">${Object.keys(MODULI[g]).map(k=>`<option ${val===k?'selected':''}>${k}</option>`).join('')}</optgroup>`).join('')}</select>`;}
function pitchLines(){return `<svg class="plines" viewBox="0 0 68 100" preserveAspectRatio="none"><rect x="2" y="2" width="64" height="96"/><line x1="2" y1="50" x2="66" y2="50"/><circle cx="34" cy="50" r="8"/><rect x="16" y="2" width="36" height="15"/><rect x="25" y="2" width="18" height="6"/><rect x="16" y="83" width="36" height="15"/><rect x="25" y="92" width="18" height="6"/></svg>`;}
function arrowDefs(){return '<defs>'+ARC.map((c,i)=>`<marker id="ah${i}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join('')+'</defs>';}
function arrowLine(a){return `<line x1="${a.x1*.68}" y1="${a.y1}" x2="${a.x2*.68}" y2="${a.y2}" stroke="${ARC[a.c]||ARC[0]}" stroke-width="0.9" ${a.d?'stroke-dasharray="2 1.6"':''} stroke-linecap="round" marker-end="url(#ah${a.c||0})"/>`;}
function boardHTML(kind,m){const ph=kind==='tat'?S.phase:'base';let toks='';
 if(kind!=='opp')(MODS[m.module]||[]).forEach((s,i)=>{const [x,y]=posOf(m,ph,'us',i);const p=getP(m.lineup[i]);
  toks+=`<div class="tok us ${p?'full':''}" data-side="us" data-i="${i}" style="left:${x}%;top:${y}%"><span class="sc">${p?esc(shirt(m,p)||'?'):s[0]}</span><span class="sn">${p?esc(p.surname):s[0]}</span></div>`;});
 if(kind==='opp'||(kind==='tat'&&S.showOpp))(MODS[m.oppModule]||[]).forEach((s,i)=>{let [x,y]=posOf(m,ph,'op',i);if(kind==='tat'){x=100-x;y=100-y;}const o=m.oppNames[i]||{};
  toks+=`<div class="tok op full" data-side="op" data-i="${i}" style="left:${x}%;top:${y}%"><span class="sc">${esc(o.n||s[0])}</span><span class="sn">${esc(o.name||s[0])}</span></div>`;});
 return `<div class="pitch board ${kind==='tat'&&S.tool==='arrow'?'drawing':''}" id="board" data-kind="${kind}">${pitchLines()}<svg class="arrows" viewBox="0 0 68 100" id="arrSvg">${arrowDefs()}${kind==='tat'?m.arrows[ph].map(arrowLine).join(''):''}</svg>${toks}</div>`;}
function pgMatch(){const m=data.matches.find(x=>x.id===S.page.id);if(!m)return '';if(!S.sub)S.sub='form';
 let h=backBar('Partita')+`<div class="card hero"><div class="row" style="justify-content:space-between;align-items:flex-start"><div style="min-width:0"><div class="kicker">${esc(fmtD(m.date,true))}${m.time?' · ore '+esc(m.time):''}</div><div class="tname">${matchTitle(m)}</div>
<div class="meta">${m.home?'🏠 Casa':'✈️ Trasferta'}${m.comp?' · '+esc(m.comp):''}${m.round?' · '+rnd(m):''}</div><div style="margin-top:8px">${result(m)} ${m.done?'<span class="badge g">✅ Archiviata</span>':''}</div></div><button type="button" class="btn sec sm" data-action="editMatch" data-id="${m.id}">✏️</button></div></div>`;
 h+=subtabs([['form','Formazione'],['opp','Avversari'],['tat','Tattica'],['gara','Gara']]);
 return h+(S.sub==='opp'?tabOpp(m):S.sub==='tat'?tabTat(m):S.sub==='gara'?tabGara(m):tabForm(m));}
function tabForm(m){const used=new Set(Object.values(m.lineup));
 return `<div class="row" style="margin-bottom:10px"><label for="mMod" style="margin:0">Modulo</label>${modSelect('mMod','module',m.module)}</div>${boardHTML('form',m)}
<p class="mut small center">Tocca un giocatore per sceglierlo · trascinalo per spostarlo</p>
<div class="row wrap center-row"><button type="button" class="btn sec sm" data-action="numsSheet">🔢 Numeri di maglia</button><button type="button" class="btn sec sm" data-action="resetUs">↺ Posizioni del modulo</button></div>
<h2>Panchina (${m.bench.length})</h2><div class="multi">${sortedPlayers().filter(p=>!used.has(p.id)).map(p=>{const ok=(p.status||'ok')==='ok';const n=shirt(m,p);return `<button type="button" class="chip ${m.bench.includes(p.id)?'on':''}" data-action="bench" data-pid="${p.id}" ${ok?'':'disabled'}>${n?esc(n)+' ':''}${esc(pName(p))}${ok?'':' ('+STATI[p.status]+')'}</button>`;}).join('')||'<span class="mut">Tutti i giocatori sono titolari.</span>'}</div>
<label for="mNotes">Note partita</label><textarea id="mNotes" rows="3" data-change="mNotes" placeholder="Indicazioni tattiche, marcature…">${esc(m.notes)}</textarea>
<div class="row wrap" style="margin-top:14px"><button type="button" class="btn" data-action="shareLineup">📤 Condividi formazione</button><button type="button" class="btn sec" data-action="clearLineup">↺ Svuota campo</button></div>`;}
function tabOpp(m){return `<div class="row" style="margin-bottom:10px"><label for="oMod" style="margin:0;white-space:nowrap">Modulo avversario</label>${modSelect('oMod','oppModule',m.oppModule)}</div>${boardHTML('opp',m)}
<p class="mut small center">Tocca un avversario per inserire numero e nome · trascinalo per spostarlo</p>
<div class="row wrap center-row"><button type="button" class="btn sec sm" data-action="resetOp">↺ Posizioni del modulo</button></div>
<label for="oNotes">Note sull'avversario</label><textarea id="oNotes" rows="3" data-change="oppNotes" placeholder="Punti di forza, giocatori pericolosi, come costruiscono…">${esc(m.oppNotes)}</textarea>`;}
function tabTat(m){const A=m.arrows[S.phase];
 return `<div class="seg">${PHASES.map(([k,l])=>`<button type="button" class="${S.phase===k?'on':''}" data-action="phase" data-v="${k}">${l}</button>`).join('')}</div>
<div class="chips"><button type="button" class="chip ${S.tool==='move'?'on':''}" data-action="tool" data-v="move">✋ Sposta</button><button type="button" class="chip ${S.tool==='arrow'?'on':''}" data-action="tool" data-v="arrow">➚ Disegna frecce</button><button type="button" class="chip ${S.showOpp?'on':''}" data-action="showOpp">🔴 Avversari</button></div>
${S.tool==='arrow'?`<div class="chips">${ARC.map((c,i)=>`<button type="button" class="chip sw ${S.arrC===i?'on':''}" data-action="arrC" data-v="${i}" aria-label="Colore"><i style="background:${c}"></i></button>`).join('')}<button type="button" class="chip ${!S.arrD?'on':''}" data-action="arrD" data-v="0">━ Passaggio</button><button type="button" class="chip ${S.arrD?'on':''}" data-action="arrD" data-v="1">┅ Movimento</button></div>`:''}
${boardHTML('tat',m)}
<p class="mut small center">${S.tool==='arrow'?'Trascina il dito sul campo per disegnare una freccia.':'Trascina i giocatori per creare la disposizione di questa fase.'} Ogni fase ha posizioni e frecce proprie.</p>
<div class="row wrap center-row"><button type="button" class="btn sec sm" data-action="undoArrow" ${A.length?'':'disabled'}>↶ Annulla freccia</button><button type="button" class="btn sec sm" data-action="clearArrows" ${A.length?'':'disabled'}>🗑️ Cancella frecce</button><button type="button" class="btn sec sm" data-action="resetPhase">↺ ${S.phase==='base'?'Posizioni del modulo':'Riparti dalla fase Base'}</button></div>
<button type="button" class="btn full" data-action="shareTat" style="margin-top:12px">📤 Condividi lavagna</button>`;}
function minutesMap(m){const dur=durOf(m),R={};Object.values(m.lineup).forEach(pid=>{R[pid]={from:0,to:dur,start:true};});
 m.subs.slice().sort((a,b)=>a.min-b.min).forEach(s=>{if(R[s.out])R[s.out].to=Math.min(R[s.out].to,s.min);if(s.in)R[s.in]={from:s.min,to:dur,start:false};});
 m.events.filter(e=>e.type==='R').forEach(e=>{if(R[e.pid])R[e.pid].to=Math.min(R[e.pid].to,e.min);});
 Object.values(R).forEach(r=>{r.min=Math.max(0,r.to-r.from);});return R;}
function onField(m){const s=new Set(Object.values(m.lineup));m.subs.forEach(x=>{if(x.in)s.add(x.in);});m.subs.forEach(x=>s.delete(x.out));m.events.filter(e=>e.type==='R').forEach(e=>s.delete(e.pid));return [...s];}
function played(m){const s=new Set(Object.values(m.lineup));m.subs.forEach(x=>{if(x.in)s.add(x.in);});return [...s];}
function pOpts(m,ids,blank){return (blank?`<option value="">${blank}</option>`:'')+ids.map(id=>{const p=getP(id);return p?`<option value="${id}">${esc(shirt(m,p))} ${esc(pName(p))}</option>`:'';}).join('');}
const evCnt=(m,t,pid)=>m.events.filter(e=>e.type===t&&e.pid===pid).length;
function parseMin(v,m){const n=parseInt(v,10);return isNaN(n)||n<0||n>durOf(m)+30?null:n;}
function tabGara(m){const dur=durOf(m),R=minutesMap(m);
 let h=`<div class="card"><div class="grid2"><div><label for="gDur">Durata (min)</label><input id="gDur" type="number" inputmode="numeric" min="10" max="130" value="${dur}" data-change="dur"></div><div><label for="gRound">Giornata</label><input id="gRound" type="number" inputmode="numeric" min="1" max="60" placeholder="Es. 5" value="${esc(m.round)}" data-change="round"></div></div>
<div class="score"><span>Noi</span><input type="number" min="0" max="99" value="${esc(m.gf)}" data-change="score" data-f="gf" aria-label="Gol fatti"><b>–</b><input type="number" min="0" max="99" value="${esc(m.ga)}" data-change="score" data-f="ga" aria-label="Gol subiti"><span>Loro</span></div></div>`;
 if(!Object.keys(m.lineup).length)return h+`<div class="empty"><div class="big">📝</div><p>Scegli prima i titolari nella scheda Formazione.</p></div>`;
 const subs=m.subs.slice().sort((a,b)=>a.min-b.min),ev=m.events.slice().sort((a,b)=>a.min-b.min);
 h+=`<h2>Sostituzioni (${subs.length})</h2><div class="card">${subs.map(s=>`<div class="row hist"><span class="lime"><b>${s.min}'</b></span><span class="grow">⬆️ ${esc(pName(getP(s.in)))}<br><span class="mut">⬇️ ${esc(pName(getP(s.out)))}</span></span><button type="button" class="x sm" data-action="delSub" data-id="${s.id}" aria-label="Elimina">✕</button></div>`).join('')||'<p class="mut small" style="margin:0">Nessuna sostituzione.</p>'}
<button type="button" class="addbtn" data-action="addSub">🔁 Aggiungi sostituzione</button></div>
<h2>Eventi (${ev.length})</h2><div class="card">${ev.map(e=>`<div class="row hist"><span class="lime"><b>${e.min}'</b></span><span class="grow">${e.type==='G'?'⚽':e.type==='Y'?'🟨':'🟥'} ${esc(pName(getP(e.pid)))}${e.assist?'<br><span class="mut">Assist: '+esc(pName(getP(e.assist)))+'</span>':''}</span><button type="button" class="x sm" data-action="delEvent" data-id="${e.id}" aria-label="Elimina">✕</button></div>`).join('')||'<p class="mut small" style="margin:0">Nessun evento.</p>'}
<div class="row"><button type="button" class="addbtn" data-action="addGoal">⚽ Gol</button><button type="button" class="addbtn" data-action="addCard">🟨 Cartellino</button></div></div>
<h2>Minutaggio</h2><div class="card tblwrap"><table class="mt"><tr><th>#</th><th>Giocatore</th><th>Dal</th><th>Al</th><th>Min</th><th></th></tr>`;
 const order=Object.keys(m.lineup).sort((a,b)=>a-b).map(k=>m.lineup[k]).concat(subs.map(s=>s.in).filter(Boolean));
 [...new Set(order)].forEach(pid=>{const p=getP(pid),r=R[pid];if(!p||!r)return;const g=evCnt(m,'G',pid),a=m.events.filter(e=>e.type==='G'&&e.assist===pid).length;
  h+=`<tr><td>${esc(shirt(m,p))}</td><td>${esc(pName(p))}</td><td>${r.from}'</td><td>${r.to}'</td><td><b class="lime">${r.min}'</b></td><td class="nowrap">${r.start?'':'⬆️'}${r.to<dur&&!evCnt(m,'R',pid)?'⬇️':''}${'⚽'.repeat(g)}${a?'🅰️'.repeat(a):''}${evCnt(m,'Y',pid)?'🟨':''}${evCnt(m,'R',pid)?'🟥':''}</td></tr>`;});
 h+=`</table></div>`;
 h+=m.done?`<div class="card"><div class="row" style="justify-content:space-between"><span>✅ Partita conclusa e archiviata</span><button type="button" class="btn sec sm" data-action="reopen">Riapri</button></div></div>`:`<button type="button" class="btn full" data-action="endMatch" style="margin-top:6px">🏁 Concludi e archivia partita</button>`;
 return h;}
function subSheet(){const m=curMatch(),out=onField(m),inn=m.bench.filter(id=>!m.subs.some(s=>s.in===id));
 if(!out.length){toast('Nessun giocatore in campo');return;}if(!inn.length){toast('Nessun giocatore disponibile in panchina');return;}
 openSheet(head('Sostituzione')+`<label for="sOut">⬇️ Esce</label><select id="sOut">${pOpts(m,out)}</select><label for="sIn">⬆️ Entra</label><select id="sIn">${pOpts(m,inn)}</select>
<label for="sMin">Minuto</label><input id="sMin" type="number" inputmode="numeric" min="0" max="${durOf(m)+30}"><div class="err" id="err"></div><button type="button" class="btn full" data-action="saveSub" style="margin-top:12px">💾 Salva</button>`);}
function goalSheet(){const m=curMatch(),pl=played(m);if(!pl.length){toast('Scegli prima i titolari');return;}
 openSheet(head('⚽ Gol')+`<label for="eP">Marcatore</label><select id="eP">${pOpts(m,pl)}</select><label for="eA">Assist</label><select id="eA">${pOpts(m,pl,'Nessun assist')}</select>
<label for="eMin">Minuto</label><input id="eMin" type="number" inputmode="numeric" min="0" max="${durOf(m)+30}"><div class="err" id="err"></div><button type="button" class="btn full" data-action="saveGoal" style="margin-top:12px">💾 Salva</button>`);}
function cardSheet(){const m=curMatch(),pl=[...new Set(Object.values(m.lineup).concat(m.bench))];if(!pl.length){toast('Scegli prima i convocati');return;}
 openSheet(head('Cartellino')+`<label for="eP">Giocatore</label><select id="eP">${pOpts(m,pl)}</select><label for="eT">Tipo</label><select id="eT"><option value="Y">🟨 Giallo</option><option value="R">🟥 Rosso</option></select>
<label for="eMin">Minuto</label><input id="eMin" type="number" inputmode="numeric" min="0" max="${durOf(m)+30}"><div class="err" id="err"></div><button type="button" class="btn full" data-action="saveCard" style="margin-top:12px">💾 Salva</button>`);}
function endSheet(){const m=curMatch();openSheet(head('Concludi partita')+`<p class="mut small" style="margin-top:0">La partita passa tra le Archiviate e minuti, gol e cartellini vengono conteggiati nelle schede dei giocatori.</p>
<label for="enRound">Giornata</label><input id="enRound" type="number" inputmode="numeric" min="1" max="60" placeholder="Es. 5" value="${esc(m.round)}">
<div class="score"><span>Noi</span><input id="enGf" type="number" min="0" max="99" value="${esc(m.gf)}" aria-label="Gol fatti"><b>–</b><input id="enGa" type="number" min="0" max="99" value="${esc(m.ga)}" aria-label="Gol subiti"><span>Loro</span></div>
<div class="err" id="err"></div><button type="button" class="btn full" data-action="saveEnd" style="margin-top:12px">🏁 Concludi e archivia</button>`);}
function numsSheet(){const m=curMatch();const st=Object.keys(m.lineup).sort((a,b)=>a-b).map(k=>m.lineup[k]);const ids=st.concat(m.bench);
 if(!ids.length){toast('Prima scegli titolari e panchina');return;}
 openSheet(head('Numeri di maglia')+`<p class="mut small" style="margin-top:0">Valgono solo per questa partita. Se lasci vuoto, viene usato il numero della scheda giocatore.</p><button type="button" class="btn sec sm" data-action="autoNums">🔢 Numera in automatico (titolari 1-${st.length}, panchina dal ${st.length+1})</button>
<div style="margin-top:10px">${ids.map((pid,i)=>{const p=getP(pid);return p?`<div class="row ttrow"><span class="grow">${i<st.length?'':'<span class="mut">Panchina · </span>'}${esc(pName(p))}</span><input type="number" inputmode="numeric" min="1" max="99" class="numv" data-pid="${pid}" value="${esc(shirt(m,p))}" aria-label="Numero ${esc(pName(p))}"></div>`:'';}).join('')}</div>
<div class="err" id="err"></div><button type="button" class="btn full" data-action="saveNums" style="margin-top:12px">💾 Salva numeri</button>`);}
function slotSheet(i){const m=curMatch();const s=(MODS[m.module]||[])[i];if(!s)return;const cur=m.lineup[i];
 openSheet(head('Posizione: '+s[0]+' – '+esc(ruolo(s[0]).n))+(cur?`<button type="button" class="btn danger full" data-action="setSlot" data-v="${i}" data-pid="" style="margin-bottom:10px">Libera posizione</button>`:'')+
 sortedPlayers().map(p=>{const ok=(p.status||'ok')==='ok';const where=Object.keys(m.lineup).find(k=>m.lineup[k]===p.id);const fit=p.role===s[0]||(p.alt||[]).includes(s[0]);
  return `<button type="button" class="player pick ${cur===p.id?'sel':''}" data-action="setSlot" data-v="${i}" data-pid="${p.id}" ${ok?'':'disabled'}><span class="num ${ruolo(p.role).r}">${esc(shirt(m,p)||'–')}</span><span class="pinfo"><span class="pname">${esc(pName(p))} ${fit?'<span class="lime">✓</span>':''}</span><span class="prole">${esc(ruolo(p.role).n)}${(p.alt||[]).length?' · alt: '+esc(p.alt.join(', ')):''}${where!=null?' · già in campo':''}${m.bench.includes(p.id)?' · in panchina':''}${ok?'':' · '+STATI[p.status]+backTxt(p)}</span></span></button>`;}).join('')||'<div class="empty"><p>Aggiungi prima i giocatori nella Rosa.</p></div>');}
function oppSheet(i){const m=curMatch();const s=(MODS[m.oppModule]||[])[i];if(!s)return;const o=m.oppNames[i]||{};
 openSheet(head('Avversario · '+s[0]+' – '+esc(ruolo(s[0]).n))+`<div class="grid2"><div><label for="oN">Numero</label><input id="oN" maxlength="3" inputmode="numeric" value="${esc(o.n)}"></div><div><label for="oName">Nome / cognome</label><input id="oName" maxlength="20" value="${esc(o.name)}"></div></div>
<button type="button" class="btn full" data-action="saveOpp" data-v="${i}" style="margin-top:12px">💾 Salva</button>`);}
const curMatch=()=>S.page&&S.page.k==='match'&&data.matches.find(x=>x.id===S.page.id);
function playerMatches(p){const L=data.matches.filter(m=>m.done).sort((a,b)=>b.date.localeCompare(a.date));const st={pres:0,tit:0,min:0,gol:0,ass:0,y:0,r:0};let rows='';
 L.forEach(m=>{const r=minutesMap(m)[p.id];const g=evCnt(m,'G',p.id),a=m.events.filter(e=>e.type==='G'&&e.assist===p.id).length,y=evCnt(m,'Y',p.id),rr=evCnt(m,'R',p.id);
  if(!r&&!m.bench.includes(p.id)&&!y&&!rr)return;
  if(r&&r.min>0)st.pres++;if(r)st.min+=r.min;if(r&&r.start)st.tit++;st.gol+=g;st.ass+=a;st.y+=y;st.r+=rr;
  rows+=`<div class="card click" data-action="openMatch" data-id="${m.id}"><div class="row" style="justify-content:space-between"><div class="kicker">${esc(fmtD(m.date))}${m.round?' · '+rnd(m):''}</div>${result(m)}</div><div class="ctitle">${matchTitle(m)}</div><div class="small">${r?(r.start?'Titolare':'Subentrato')+' · <b class="lime">'+r.min+"'</b>":'In panchina, non entrato'}${g?' · ⚽ '+g:''}${a?' · 🅰️ '+a:''}${y?' · 🟨':''}${rr?' · 🟥':''}</div></div>`;});
 const sx=(v,l)=>`<div class="stat"><b>${v}</b><small>${l}</small></div>`;
 return `<div class="card"><div class="stats" style="margin-top:0">${sx(st.pres,'Presenze')+sx(st.tit,'Titolare')+sx(st.min+"'",'Minuti')+sx(st.gol,'Gol')}</div><div class="stats">${sx(st.ass,'Assist')+sx(st.y,'Gialli')+sx(st.r,'Rossi')+sx(st.pres?Math.round(st.min/st.pres)+"'":'–','Min/partita')}</div></div>`+
  (rows||`<div class="empty"><div class="big">🏟️</div><p>Nessuna partita archiviata con questo giocatore.</p></div>`)+`<p class="mut small">Vengono conteggiate solo le partite concluse e archiviate.</p>`;}
function boardImage(o){const W=1080,H=o.bottom?1500:1380;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 x.fillStyle='#0F172A';x.fillRect(0,0,W,H);x.textAlign='center';x.fillStyle='#A3E635';x.font='bold 46px sans-serif';x.fillText(o.title.slice(0,42),W/2,70);
 x.fillStyle='#CBD5E1';x.font='30px sans-serif';x.fillText(o.sub.slice(0,64),W/2,115);
 const px=90,py=150,pw=900,ph=1100;x.fillStyle='#16A34A';x.fillRect(px,py,pw,ph);for(let i=1;i<10;i+=2){x.fillStyle='rgba(0,0,0,.07)';x.fillRect(px,py+i*ph/10,pw,ph/10);}
 x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=5;x.strokeRect(px+20,py+20,pw-40,ph-40);x.beginPath();x.moveTo(px+20,py+ph/2);x.lineTo(px+pw-20,py+ph/2);x.stroke();
 x.beginPath();x.arc(px+pw/2,py+ph/2,95,0,Math.PI*2);x.stroke();x.strokeRect(px+pw*.24,py+20,pw*.52,165);x.strokeRect(px+pw*.24,py+ph-185,pw*.52,165);
 const X=v=>px+pw*(4+v*0.92)/100,Y=v=>py+ph*(4+v*0.88)/100;
 (o.arrows||[]).forEach(a=>{const x1=X(a.x1),y1=Y(a.y1),x2=X(a.x2),y2=Y(a.y2),col=ARC[a.c]||ARC[0],an=Math.atan2(y2-y1,x2-x1);x.strokeStyle=col;x.fillStyle=col;x.lineWidth=9;x.lineCap='round';
  x.setLineDash(a.d?[26,20]:[]);x.beginPath();x.moveTo(x1,y1);x.lineTo(x2-Math.cos(an)*30,y2-Math.sin(an)*30);x.stroke();x.setLineDash([]);
  x.beginPath();x.moveTo(x2,y2);x.lineTo(x2-Math.cos(an-0.45)*42,y2-Math.sin(an-0.45)*42);x.lineTo(x2-Math.cos(an+0.45)*42,y2-Math.sin(an+0.45)*42);x.closePath();x.fill();});
 o.toks.forEach(t=>{const cx=X(t.x),cy=Y(t.y);x.beginPath();x.arc(cx,cy,40,0,Math.PI*2);x.fillStyle=t.op?'#DC2626':(t.empty?'rgba(15,23,42,.4)':'#0F172A');x.fill();x.lineWidth=5;x.strokeStyle=t.op?'#FFFFFF':'#A3E635';x.stroke();
  x.fillStyle='#fff';x.font='bold 30px sans-serif';x.textBaseline='middle';x.fillText(String(t.label).slice(0,4),cx,cy+2);
  if(t.name){x.font='bold 26px sans-serif';const tw=x.measureText(t.name).width+18;x.fillStyle='rgba(15,23,42,.85)';x.fillRect(cx-tw/2,cy+46,tw,38);x.fillStyle='#fff';x.fillText(t.name,cx,cy+66);}x.textBaseline='alphabetic';});
 if(o.bottom){x.fillStyle='#A3E635';x.font='bold 32px sans-serif';x.fillText(o.bottom.title,W/2,py+ph+60);x.fillStyle='#F8FAFC';x.font='26px sans-serif';
  const lines=[];let cur='';o.bottom.items.forEach(b=>{const t=cur?cur+'  ·  '+b:b;if(x.measureText(t).width>W-100){lines.push(cur);cur=b;}else cur=t;});if(cur)lines.push(cur);
  (lines.length?lines:['—']).slice(0,3).forEach((l,i)=>x.fillText(l,W/2,py+ph+105+i*38));}
 x.fillStyle='#64748B';x.font='22px sans-serif';x.fillText('Creato con PitchLab',W/2,H-20);shareCanvas(c,o.file);}
function shareCanvas(c,fname){c.toBlob(async b=>{if(!b){toast('Impossibile creare l\'immagine');return;}const f=new File([b],fname,{type:'image/png'});
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'PitchLab'});return;}}catch(e){if(e&&e.name==='AbortError')return;}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fname;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);toast('Immagine scaricata');},'image/png');}
const mTitle=m=>m.home?data.team.name+' vs '+(m.opp||''):(m.opp||'')+' vs '+data.team.name;
const fileSafe=s=>String(s||'partita').replace(/\W+/g,'_');
function usToks(m,ph){return (MODS[m.module]||[]).map((s,i)=>{const [x,y]=posOf(m,ph,'us',i),p=getP(m.lineup[i]);return {x,y,label:p?(shirt(m,p)||''):s[0],name:p?p.surname:'',empty:!p};});}
function shareLineup(){const m=curMatch();if(!m)return;
 boardImage({title:mTitle(m),sub:fmtD(m.date,true)+(m.time?' · ore '+m.time:'')+' · '+m.module+(m.round?' · '+m.round+'ª giornata':''),toks:usToks(m,'base'),
  bottom:{title:'PANCHINA',items:m.bench.map(id=>{const p=getP(id);return p?((shirt(m,p)?shirt(m,p)+' ':'')+p.surname):'';}).filter(Boolean)},file:'formazione_'+fileSafe(m.opp)+'.png'});}
function shareTat(){const m=curMatch();if(!m)return;const ph=S.phase;let toks=usToks(m,ph);
 if(S.showOpp)toks=toks.concat((MODS[m.oppModule]||[]).map((s,i)=>{const [x,y]=posOf(m,ph,'op',i),o=m.oppNames[i]||{};return {x:100-x,y:100-y,label:o.n||s[0],name:o.name||'',op:true};}));
 boardImage({title:mTitle(m),sub:'Lavagna tattica · '+PHASES.find(p=>p[0]===ph)[1]+' · '+m.module+(S.showOpp?' vs '+m.oppModule:''),toks,arrows:m.arrows[ph],file:'tattica_'+fileSafe(m.opp)+'_'+ph+'.png'});}
let drag=null;
document.addEventListener('pointerdown',e=>{const b=e.target.closest('#board');if(!b)return;const m=curMatch();if(!m)return;const kind=b.dataset.kind,r=b.getBoundingClientRect();
 const pt=ev=>[Math.max(2,Math.min(98,(ev.clientX-r.left)/r.width*100)),Math.max(2,Math.min(98,(ev.clientY-r.top)/r.height*100))];
 if(kind==='tat'&&S.tool==='arrow'){e.preventDefault();const [x,y]=pt(e);const l=document.createElementNS('http://www.w3.org/2000/svg','line');
  l.setAttribute('x1',x*.68);l.setAttribute('y1',y);l.setAttribute('x2',x*.68);l.setAttribute('y2',y);l.setAttribute('stroke',ARC[S.arrC]);l.setAttribute('stroke-width','0.9');l.setAttribute('stroke-linecap','round');if(S.arrD)l.setAttribute('stroke-dasharray','2 1.6');l.setAttribute('marker-end','url(#ah'+S.arrC+')');
  $('#arrSvg').appendChild(l);drag={arrow:true,pt,line:l,x1:x,y1:y,x2:x,y2:y};try{b.setPointerCapture(e.pointerId);}catch(_){}return;}
 const tok=e.target.closest('.tok');if(!tok)return;e.preventDefault();
 drag={tok,pt,kind,side:tok.dataset.side,i:Number(tok.dataset.i),sx:e.clientX,sy:e.clientY,moved:false};try{tok.setPointerCapture(e.pointerId);}catch(_){}});
document.addEventListener('pointermove',e=>{if(!drag)return;
 if(drag.arrow){const [x,y]=drag.pt(e);drag.x2=x;drag.y2=y;drag.line.setAttribute('x2',x*.68);drag.line.setAttribute('y2',y);return;}
 if(!drag.moved&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<6)return;drag.moved=true;const [x,y]=drag.pt(e);drag.x=x;drag.y=y;drag.tok.style.left=x+'%';drag.tok.style.top=y+'%';});
document.addEventListener('pointerup',()=>{if(!drag)return;const d=drag;drag=null;const m=curMatch();if(!m)return;const r1=v=>Math.round(v*10)/10;
 if(d.arrow){if(Math.hypot((d.x2-d.x1)*.68,d.y2-d.y1)>3){m.arrows[S.phase].push({x1:r1(d.x1),y1:r1(d.y1),x2:r1(d.x2),y2:r1(d.y2),c:S.arrC,d:S.arrD});save();}render();return;}
 if(!d.moved){if(d.side==='us')slotSheet(d.i);else if(d.kind==='opp')oppSheet(d.i);return;}
 const ph=d.kind==='tat'?S.phase:'base';let x=d.x,y=d.y;if(d.kind==='tat'&&d.side==='op'){x=100-x;y=100-y;}
 if(ph!=='base'&&!Object.keys(m.lay[ph].us).length&&!Object.keys(m.lay[ph].op).length){m.lay[ph]=JSON.parse(JSON.stringify(m.lay.base));}
 m.lay[ph][d.side][d.i]=[r1(x),r1(y)];save();});
document.addEventListener('pointercancel',()=>{if(drag){drag=null;render();}});
const TCW=[['cl','Classifica'],['ri','Risultati'],['ma','Marcatori']];
function tcParse(v){v=String(v||'').trim();if(!v)return {ok:true,val:null};const m=v.match(/src\s*=\s*['"]([^'"]+)['"]/i);const src=(m?m[1]:v).trim();const h=v.match(/height\s*=\s*['"](\d+)['"]/i);
 if(!/^https:\/\/www\.tuttocampo\.it\/WidgetV2\/[A-Za-z]+\/[A-Za-z0-9-]+\/?$/.test(src))return {ok:false};return {ok:true,val:{src,h:h?Math.min(Math.max(parseInt(h[1],10),300),2000):0}};}
function pCamp(){const tc=data.team.tc||{};const set=TCW.filter(([k])=>tc[k]);
 let h=`<h1>Partite</h1>${mSeg()}`;
 if(!set.length)return h+`<div class="card"><div class="ctitle">🏆 Classifica e risultati in tempo reale</div><p class="mut">Collega i widget gratuiti di Tuttocampo: classifica, risultati e marcatori del tuo girone si aggiornano da soli.</p>
<ol class="small mut" style="padding-left:18px;margin:0 0 12px"><li>Su tuttocampo.it entra con il tuo account e apri la pagina <b>Widget &amp; API</b>.</li><li>Scegli regione, categoria e girone e premi <b>Genera widget</b>.</li><li>Copia il codice (inizia con &lt;iframe) e incollalo qui.</li></ol><button type="button" class="btn full" data-action="tcSetup">🔗 Collega Tuttocampo</button></div>`;
 if(!set.some(([k])=>k===S.tcV))S.tcV=set[0][0];const w=tc[S.tcV];
 h+=`<div class="chips">${set.map(([k,l])=>`<button type="button" class="chip ${S.tcV===k?'on':''}" data-action="tcV" data-v="${k}">${l}</button>`).join('')}<button type="button" class="chip" data-action="tcSetup">⚙️ Collegamento</button></div>`;
 h+=navigator.onLine===false?`<div class="empty"><div class="big">📡</div><p>Sei offline: la classifica si vede solo con la connessione a internet.</p></div>`:`<div class="tcwrap"><iframe src="${esc(w.src)}" title="${esc(TCW.find(x=>x[0]===S.tcV)[1])} Tuttocampo" loading="lazy" style="height:${w.h||(S.tcV==='cl'?800:600)}px" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
 return h+`<p class="mut small center">Dati forniti da Tuttocampo.it · si aggiornano automaticamente</p>`;}
function tcSheet(){const tc=data.team.tc||{};openSheet(head('Collegamento Tuttocampo')+`<p class="mut small" style="margin-top:0">Incolla il codice del widget (la riga che inizia con &lt;iframe) oppure solo il link. Lascia vuoto quello che non ti serve.</p>
${TCW.map(([k,l])=>`<label for="tc_${k}">${l}</label><textarea id="tc_${k}" rows="2" placeholder="&lt;iframe src='https://www.tuttocampo.it/WidgetV2/${l}/…'">${tc[k]?esc(tc[k].src):''}</textarea>`).join('')}
<div class="err" id="err"></div><button type="button" class="btn full" data-action="tcSave" style="margin-top:12px">💾 Salva</button>`);}
const mSeg=()=>`<div class="seg"><button type="button" class="${S.mWhen==='next'?'on':''}" data-action="mWhen" data-v="next">In programma</button><button type="button" class="${S.mWhen==='done'?'on':''}" data-action="mWhen" data-v="done">Archiviate</button><button type="button" class="${S.mWhen==='camp'?'on':''}" data-action="mWhen" data-v="camp">🏆 Campionato</button></div>`;
/* azioni */
Object.assign(ACT,{
 mWhen(el,id,v,pid){S.mWhen=v;render();},
 newMatch(el,id,v,pid){matchForm(null);},
 editMatch(el,id,v,pid){matchForm(data.matches.find(x=>x.id===id));},
 saveMatch(el,id,v,pid){{const opp=$('#mOpp').value.trim(),d=$('#mDate').value;if(!opp||!d){$('#err').textContent='Inserisci avversario e data.';return;}
  const o={opp,date:d,time:$('#mTime').value,home:$('#mHome').value==='1',comp:$('#mComp').value.trim(),round:$('#mRound').value.trim(),dur:parseInt($('#mDur').value,10)||defaultDur()};
  if(id){Object.assign(data.matches.find(x=>x.id===id),o);save();closeSheet();render();toast('Partita aggiornata');}
  else{const m=normMatch(Object.assign({id:uid(),module:defaultFormat(),oppModule:defaultFormat(),gf:'',ga:'',notes:'',done:false},o));data.matches.push(m);save();closeSheet();S.tab='partita';openPage('match',m.id,'form');toast('Partita creata ✅');}return;}},
 delMatch(el,id,v,pid){if(confirm('Eliminare questa partita?')){data.matches=data.matches.filter(x=>x.id!==id);save();closeSheet();back();toast('Partita eliminata');}},
 openMatch(el,id,v,pid){closeSheet();S.tab='partita';openPage('match',id,'form');},
 setSlot(el,id,v,pid){{const m=curMatch();if(!m)return;Object.keys(m.lineup).forEach(k=>{if(pid&&m.lineup[k]===pid)delete m.lineup[k];});if(pid){m.lineup[v]=pid;m.bench=m.bench.filter(b=>b!==pid);}else delete m.lineup[v];save();closeSheet();render();return;}},
 bench(el,id,v,pid){{const m=curMatch();m.bench=m.bench.includes(pid)?m.bench.filter(b=>b!==pid):m.bench.concat(pid);save();render();return;}},
 clearLineup(el,id,v,pid){{const m=curMatch();if(confirm('Togliere tutti i giocatori dal campo e dalla panchina?')){m.lineup={};m.bench=[];m.nums={};save();render();}return;}},
 shareLineup(el,id,v,pid){shareLineup();},
 shareTat(el,id,v,pid){shareTat();},
 numsSheet(el,id,v,pid){numsSheet();},
 autoNums(el,id,v,pid){document.querySelectorAll('.numv').forEach((inp,i)=>{inp.value=String(i+1);});},
 saveNums(el,id,v,pid){{const m=curMatch();const seen={};let dup='';document.querySelectorAll('.numv').forEach(i=>{const x=i.value.trim();if(x){if(seen[x])dup=x;seen[x]=1;}});
  if(dup){$('#err').textContent='Il numero '+dup+' è usato due volte.';return;}
  document.querySelectorAll('.numv').forEach(i=>{const n=parseInt(i.value,10);if(isNaN(n))delete m.nums[i.dataset.pid];else m.nums[i.dataset.pid]=String(Math.min(Math.max(n,1),99));});save();closeSheet();render();toast('Numeri salvati');return;}},
 resetUs(el,id,v,pid){{const m=curMatch();if(confirm('Riportare i giocatori nelle posizioni del modulo?')){m.lay.base.us={};save();render();}return;}},
 resetOp(el,id,v,pid){{const m=curMatch();if(confirm('Riportare gli avversari nelle posizioni del modulo?')){m.lay.base.op={};save();render();}return;}},
 saveOpp(el,id,v,pid){{const m=curMatch();const n=$('#oN').value.trim(),nm=$('#oName').value.trim();if(n||nm)m.oppNames[v]={n,name:nm};else delete m.oppNames[v];save();closeSheet();render();return;}},
 phase(el,id,v,pid){S.phase=v;render();},
 tool(el,id,v,pid){S.tool=v;render();},
 arrC(el,id,v,pid){S.arrC=Number(v)||0;render();},
 arrD(el,id,v,pid){S.arrD=Number(v)||0;render();},
 showOpp(el,id,v,pid){S.showOpp=!S.showOpp;render();},
 undoArrow(el,id,v,pid){{const m=curMatch();m.arrows[S.phase].pop();save();render();return;}},
 clearArrows(el,id,v,pid){{const m=curMatch();if(confirm('Cancellare tutte le frecce di questa fase?')){m.arrows[S.phase]=[];save();render();}return;}},
 resetPhase(el,id,v,pid){{const m=curMatch();if(S.phase==='base'){if(confirm('Riportare entrambe le squadre nelle posizioni del modulo?')){m.lay.base={us:{},op:{}};save();render();}}else if(confirm('Ripartire dalle posizioni della fase Base?')){m.lay[S.phase]={us:{},op:{}};save();render();}return;}},
 addSub(el,id,v,pid){subSheet();},
 saveSub(el,id,v,pid){{const m=curMatch(),mn=parseMin($('#sMin').value,m);if(mn==null){$('#err').textContent='Inserisci un minuto valido.';return;}m.subs.push({id:uid(),out:$('#sOut').value,in:$('#sIn').value,min:mn});save();closeSheet();render();toast('Sostituzione registrata');return;}},
 delSub(el,id,v,pid){{const m=curMatch();m.subs=m.subs.filter(x=>x.id!==id);save();render();return;}},
 addGoal(el,id,v,pid){goalSheet();},
 saveGoal(el,id,v,pid){{const m=curMatch(),mn=parseMin($('#eMin').value,m);if(mn==null){$('#err').textContent='Inserisci un minuto valido.';return;}const sc=$('#eP').value,as=$('#eA').value;if(as&&as===sc){$('#err').textContent='Marcatore e assist devono essere diversi.';return;}
  m.events.push({id:uid(),type:'G',pid:sc,assist:as,min:mn});const g=m.events.filter(e=>e.type==='G').length;if((Number(m.gf)||0)<g)m.gf=String(g);save();closeSheet();render();toast('Gol registrato ⚽');return;}},
 addCard(el,id,v,pid){cardSheet();},
 saveCard(el,id,v,pid){{const m=curMatch(),mn=parseMin($('#eMin').value,m);if(mn==null){$('#err').textContent='Inserisci un minuto valido.';return;}const pp=$('#eP').value,ty=$('#eT').value;m.events.push({id:uid(),type:ty,pid:pp,min:mn});save();closeSheet();
  if(ty==='R'){const p=getP(pp);if(p&&confirm(pName(p)+' è stato espulso. Segnarlo come squalificato nella rosa?')){p.status='sq';p.reason='Espulsione vs '+m.opp;p.back='';save();toast('Inserisci la data di rientro nella sua scheda');}}render();return;}},
 delEvent(el,id,v,pid){{const m=curMatch();m.events=m.events.filter(x=>x.id!==id);save();render();return;}},
 endMatch(el,id,v,pid){endSheet();},
 saveEnd(el,id,v,pid){{const m=curMatch(),gf=$('#enGf').value.trim(),ga=$('#enGa').value.trim();if(gf===''||ga===''||isNaN(parseInt(gf,10))||isNaN(parseInt(ga,10))){$('#err').textContent='Inserisci il risultato finale.';return;}
  m.gf=String(Math.max(0,parseInt(gf,10)));m.ga=String(Math.max(0,parseInt(ga,10)));m.round=$('#enRound').value.trim();m.done=true;save();closeSheet();render();toast('Partita archiviata 🏁');return;}},
 reopen(el,id,v,pid){{const m=curMatch();m.done=false;save();render();toast('Partita riaperta');return;}},
 goCamp(el,id,v,pid){S.tab='partita';S.page=null;S.mWhen='camp';render();window.scrollTo(0,0);},
 tcV(el,id,v,pid){S.tcV=v;render();},
 tcSetup(el,id,v,pid){tcSheet();},
 tcSave(el,id,v,pid){{const out={};let bad='';TCW.forEach(([k,l])=>{const r=tcParse($('#tc_'+k).value);if(!r.ok)bad=l;else if(r.val)out[k]=r.val;});
  if(bad){$('#err').textContent='Il codice di '+bad+' non sembra un widget di Tuttocampo. Copia la riga che inizia con <iframe.';return;}
  data.team.tc=out;save();closeSheet();S.mWhen='camp';render();toast(Object.keys(out).length?'Tuttocampo collegato ✅':'Collegamento rimosso');return;}}
});
