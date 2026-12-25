/* PitchLab – Modulo Allenatore v2 */
(function(){
'use strict';
const KEY='pitchlab_data_v1';
const CATEGORIE=['Prima Squadra','Juniores / Primavera','Under 19','Under 18','Under 17 (Allievi)','Under 16 (Allievi B)','Under 15 (Giovanissimi)','Under 14 (Giovanissimi B)','Esordienti (U12-U13)','Pulcini (U10-U11)','Primi Calci (U8-U9)','Piccoli Amici (U6-U7)','Femminile','Femminile giovanile','Amatori / Over','Calcio a 5','Altro'];
const RUOLI=[
 {c:'POR',n:'Portiere',r:'POR'},
 {c:'DC',n:'Difensore centrale',r:'DIF'},{c:'TD',n:'Terzino destro',r:'DIF'},{c:'TS',n:'Terzino sinistro',r:'DIF'},{c:'QD',n:'Quinto destro',r:'DIF'},{c:'QS',n:'Quinto sinistro',r:'DIF'},
 {c:'MED',n:'Mediano',r:'CEN'},{c:'REG',n:'Regista',r:'CEN'},{c:'CC',n:'Mezzala / Centrocampista',r:'CEN'},{c:'TQ',n:'Trequartista',r:'CEN'},{c:'ED',n:'Esterno destro',r:'CEN'},{c:'ES',n:'Esterno sinistro',r:'CEN'},
 {c:'AD',n:'Ala destra',r:'ATT'},{c:'AS',n:'Ala sinistra',r:'ATT'},{c:'SP',n:'Seconda punta',r:'ATT'},{c:'ATT',n:'Centravanti',r:'ATT'}];
const REPARTI={POR:'Portieri',DIF:'Difensori',CEN:'Centrocampisti',ATT:'Attaccanti'};
const STATI={ok:'Disponibile',inf:'Infortunato',sq:'Squalificato',nd:'Non disponibile'};
const PIEDI=['Destro','Sinistro','Ambidestro'];
const ATTRS=[['vel','Velocità'],['pot','Potenza'],['res','Resistenza'],['tec','Tecnica'],['pas','Passaggio'],['tir','Tiro'],['dif','Difesa'],['vis','Visione di gioco'],['tes','Gioco di testa'],['men','Mentalità']];
const TESTS=[{k:'s10',n:'Sprint 10 m',u:'s',low:1},{k:'s30',n:'Sprint 30 m',u:'s',low:1},{k:'yoyo',n:'Yo-Yo IR1',u:'m'},{k:'cmj',n:'Salto CMJ',u:'cm'},{k:'slj',n:'Salto in lungo da fermo',u:'cm'},{k:'ttest',n:'T-test agilità',u:'s',low:1},{k:'ill',n:'Illinois agility',u:'s',low:1},{k:'n5105',n:'Navetta 5-10-5',u:'s',low:1},{k:'coop',n:'Test di Cooper',u:'m'},{k:'peso',n:'Peso',u:'kg',neu:1},{k:'alt',n:'Altezza',u:'cm',neu:1}];
const SECS=[['A','Attivazione'],['C','Parte centrale'],['P','Partita a tema'],['D','Defaticamento']];
const FASI=['Preparazione precampionato','Inizio settimana (post-gara)','Metà settimana (carico)','Rifinitura pre-partita','Scarico / recupero','Giovanili'];
const OBIETTIVI=['Possesso palla','Costruzione dal basso','Pressing','Transizioni','Fase difensiva','Finalizzazione','Tecnica','Atletica','Palle inattive','Recupero'];
const PRES={P:'Presente',A:'Assente',G:'Giustificato',I:'Infortunato'};
const ESITI=['Positivo','Da rivedere','Negativo'];
const D4=[['TD',85,72],['DC',62,77],['DC',38,77],['TS',15,72]], D3=[['DC',74,76],['DC',50,78],['DC',26,76]], GK=[['POR',50,92]];
const MODULI={
 'Calcio a 11':{'4-3-3':GK.concat(D4,[['CC',70,52],['MED',50,58],['CC',30,52],['AD',82,27],['ATT',50,19],['AS',18,27]]),
  '4-4-2':GK.concat(D4,[['ED',86,48],['CC',62,54],['CC',38,54],['ES',14,48],['ATT',62,23],['ATT',38,23]]),
  '4-2-3-1':GK.concat(D4,[['MED',62,59],['MED',38,59],['AD',82,37],['TQ',50,39],['AS',18,37],['ATT',50,18]]),
  '4-3-1-2':GK.concat(D4,[['CC',72,57],['MED',50,61],['CC',28,57],['TQ',50,40],['ATT',62,21],['ATT',38,21]]),
  '4-1-4-1':GK.concat(D4,[['MED',50,61],['ED',85,43],['CC',62,46],['CC',38,46],['ES',15,43],['ATT',50,19]]),
  '3-5-2':GK.concat(D3,[['QD',88,49],['CC',68,53],['MED',50,59],['CC',32,53],['QS',12,49],['ATT',62,23],['ATT',38,23]]),
  '3-4-3':GK.concat(D3,[['QD',87,51],['CC',62,55],['CC',38,55],['QS',13,51],['AD',78,27],['ATT',50,19],['AS',22,27]]),
  '5-3-2':GK.concat([['QD',88,66],['DC',70,76],['DC',50,78],['DC',30,76],['QS',12,66],['CC',70,50],['MED',50,54],['CC',30,50],['ATT',62,23],['ATT',38,23]])},
 'Calcio a 9':{'3-3-2':GK.concat(D3,[['CC',76,50],['CC',50,54],['CC',24,50],['ATT',62,23],['ATT',38,23]]),
  '3-2-3':GK.concat(D3,[['CC',64,54],['CC',36,54],['AD',80,27],['ATT',50,21],['AS',20,27]]),
  '4-3-1':GK.concat(D4,[['CC',72,50],['CC',50,54],['CC',28,50],['ATT',50,22]])},
 'Calcio a 7':{'2-3-1':GK.concat([['DC',66,74],['DC',34,74],['ED',82,49],['CC',50,52],['ES',18,49],['ATT',50,23]]),
  '3-2-1':GK.concat(D3,[['CC',64,50],['CC',36,50],['ATT',50,23]]),
  '3-1-2':GK.concat(D3,[['CC',50,52],['ATT',64,25],['ATT',36,25]])},
 'Calcio a 5':{'2-2':GK.concat([['DC',66,70],['DC',34,70],['ATT',66,34],['ATT',34,34]]),
  '1-2-1':GK.concat([['DC',50,72],['CC',78,50],['CC',22,50],['ATT',50,25]])}};
const MODS={};Object.keys(MODULI).forEach(g=>Object.keys(MODULI[g]).forEach(m=>{MODS[m]=MODULI[g][m];}));
const CATS=window.PL_CATS||{}, LIB=window.PL_EX||[], TPL=window.PL_TPL||[];

const ruolo=c=>RUOLI.find(x=>x.c===c)||RUOLI[0];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const $=s=>document.querySelector(s);
const pad=n=>String(n).padStart(2,'0');
const isoDate=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>isoDate(new Date());
function fmtD(s,long){if(!s)return '';const d=new Date(s+'T00:00:00');if(isNaN(d))return s;return d.toLocaleDateString('it-IT',long?{weekday:'long',day:'numeric',month:'long',year:'numeric'}:{weekday:'short',day:'numeric',month:'short'});}
function age(b){if(!b)return '';const d=new Date(b);if(isNaN(d))return '';const n=new Date();let a=n.getFullYear()-d.getFullYear();if(n<new Date(n.getFullYear(),d.getMonth(),d.getDate()))a--;return a>=0&&a<100?a+' anni':'';}
const pName=p=>p?(p.name+' '+p.surname):'—';
const getP=id=>data.players.find(p=>p.id===id);
const getEx=id=>data.exercises.find(e=>e.id===id)||LIB.find(e=>e.id===id);
const allEx=()=>data.exercises.concat(LIB);
const intDots=n=>'<span class="dots">'+[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')+'</span>';

/* ---------- DATI ---------- */
let data=load();
function load(){let d=null;try{d=JSON.parse(localStorage.getItem(KEY));}catch(e){}return norm(d);}
function norm(d){d=(d&&typeof d==='object')?d:{};const o={v:2,team:d.team||null,players:Array.isArray(d.players)?d.players:[],exercises:Array.isArray(d.exercises)?d.exercises:[],trainings:Array.isArray(d.trainings)?d.trainings:[],matches:Array.isArray(d.matches)?d.matches:[]};
 o.players.forEach(p=>{p.attrs=p.attrs||{};p.tests=Array.isArray(p.tests)?p.tests:[];p.alt=Array.isArray(p.alt)?p.alt:[];});
 o.trainings.forEach(t=>{t.items=Array.isArray(t.items)?t.items:[];t.att=t.att||{};t.fb=t.fb||{};});
 o.matches.forEach(m=>{m.lineup=m.lineup||{};m.bench=Array.isArray(m.bench)?m.bench:[];});return o;}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));}catch(e){toast('Errore nel salvataggio');}}

const S={tab:data.team?'home':'rosa',page:null,sub:'',filtro:'TUTTI',cerca:'',exCat:'ALL',exQ:'',trWhen:'next',mWhen:'next',picker:null,tplPhase:'',tplGoal:'',teamTest:'s10'};
const view=$('#view'),sheet=$('#sheet'),sheetBox=$('#sheetBox');
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),1800);}
function openSheet(h){sheetBox.innerHTML=h;sheet.classList.remove('hidden');document.body.style.overflow='hidden';sheetBox.scrollTop=0;}
function closeSheet(){sheet.classList.add('hidden');sheetBox.innerHTML='';document.body.style.overflow='';S.picker=null;}
const head=(t)=>`<div class="sheet-head"><h3>${t}</h3><button type="button" class="x" data-action="close" aria-label="Chiudi">✕</button></div>`;
function go(tab){S.tab=tab;S.page=null;render();window.scrollTo(0,0);}
function openPage(k,id,sub){S.page={k,id};S.sub=sub||'';try{history.pushState({pl:1},'');}catch(e){}render();window.scrollTo(0,0);}
function back(){S.page=null;render();window.scrollTo(0,0);}
window.addEventListener('popstate',()=>{if(!sheet.classList.contains('hidden'))closeSheet();if(S.page){S.page=null;render();}});

/* ---------- RENDER ---------- */
function render(){
 document.querySelectorAll('#tabbar button').forEach(b=>b.classList.toggle('active',b.dataset.tab===S.tab));
 $('#topTeam').textContent=data.team?data.team.name+' · '+data.team.category:'';
 if(!data.team){view.innerHTML=welcome();return;}
 let h='';
 if(S.page){const k=S.page.k;h=k==='player'?pgPlayer():k==='training'?pgTraining():k==='match'?pgMatch():'';if(!h){S.page=null;}}
 if(!S.page)h={home:pHome,rosa:pRosa,allenamenti:pAllen,esercizi:pEsercizi,partita:pPartite}[S.tab]();
 view.innerHTML=h;
}
const backBar=t=>`<div class="backbar"><button type="button" class="btn sec sm" data-action="back">← Indietro</button><div class="bt">${t}</div></div>`;
const subtabs=(list)=>`<div class="seg">${list.map(([k,l])=>`<button type="button" class="${S.sub===k?'on':''}" data-action="sub" data-v="${k}">${l}</button>`).join('')}</div>`;

/* ---------- SQUADRA ---------- */
function welcome(){return `<div class="welcome"><img src="logo.svg" alt="PitchLab"><h1>Benvenuto, Mister!</h1><p>Iniziamo creando la tua squadra.</p></div>
<div class="card">${teamFields({})}<div class="err" id="err"></div><button type="button" class="btn full" data-action="saveTeam" style="margin-top:14px">Crea squadra ⚽</button></div>
<div class="card"><p class="mut" style="margin:0 0 10px">Hai già un backup di PitchLab?</p><button type="button" class="btn sec full" data-action="backupImp">📥 Importa backup</button></div>`;}
function teamFields(t){const y=new Date().getFullYear(),m=new Date().getMonth(),s0=m>=6?y:y-1,def=t.season||(s0+'/'+String(s0+1).slice(2));
 return `<label for="tName">Nome squadra *</label><input id="tName" maxlength="40" placeholder="Es. ASD Pisa Calcio" value="${esc(t.name)}">
<label for="tCat">Categoria *</label><select id="tCat"><option value="">— Scegli la categoria —</option>${CATEGORIE.map(c=>`<option ${t.category===c?'selected':''}>${esc(c)}</option>`).join('')}</select>
<div class="grid2"><div><label for="tSeason">Stagione</label><input id="tSeason" maxlength="12" value="${esc(def)}"></div><div><label for="tCoach">Allenatore</label><input id="tCoach" maxlength="40" placeholder="Il tuo nome" value="${esc(t.coach)}"></div></div>`;}
function saveTeam(fromSheet){const name=$('#tName').value.trim(),category=$('#tCat').value,season=$('#tSeason').value.trim(),coach=$('#tCoach').value.trim();
 if(!name||!category){$('#err').textContent='Inserisci nome squadra e categoria.';return;}
 const isNew=!data.team;data.team=Object.assign(data.team||{created:new Date().toISOString()},{name,category,season,coach});save();
 if(fromSheet)closeSheet();if(isNew)S.tab='rosa';render();toast(isNew?'Squadra creata! ⚽':'Squadra aggiornata');}
function defaultFormat(){const c=(data.team&&data.team.category)||'';if(/Piccoli|Primi Calci|Calcio a 5/.test(c))return '2-2';if(/Pulcini/.test(c))return '2-3-1';if(/Esordienti/.test(c))return '3-3-2';return '4-3-3';}

/* ---------- STATISTICHE ---------- */
function attStats(pid){let n=0,p=0;data.trainings.forEach(t=>{const v=t.att[pid];if(v){n++;if(v==='P')p++;}});return {n,p,pct:n?Math.round(p*100/n):null};}
function trDur(t){return t.items.reduce((s,i)=>s+(Number(i.dur)||0),0);}
function trAttCount(t){const v=Object.values(t.att);return {p:v.filter(x=>x==='P').length,n:v.length};}

/* ---------- HOME ---------- */
function pHome(){const t=data.team,td=today();
 const nextT=data.trainings.filter(x=>x.date>=td).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))[0];
 const nextM=data.matches.filter(x=>x.date>=td).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))[0];
 const last=data.trainings.filter(x=>Object.keys(x.att).length&&x.date<=td).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
 const avg=last.length?Math.round(last.reduce((s,x)=>{const c=trAttCount(x);return s+(c.n?c.p*100/c.n:0);},0)/last.length):null;
 const out=data.players.filter(p=>p.status&&p.status!=='ok');
 const h=new Date().getHours();const sal=h<13?'Buongiorno':h<18?'Buon pomeriggio':'Buonasera';
 return `<h1>${sal}, Mister${t.coach?' '+esc(t.coach.split(' ')[0]):''}! 👋</h1>
<div class="card hero"><div class="tname">${esc(t.name)}</div><div class="meta"><span class="badge">${esc(t.category)}</span> &nbsp;Stagione ${esc(t.season)}</div>
<div class="stats"><div class="stat"><b>${data.players.length}</b><small>Giocatori</small></div><div class="stat"><b>${data.trainings.length}</b><small>Allenamenti</small></div><div class="stat"><b>${data.matches.length}</b><small>Partite</small></div><div class="stat"><b>${avg==null?'–':avg+'%'}</b><small>Presenze (ult. 5)</small></div></div></div>
<h2>Prossimi impegni</h2>
${nextT?`<div class="card click" data-action="openTraining" data-id="${nextT.id}"><div class="kicker">📋 Allenamento · ${esc(fmtD(nextT.date))}${nextT.time?' · ore '+esc(nextT.time):''}</div><div class="ctitle">${esc(nextT.title||'Allenamento')}</div><div class="mut">${nextT.items.length} esercizi · ${trDur(nextT)} min</div></div>`:`<div class="card mut">Nessun allenamento in programma. <button type="button" class="link" data-action="newTraining">Creane uno →</button></div>`}
${nextM?`<div class="card click" data-action="openMatch" data-id="${nextM.id}"><div class="kicker">🏟️ Partita · ${esc(fmtD(nextM.date))}${nextM.time?' · ore '+esc(nextM.time):''}</div><div class="ctitle">${matchTitle(nextM)}</div><div class="mut">${esc(nextM.module)} · ${Object.keys(nextM.lineup).length} titolari scelti</div></div>`:`<div class="card mut">Nessuna partita in programma. <button type="button" class="link" data-action="newMatch">Aggiungila →</button></div>`}
<h2>Azioni rapide</h2>
<div class="quick"><button type="button" data-action="newTraining">📋<span>Nuovo allenamento</span></button><button type="button" data-action="newMatch">🏟️<span>Nuova partita</span></button><button type="button" data-action="newPlayer">👤<span>Nuovo giocatore</span></button><button type="button" data-action="teamTest">⏱️<span>Test di squadra</span></button></div>
${out.length?`<h2>Indisponibili</h2>`+out.map(p=>`<div class="player" data-action="openPlayer" data-id="${p.id}" role="button" tabindex="0"><div class="num ${ruolo(p.role).r}">${esc(p.number||'–')}</div><div class="pinfo"><div class="pname">${esc(pName(p))}</div><div class="prole">${esc(ruolo(p.role).n)}</div></div><span class="st ${p.status}">${STATI[p.status]}</span></div>`).join(''):''}
<h2>Backup dati</h2><div class="card"><p class="mut" style="margin-top:0">I dati sono salvati solo su questo dispositivo. Esporta un backup ogni tanto per non perderli o per spostarli su un altro dispositivo.</p>
<div class="row wrap"><button type="button" class="btn sec" data-action="backupExp">📤 Esporta backup</button><button type="button" class="btn sec" data-action="backupImp">📥 Importa backup</button></div></div>`;}

/* ---------- ROSA ---------- */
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
<div class="pinfo"><div class="pname">${esc(pName(p))}</div><div class="prole">${esc(rr.n)}${alt?' · prova: '+esc(alt):''}${a.pct!=null?' · presenze '+a.pct+'%':''}</div></div>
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
<label for="pNotes">Note</label><textarea id="pNotes" rows="3" maxlength="500" placeholder="Es. carattere, recupero infortunio, osservazioni…">${esc(p.notes)}</textarea>
<div class="err" id="err"></div><button type="button" class="btn full" data-action="savePlayer" data-id="${isNew?'':p.id}" style="margin-top:10px">💾 Salva</button>
${isNew?'':`<button type="button" class="btn danger full" data-action="delPlayer" data-id="${p.id}" style="margin-top:10px">🗑️ Elimina giocatore</button>`}`);}
function savePlayer(id){const v=s=>($(s)?$(s).value:'').trim();const name=v('#pName'),surname=v('#pSur'),role=v('#pRole');let num=v('#pNum');const err=$('#err');
 if(!name||!surname){err.textContent='Inserisci nome e cognome.';return;}
 if(!role){err.textContent='Scegli il ruolo principale.';return;}
 if(num!==''){const n=parseInt(num,10);if(isNaN(n)||n<1||n>99){err.textContent='Il numero di maglia deve essere tra 1 e 99.';return;}num=String(n);
  const dup=data.players.find(p=>p.number===num&&p.id!==id);if(dup){err.textContent='Il numero '+num+' è già di '+pName(dup)+'.';return;}}
 const alt=[...document.querySelectorAll('#pAlt .chip.on')].map(b=>b.dataset.v).filter(c=>c!==role);
 const obj={name,surname,number:num,role,alt,birth:v('#pBirth'),foot:v('#pFoot'),status:v('#pStatus')||'ok',notes:v('#pNotes')};
 if(id){const p=getP(id);if(p)Object.assign(p,obj);toast('Giocatore aggiornato');}
 else{data.players.push(Object.assign({id:uid(),created:new Date().toISOString(),attrs:{},tests:[]},obj));toast('Giocatore aggiunto ✅');}
 save();closeSheet();render();}

/* ---------- SCHEDA GIOCATORE ---------- */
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
<div class="meta">${esc(rr.n)}${p.foot?' · '+esc(p.foot):''}${age(p.birth)?' · '+age(p.birth):''}</div><div style="margin-top:6px"><span class="st ${p.status||'ok'}">${STATI[p.status||'ok']}</span></div></div>
<button type="button" class="btn sec sm" data-action="editPlayer" data-id="${p.id}">✏️</button></div>
<div class="stats"><div class="stat"><b>${a.pct==null?'–':a.pct+'%'}</b><small>Presenze</small></div><div class="stat"><b>${a.p}/${a.n}</b><small>Allenamenti</small></div><div class="stat"><b>${avgVoto(p.id)}</b><small>Voto medio</small></div><div class="stat"><b>${p.tests.length}</b><small>Test</small></div></div></div>`;
 h+=subtabs([['prof','Caratteristiche'],['test','Test'],['all','Allenamenti']]);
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

/* ---------- ALLENAMENTI ---------- */
function pAllen(){const td=today(),next=S.trWhen==='next';
 const L=data.trainings.filter(t=>next?t.date>=td:t.date<td).sort((a,b)=>next?(a.date+a.time).localeCompare(b.date+b.time):(b.date+b.time).localeCompare(a.date+a.time));
 let h=`<h1>Allenamenti</h1><div class="seg"><button type="button" class="${next?'on':''}" data-action="trWhen" data-v="next">In programma</button><button type="button" class="${!next?'on':''}" data-action="trWhen" data-v="past">Svolti</button></div>`;
 if(!L.length)h+=`<div class="empty"><div class="big">📋</div><p>${next?'Nessun allenamento in programma.':'Nessun allenamento svolto.'}</p></div>`;
 h+=L.map(t=>{const c=trAttCount(t);return `<div class="card click" data-action="openTraining" data-id="${t.id}"><div class="kicker">${esc(fmtD(t.date))}${t.time?' · ore '+esc(t.time):''}${t.date===td?' · <span class="lime">OGGI</span>':''}</div><div class="ctitle">${esc(t.title||'Allenamento')}</div>
<div class="mut small">${t.items.length} esercizi · ${trDur(t)} min${t.phase?' · '+esc(t.phase):''}${c.n?' · presenti '+c.p+'/'+c.n:''}</div></div>`;}).join('');
 return h+`<button type="button" class="fab" data-action="newTraining">+ Allenamento</button>`;}
function newTrainingSheet(){openSheet(head('Nuovo allenamento')+`<div class="choice" data-action="tplList"><div class="ci">📦</div><div><b>Allenamento pronto</b><div class="mut small">Scegli tra ${TPL.length} sedute già fatte in base alla fase e all'obiettivo. Poi puoi modificarla come vuoi (ibrido).</div></div></div>
<div class="choice" data-action="blankTraining"><div class="ci">✏️</div><div><b>Crea il tuo allenamento</b><div class="mut small">Parti da zero e scegli gli esercizi dalla libreria (${LIB.length}) e dai tuoi esercizi “Miei”, oppure creane di nuovi.</div></div></div>`);}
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
<div class="row wrap" style="margin-top:14px"><button type="button" class="btn sec" data-action="dupTraining" data-id="${t.id}">📄 Duplica</button><button type="button" class="btn danger" data-action="delTraining" data-id="${t.id}">🗑️ Elimina</button></div>`;}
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

/* ---------- SELETTORE ESERCIZI ---------- */
function pickerSheet(){openSheet(head('Aggiungi a: '+SECS.find(s=>s[0]===S.picker.sec)[1])+`<div class="row"><input id="pkQ" placeholder="🔍 Cerca esercizio…" data-change="pk"><select id="pkCat" data-change="pk" style="max-width:45%"><option value="ALL">Tutte le categorie</option><option value="MINE">⭐ Miei</option>${Object.entries(CATS).map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('')}</select></div>
<button type="button" class="addbtn" data-action="newEx" style="margin-top:10px">⭐ Crea un nuovo esercizio “Mio”</button><div id="pkList" style="margin-top:8px">${pkItems()}</div>
<button type="button" class="btn full" data-action="closeRender" style="margin-top:12px">Fatto</button>`);}
function pkItems(){const q=($('#pkQ')?$('#pkQ').value:'').trim().toLowerCase(),c=$('#pkCat')?$('#pkCat').value:'ALL';
 const L=allEx().filter(e=>(c==='ALL'||(c==='MINE'?e.mine:e.cat===c))&&(!q||e.title.toLowerCase().includes(q)||(CATS[e.cat]||'').toLowerCase().includes(q)));
 if(!L.length)return `<div class="empty"><p>Nessun esercizio trovato.</p></div>`;
 return L.slice(0,200).map(e=>`<div class="item"><div class="grow click" data-action="viewEx" data-id="${esc(e.id)}" data-keep="1"><div class="iname">${esc(e.title)}${e.mine?' <span class="mine">Miei</span>':''}</div><div class="mut small">${esc(CATS[e.cat]||'')} · ${e.dur}' · ${esc(e.players)} gioc. ${intDots(e.int)}</div></div><button type="button" class="btn sm" data-action="pickEx" data-id="${esc(e.id)}">+</button></div>`).join('');}

/* ---------- ESERCIZI ---------- */
function pEsercizi(){const mine=data.exercises.length;
 let h=`<h1>Esercizi</h1><input id="exQ" placeholder="🔍 Cerca tra ${LIB.length+mine} esercizi…" value="${esc(S.exQ)}" style="margin-bottom:10px"><div class="chips">`+
 [['ALL','Tutti'],['MINE','⭐ Miei ('+mine+')']].concat(Object.entries(CATS)).map(([k,l])=>`<button type="button" class="chip ${S.exCat===k?'on':''}" data-action="exCat" data-v="${k}">${esc(l)}</button>`).join('')+`</div><div id="exList">${exItems()}</div>`;
 return h+`<button type="button" class="fab" data-action="newEx">+ Esercizio</button>`;}
function exItems(){const q=S.exQ.trim().toLowerCase(),c=S.exCat;
 const L=allEx().filter(e=>(c==='ALL'||(c==='MINE'?e.mine:e.cat===c))&&(!q||e.title.toLowerCase().includes(q)||(e.desc||'').toLowerCase().includes(q)));
 if(!L.length)return `<div class="empty"><div class="big">📚</div><p>${c==='MINE'?'Non hai ancora esercizi tuoi. Creane uno con il pulsante qui sotto.':'Nessun esercizio trovato.'}</p></div>`;
 return `<p class="mut small">${L.length} esercizi</p>`+L.map(e=>`<div class="card click excard" data-action="viewEx" data-id="${esc(e.id)}"><div class="row" style="justify-content:space-between"><div class="kicker">${esc(CATS[e.cat]||'')}</div>${e.mine?'<span class="mine">Miei</span>':''}</div><div class="ctitle">${esc(e.title)}</div><div class="mut small">⏱️ ${e.dur} min · 👥 ${esc(e.players)} · Intensità ${intDots(e.int)}</div></div>`).join('');}
function exDetail(id,keep){const e=getEx(id);if(!e){toast('Esercizio non trovato');return;}
 openSheet(head(esc(e.title))+`<div class="row wrap" style="gap:6px;margin:6px 0 12px"><span class="badge g">${esc(CATS[e.cat]||'')}</span>${e.mine?'<span class="mine">Miei</span>':''}</div>
<div class="stats three"><div class="stat"><b>${e.dur}'</b><small>Durata</small></div><div class="stat"><b style="font-size:15px">${esc(e.players)}</b><small>Giocatori</small></div><div class="stat"><b>${intDots(e.int)}</b><small>Intensità</small></div></div>
<div class="desc">${esc(e.desc).split('\n').map(l=>{const m=l.match(/^(Organizzazione|Svolgimento|Varianti):\s*(.*)$/);return m?`<p><b class="lime">${m[1]}</b><br>${m[2]}</p>`:`<p>${l}</p>`;}).join('')}</div>
${e.mat?`<p><b class="lime">Materiale</b><br>${esc(e.mat)}</p>`:''}
${keep&&S.picker?`<button type="button" class="btn full" data-action="pickerBack">← Torna alla lista</button>`:''}
${e.mine?`<div class="row wrap"><button type="button" class="btn sec" data-action="editEx" data-id="${e.id}">✏️ Modifica</button><button type="button" class="btn danger" data-action="delEx" data-id="${e.id}">🗑️ Elimina</button></div>`:(keep?'':`<button type="button" class="btn sec full" data-action="dupEx" data-id="${e.id}">⭐ Copia nei Miei e personalizza</button>`)}`);}
function exForm(e){const isNew=!e||!e.mine;e=e||{cat:'ATT',dur:15,players:'',int:2,desc:'',mat:''};
 openSheet(head(isNew?'Nuovo esercizio “Mio”':'Modifica esercizio')+`<label for="xTitle">Titolo *</label><input id="xTitle" maxlength="70" value="${esc(e.title)}">
<label for="xCat">Categoria</label><select id="xCat">${Object.entries(CATS).map(([k,v])=>`<option value="${k}" ${e.cat===k?'selected':''}>${esc(v)}</option>`).join('')}</select>
<div class="grid2"><div><label for="xDur">Durata (min)</label><input id="xDur" type="number" min="1" max="240" value="${esc(e.dur)}"></div><div><label for="xPl">Giocatori</label><input id="xPl" maxlength="20" value="${esc(e.players)}" placeholder="Es. 10-14"></div></div>
<label for="xInt">Intensità</label><select id="xInt">${[[1,'Bassa'],[2,'Media'],[3,'Alta']].map(([k,v])=>`<option value="${k}" ${Number(e.int)===k?'selected':''}>${v}</option>`).join('')}</select>
<label for="xDesc">Descrizione</label><textarea id="xDesc" rows="6" maxlength="2000" placeholder="Organizzazione: …&#10;Svolgimento: …&#10;Varianti: …">${esc(e.desc)}</textarea>
<label for="xMat">Materiale</label><input id="xMat" maxlength="100" value="${esc(e.mat)}" placeholder="Es. coni, casacche, palloni">
<div class="err" id="err"></div><button type="button" class="btn full" data-action="saveEx" data-id="${isNew?'':e.id}" style="margin-top:12px">💾 Salva nei Miei</button>`);}
function saveEx(id){const title=$('#xTitle').value.trim();if(!title){$('#err').textContent='Inserisci il titolo.';return;}
 let dur=parseInt($('#xDur').value,10);if(isNaN(dur)||dur<1)dur=10;if(dur>240)dur=240;
 const o={title,cat:$('#xCat').value,dur,players:$('#xPl').value.trim()||'—',int:Number($('#xInt').value)||2,desc:$('#xDesc').value.trim(),mat:$('#xMat').value.trim(),mine:true};
 if(id){const e=data.exercises.find(x=>x.id===id);if(e)Object.assign(e,o);save();closeSheet();render();toast('Esercizio aggiornato');return;}
 const e=Object.assign({id:'m'+uid()},o);data.exercises.unshift(e);
 if(S.picker){const t=data.trainings.find(x=>x.id===S.picker.tid);if(t)t.items.push({uid:uid(),sec:S.picker.sec,ex:e.id,dur:e.dur});save();closeSheet();render();toast('Esercizio creato e aggiunto ✅');return;}
 save();closeSheet();S.exCat='MINE';render();toast('Esercizio salvato nei Miei ⭐');}

/* ---------- PARTITE ---------- */
function matchTitle(m){const us=esc(data.team.name),op=esc(m.opp||'Avversario');return m.home?`${us} <span class="mut">vs</span> ${op}`:`${op} <span class="mut">vs</span> ${us}`;}
function result(m){if(m.gf===''||m.ga===''||m.gf==null||m.ga==null)return '';const a=Number(m.gf),b=Number(m.ga);const r=a>b?'V':a<b?'S':'N';return `<span class="res ${r}">${m.home?a+'-'+b:b+'-'+a} ${r}</span>`;}
function pPartite(){const td=today(),next=S.mWhen==='next';
 const L=data.matches.filter(m=>next?m.date>=td:m.date<td).sort((a,b)=>next?(a.date+a.time).localeCompare(b.date+b.time):(b.date+b.time).localeCompare(a.date+a.time));
 let h=`<h1>Partite</h1><div class="seg"><button type="button" class="${next?'on':''}" data-action="mWhen" data-v="next">In programma</button><button type="button" class="${!next?'on':''}" data-action="mWhen" data-v="past">Giocate</button></div>`;
 if(!L.length)h+=`<div class="empty"><div class="big">🏟️</div><p>${next?'Nessuna partita in programma.':'Nessuna partita giocata.'}</p></div>`;
 h+=L.map(m=>`<div class="card click" data-action="openMatch" data-id="${m.id}"><div class="row" style="justify-content:space-between"><div class="kicker">${esc(fmtD(m.date))}${m.time?' · ore '+esc(m.time):''}${m.comp?' · '+esc(m.comp):''}</div>${result(m)}</div><div class="ctitle">${matchTitle(m)}</div><div class="mut small">${m.home?'🏠 Casa':'✈️ Trasferta'} · ${esc(m.module)} · ${Object.keys(m.lineup).length} titolari · ${m.bench.length} in panchina</div></div>`).join('');
 return h+`<button type="button" class="fab" data-action="newMatch">+ Partita</button>`;}
function matchForm(m){const isNew=!m;m=m||{date:today(),time:'15:00',home:true,opp:'',comp:'Campionato'};
 openSheet(head(isNew?'Nuova partita':'Modifica partita')+`<label for="mOpp">Avversario *</label><input id="mOpp" maxlength="40" value="${esc(m.opp)}">
<div class="grid2"><div><label for="mDate">Data *</label><input id="mDate" type="date" value="${esc(m.date)}"></div><div><label for="mTime">Ora</label><input id="mTime" type="time" value="${esc(m.time)}"></div></div>
<div class="grid2"><div><label for="mHome">Campo</label><select id="mHome"><option value="1" ${m.home?'selected':''}>🏠 Casa</option><option value="0" ${!m.home?'selected':''}>✈️ Trasferta</option></select></div><div><label for="mComp">Competizione</label><input id="mComp" maxlength="30" value="${esc(m.comp)}"></div></div>
<div class="err" id="err"></div><button type="button" class="btn full" data-action="saveMatch" data-id="${isNew?'':m.id}" style="margin-top:12px">💾 Salva</button>
${isNew?'':`<button type="button" class="btn danger full" data-action="delMatch" data-id="${m.id}" style="margin-top:10px">🗑️ Elimina partita</button>`}`);}
function pgMatch(){const m=data.matches.find(x=>x.id===S.page.id);if(!m)return '';const slots=MODS[m.module]||MODS['4-3-3'];
 const used=new Set(Object.values(m.lineup));const avail=sortedPlayers().filter(p=>!used.has(p.id)&&(p.status||'ok')==='ok');
 let h=backBar('Partita')+`<div class="card hero"><div class="row" style="justify-content:space-between;align-items:flex-start"><div style="min-width:0"><div class="kicker">${esc(fmtD(m.date,true))}${m.time?' · ore '+esc(m.time):''}</div><div class="tname">${matchTitle(m)}</div><div class="meta">${m.home?'🏠 Casa':'✈️ Trasferta'}${m.comp?' · '+esc(m.comp):''}</div></div><button type="button" class="btn sec sm" data-action="editMatch" data-id="${m.id}">✏️</button></div>
<div class="score"><span>Noi</span><input type="number" min="0" max="99" value="${esc(m.gf)}" data-change="score" data-f="gf" aria-label="Gol fatti"><b>–</b><input type="number" min="0" max="99" value="${esc(m.ga)}" data-change="score" data-f="ga" aria-label="Gol subiti"><span>Loro</span></div></div>
<div class="row" style="margin-bottom:10px"><label for="mMod" style="margin:0">Modulo</label><select id="mMod" data-change="module">${Object.keys(MODULI).map(g=>`<optgroup label="${g}">${Object.keys(MODULI[g]).map(k=>`<option ${m.module===k?'selected':''}>${k}</option>`).join('')}</optgroup>`).join('')}</select></div>
<div class="pitch">${pitchLines()}${slots.map((s,i)=>{const p=getP(m.lineup[i]);return `<button type="button" class="slot ${p?'full':''}" style="left:${s[1]}%;top:${s[2]}%" data-action="slot" data-v="${i}"><span class="sc">${p?esc(p.number||'?'):s[0]}</span><span class="sn">${p?esc(p.surname):s[0]}</span></button>`;}).join('')}</div>
<p class="mut small center">Tocca una posizione per scegliere il giocatore.</p>
<h2>Panchina (${m.bench.length})</h2><div class="multi">${sortedPlayers().filter(p=>!used.has(p.id)).map(p=>{const ok=(p.status||'ok')==='ok';return `<button type="button" class="chip ${m.bench.includes(p.id)?'on':''}" data-action="bench" data-pid="${p.id}" ${ok?'':'disabled'}>${esc(p.number?p.number+' ':'')}${esc(pName(p))}${ok?'':' ('+STATI[p.status]+')'}</button>`;}).join('')||'<span class="mut">Tutti i giocatori sono titolari.</span>'}</div>
${avail.length&&m.bench.length===0?'':''}
<label for="mNotes">Note partita</label><textarea id="mNotes" rows="3" data-change="mNotes" placeholder="Indicazioni tattiche, avversario, marcature…">${esc(m.notes)}</textarea>
<div class="row wrap" style="margin-top:14px"><button type="button" class="btn" data-action="shareLineup">📤 Condividi formazione</button><button type="button" class="btn sec" data-action="clearLineup">↺ Svuota campo</button></div>`;
 return h;}
function pitchLines(){return `<svg class="plines" viewBox="0 0 68 100" preserveAspectRatio="none"><rect x="2" y="2" width="64" height="96"/><line x1="2" y1="50" x2="66" y2="50"/><circle cx="34" cy="50" r="8"/><rect x="16" y="2" width="36" height="15"/><rect x="25" y="2" width="18" height="6"/><rect x="16" y="83" width="36" height="15"/><rect x="25" y="92" width="18" height="6"/></svg>`;}
function slotSheet(i){const m=curMatch();const s=(MODS[m.module]||[])[i];if(!s)return;const cur=m.lineup[i];
 openSheet(head('Posizione: '+s[0]+' – '+esc(ruolo(s[0]).n))+(cur?`<button type="button" class="btn danger full" data-action="setSlot" data-v="${i}" data-pid="" style="margin-bottom:10px">Libera posizione</button>`:'')+
 sortedPlayers().map(p=>{const ok=(p.status||'ok')==='ok';const where=Object.keys(m.lineup).find(k=>m.lineup[k]===p.id);const fit=p.role===s[0]||(p.alt||[]).includes(s[0]);
  return `<button type="button" class="player pick ${cur===p.id?'sel':''}" data-action="setSlot" data-v="${i}" data-pid="${p.id}" ${ok?'':'disabled'}><span class="num ${ruolo(p.role).r}">${esc(p.number||'–')}</span><span class="pinfo"><span class="pname">${esc(pName(p))} ${fit?'<span class="lime">✓</span>':''}</span><span class="prole">${esc(ruolo(p.role).n)}${(p.alt||[]).length?' · alt: '+esc(p.alt.join(', ')):''}${where!=null?' · già in campo':''}${m.bench.includes(p.id)?' · in panchina':''}${ok?'':' · '+STATI[p.status]}</span></span></button>`;}).join('')||'<div class="empty"><p>Aggiungi prima i giocatori nella Rosa.</p></div>');}
const curMatch=()=>S.page&&data.matches.find(x=>x.id===S.page.id);
function shareLineup(){const m=curMatch();if(!m)return;const slots=MODS[m.module]||[];const W=1080,H=1500;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 x.fillStyle='#0F172A';x.fillRect(0,0,W,H);x.fillStyle='#A3E635';x.font='bold 46px sans-serif';x.textAlign='center';
 x.fillText((m.home?data.team.name+' vs '+(m.opp||''):(m.opp||'')+' vs '+data.team.name).slice(0,40),W/2,70);
 x.fillStyle='#CBD5E1';x.font='30px sans-serif';x.fillText(fmtD(m.date,true)+(m.time?' · ore '+m.time:'')+' · '+m.module,W/2,115);
 const px=90,py=150,pw=900,ph=1100;x.fillStyle='#16A34A';x.fillRect(px,py,pw,ph);
 for(let i=0;i<10;i++){if(i%2){x.fillStyle='rgba(0,0,0,.07)';x.fillRect(px,py+i*ph/10,pw,ph/10);}}
 x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=5;x.strokeRect(px+20,py+20,pw-40,ph-40);x.beginPath();x.moveTo(px+20,py+ph/2);x.lineTo(px+pw-20,py+ph/2);x.stroke();
 x.beginPath();x.arc(px+pw/2,py+ph/2,95,0,Math.PI*2);x.stroke();x.strokeRect(px+pw*.24,py+20,pw*.52,165);x.strokeRect(px+pw*.24,py+ph-185,pw*.52,165);
 slots.forEach((s,i)=>{const p=getP(m.lineup[i]);const cx=px+pw*s[1]/100,cy=py+ph*(4+s[2]*0.88)/100;x.beginPath();x.arc(cx,cy,44,0,Math.PI*2);x.fillStyle=p?'#0F172A':'rgba(15,23,42,.4)';x.fill();x.lineWidth=5;x.strokeStyle='#A3E635';x.stroke();
  x.fillStyle='#fff';x.font='bold 34px sans-serif';x.textBaseline='middle';x.fillText(p?String(p.number||''):s[0],cx,cy+2);
  x.font='bold 28px sans-serif';const nm=p?p.surname:s[0];const tw=x.measureText(nm).width+20;x.fillStyle='rgba(15,23,42,.85)';x.fillRect(cx-tw/2,cy+52,tw,40);x.fillStyle='#fff';x.fillText(nm,cx,cy+73);x.textBaseline='alphabetic';});
 x.fillStyle='#A3E635';x.font='bold 32px sans-serif';x.fillText('PANCHINA',W/2,py+ph+60);x.fillStyle='#F8FAFC';x.font='26px sans-serif';
 const bn=m.bench.map(id=>{const p=getP(id);return p?(p.number?p.number+' ':'')+p.surname:'';}).filter(Boolean);
 const lines=[];let cur='';bn.forEach(b=>{const t=cur?cur+'  ·  '+b:b;if(x.measureText(t).width>W-100){lines.push(cur);cur=b;}else cur=t;});if(cur)lines.push(cur);
 (lines.length?lines:['—']).slice(0,3).forEach((l,i)=>x.fillText(l,W/2,py+ph+105+i*38));
 x.fillStyle='#64748B';x.font='22px sans-serif';x.fillText('Creato con PitchLab',W/2,H-20);
 c.toBlob(async b=>{if(!b){toast('Impossibile creare l\'immagine');return;}const f=new File([b],'formazione.png',{type:'image/png'});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Formazione'});return;}}catch(e){if(e&&e.name==='AbortError')return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='formazione_'+(m.opp||'partita').replace(/\W+/g,'_')+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);toast('Immagine scaricata');},'image/png');}

/* ---------- BACKUP ---------- */
function backupExp(){const b=new Blob([JSON.stringify(data,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='PitchLab_backup_'+today()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);toast('Backup esportato');}
function backupImp(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.addEventListener('change',()=>{const f=i.files&&i.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||typeof d!=='object'||!('players' in d))throw new Error();if(data.team&&!confirm('Il backup sostituirà tutti i dati attuali. Continuare?'))return;data=norm(d);save();S.page=null;S.tab='home';render();toast('Backup importato ✅');}catch(e){toast('File di backup non valido');}};r.readAsText(f);});i.click();}

/* ---------- EVENTI ---------- */
document.addEventListener('click',e=>{
 const tb=e.target.closest('#tabbar button');if(tb){if(!data.team){toast('Prima crea la tua squadra');return;}if(!sheet.classList.contains('hidden'))closeSheet();go(tb.dataset.tab);return;}
 if(e.target===sheet){closeSheet();render();return;}
 const el=e.target.closest('[data-action]');if(!el||el.disabled)return;
 const a=el.dataset.action,id=el.dataset.id||'',v=el.dataset.v,pid=el.dataset.pid;
 const T=()=>S.page&&data.trainings.find(x=>x.id===S.page.id);
 switch(a){
 case 'close':closeSheet();render();break;
 case 'closeRender':closeSheet();render();break;
 case 'back':if(history.state&&history.state.pl)history.back();else back();break;
 case 'sub':S.sub=v;render();break;
 case 'link':break;
 case 'saveTeam':saveTeam(!!el.dataset.sheet||!sheet.classList.contains('hidden'));break;
 case 'editTeam':openSheet(head('Modifica squadra')+teamFields(data.team)+`<div class="err" id="err"></div><button type="button" class="btn full" data-action="saveTeam" data-sheet="1" style="margin-top:14px">💾 Salva</button>`);break;
 case 'filtro':S.filtro=v;render();break;
 case 'newPlayer':playerForm(null);break;
 case 'openPlayer':closeSheet();openPage('player',id,'prof');break;
 case 'editPlayer':playerForm(getP(id));break;
 case 'savePlayer':savePlayer(id);break;
 case 'delPlayer':{const p=getP(id);if(p&&confirm('Eliminare '+pName(p)+' dalla rosa?')){data.players=data.players.filter(x=>x.id!==id);data.matches.forEach(m=>{Object.keys(m.lineup).forEach(k=>{if(m.lineup[k]===id)delete m.lineup[k];});m.bench=m.bench.filter(b=>b!==id);});save();closeSheet();S.page=null;render();toast('Giocatore eliminato');}break;}
 case 'toggle':el.classList.toggle('on');break;
 case 'addTest':testForm(id);break;
 case 'saveTest':{const p=getP(id),val=parseVal($('#xVal').value),d=$('#xDate').value;if(val==null||!d){$('#err').textContent='Inserisci data e risultato validi.';return;}p.tests.push({id:uid(),type:$('#xType').value,date:d,value:val});save();closeSheet();render();toast('Test registrato ✅');break;}
 case 'delTest':{const p=getP(pid);if(p&&confirm('Eliminare questo risultato?')){p.tests=p.tests.filter(x=>x.id!==id);save();render();}break;}
 case 'teamTest':teamTestForm();break;
 case 'saveTeamTest':{const type=$('#ttType').value,d=$('#ttDate').value;if(!d){$('#err').textContent='Scegli la data.';return;}let n=0,bad=0;
  document.querySelectorAll('.ttv').forEach(i=>{if(i.value.trim()==='')return;const val=parseVal(i.value);if(val==null){bad++;return;}const p=getP(i.dataset.pid);if(p){p.tests.push({id:uid(),type,date:d,value:val});n++;}});
  if(bad){$('#err').textContent=bad+' valori non validi: correggili.';return;}if(!n){$('#err').textContent='Inserisci almeno un risultato.';return;}S.teamTest=type;save();closeSheet();render();toast(n+' risultati salvati ✅');break;}
 case 'trWhen':S.trWhen=v;render();break;
 case 'newTraining':newTrainingSheet();break;
 case 'tplList':tplListSheet();break;
 case 'blankTraining':dateSheet('');break;
 case 'useTpl':dateSheet(id);break;
 case 'createTraining':createTraining(id);break;
 case 'openTraining':closeSheet();S.tab='allenamenti';openPage('training',id,'prog');break;
 case 'editTraining':{const t=T();if(t)editTrainingSheet(t);break;}
 case 'saveTrainingInfo':{const t=T();const d=$('#eDate').value;if(!d){$('#err').textContent='Scegli la data.';return;}Object.assign(t,{title:$('#eTitle').value.trim()||'Allenamento',date:d,time:$('#eTime').value,phase:$('#ePhase').value,goal:$('#eGoal').value});save();closeSheet();render();toast('Salvato');break;}
 case 'delTraining':if(confirm('Eliminare questo allenamento con presenze e valutazioni?')){data.trainings=data.trainings.filter(x=>x.id!==id);save();back();toast('Allenamento eliminato');}break;
 case 'dupTraining':{const t=T();const n={id:uid(),date:today(),time:t.time,title:t.title+' (copia)',phase:t.phase,goal:t.goal,notes:t.notes,items:t.items.map(i=>Object.assign({},i,{uid:uid()})),att:{},fb:{}};data.trainings.push(n);save();S.page={k:'training',id:n.id};S.sub='prog';render();window.scrollTo(0,0);toast('Copia creata con data di oggi: modificala con ✏️');break;}
 case 'addEx':S.picker={tid:S.page.id,sec:v};pickerSheet();break;
 case 'pickEx':{const t=data.trainings.find(x=>x.id===(S.picker&&S.picker.tid));const ex=getEx(id);if(t&&ex){t.items.push({uid:uid(),sec:S.picker.sec,ex:id,dur:ex.dur});save();toast('Aggiunto: '+ex.title);el.textContent='✓';}break;}
 case 'pickerBack':pickerSheet();break;
 case 'itemMove':{const t=T();const i=t.items.findIndex(x=>x.uid===el.dataset.uid);if(i<0)break;const sec=t.items[i].sec;const d=Number(v);let j=i+d;while(j>=0&&j<t.items.length&&t.items[j].sec!==sec)j+=d;if(j<0||j>=t.items.length)break;const tmp=t.items[i];t.items[i]=t.items[j];t.items[j]=tmp;save();render();break;}
 case 'itemDel':{const t=T();t.items=t.items.filter(x=>x.uid!==el.dataset.uid);save();render();break;}
 case 'att':{const t=T();t.att[pid]=t.att[pid]===v?undefined:v;if(!t.att[pid])delete t.att[pid];save();render();break;}
 case 'allPresent':{const t=T();data.players.forEach(p=>{t.att[p.id]=(p.status==='inf')?'I':'P';});save();render();toast('Presenze segnate');break;}
 case 'exCat':S.exCat=v;render();break;
 case 'viewEx':exDetail(id,!!el.dataset.keep);break;
 case 'newEx':exForm(null);break;
 case 'editEx':exForm(data.exercises.find(x=>x.id===id));break;
 case 'saveEx':saveEx(id);break;
 case 'delEx':{const used=data.trainings.some(t=>t.items.some(i=>i.ex===id));if(confirm(used?'Questo esercizio è usato in alcuni allenamenti. Eliminarlo comunque?':'Eliminare questo esercizio?')){data.exercises=data.exercises.filter(x=>x.id!==id);save();closeSheet();render();toast('Esercizio eliminato');}break;}
 case 'dupEx':{const e=getEx(id);const n=Object.assign({},e,{id:'m'+uid(),title:e.title+' (mio)',mine:true});data.exercises.unshift(n);save();exForm(n);toast('Copiato nei Miei ⭐');break;}
 case 'mWhen':S.mWhen=v;render();break;
 case 'newMatch':matchForm(null);break;
 case 'editMatch':matchForm(data.matches.find(x=>x.id===id));break;
 case 'saveMatch':{const opp=$('#mOpp').value.trim(),d=$('#mDate').value;if(!opp||!d){$('#err').textContent='Inserisci avversario e data.';return;}
  const o={opp,date:d,time:$('#mTime').value,home:$('#mHome').value==='1',comp:$('#mComp').value.trim()};
  if(id){Object.assign(data.matches.find(x=>x.id===id),o);save();closeSheet();render();toast('Partita aggiornata');}
  else{const m=Object.assign({id:uid(),module:defaultFormat(),lineup:{},bench:[],gf:'',ga:'',notes:''},o);data.matches.push(m);save();closeSheet();S.tab='partita';openPage('match',m.id);toast('Partita creata ✅');}break;}
 case 'delMatch':if(confirm('Eliminare questa partita?')){data.matches=data.matches.filter(x=>x.id!==id);save();closeSheet();back();toast('Partita eliminata');}break;
 case 'openMatch':closeSheet();S.tab='partita';openPage('match',id);break;
 case 'slot':slotSheet(Number(v));break;
 case 'setSlot':{const m=curMatch();if(!m)break;Object.keys(m.lineup).forEach(k=>{if(pid&&m.lineup[k]===pid)delete m.lineup[k];});if(pid){m.lineup[v]=pid;m.bench=m.bench.filter(b=>b!==pid);}else delete m.lineup[v];save();closeSheet();render();break;}
 case 'bench':{const m=curMatch();m.bench=m.bench.includes(pid)?m.bench.filter(b=>b!==pid):m.bench.concat(pid);save();render();break;}
 case 'clearLineup':{const m=curMatch();if(confirm('Togliere tutti i giocatori dal campo e dalla panchina?')){m.lineup={};m.bench=[];save();render();}break;}
 case 'shareLineup':shareLineup();break;
 case 'backupExp':backupExp();break;
 case 'backupImp':backupImp();break;
 }
});
document.addEventListener('input',e=>{const t=e.target;
 if(t.id==='cerca'){S.cerca=t.value;const l=$('#lista');if(l)l.innerHTML=lista();}
 else if(t.id==='exQ'){S.exQ=t.value;const l=$('#exList');if(l)l.innerHTML=exItems();}
 else if(t.dataset.change==='pk'){const l=$('#pkList');if(l)l.innerHTML=pkItems();}
 else if(t.dataset.change==='attr'){const b=$('#v_'+t.dataset.k);if(b)b.textContent=t.value==='0'?'–':t.value;}
});
document.addEventListener('change',e=>{const t=e.target,c=t.dataset.change;if(!c)return;const pg=S.page;
 if(c==='attr'){const p=getP(pg.id);p.attrs[t.dataset.k]=Number(t.value)||0;save();const r=document.querySelector('.radar');if(r)r.outerHTML=radar(p.attrs);}
 else if(c==='tplF'){S.tplPhase=$('#tplPhase').value;S.tplGoal=$('#tplGoal').value;$('#tplList').innerHTML=tplItems();}
 else if(c==='pk'){const l=$('#pkList');if(l)l.innerHTML=pkItems();}
 else if(c==='itemDur'){const tr=data.trainings.find(x=>x.id===pg.id);const it=tr.items.find(x=>x.uid===t.dataset.uid);let n=parseInt(t.value,10);if(isNaN(n)||n<0)n=0;if(n>240)n=240;it.dur=n;save();render();}
 else if(c==='trNotes'){const tr=data.trainings.find(x=>x.id===pg.id);tr.notes=t.value;save();toast('Note salvate');}
 else if(c==='fb'){const tr=data.trainings.find(x=>x.id===pg.id);const f=tr.fb[t.dataset.pid]||(tr.fb[t.dataset.pid]={});f[t.dataset.f]=t.value.trim();if(!Object.values(f).some(Boolean))delete tr.fb[t.dataset.pid];save();toast('Salvato');}
 else if(c==='module'){const m=curMatch();const n=(MODS[t.value]||[]).length;Object.keys(m.lineup).forEach(k=>{if(Number(k)>=n){m.bench.includes(m.lineup[k])||m.bench.push(m.lineup[k]);delete m.lineup[k];}});m.module=t.value;save();render();}
 else if(c==='score'){const m=curMatch();let n=parseInt(t.value,10);m[t.dataset.f]=isNaN(n)||n<0?'':String(Math.min(n,99));save();}
 else if(c==='mNotes'){const m=curMatch();m.notes=t.value;save();toast('Note salvate');}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.classList.contains('hidden')){closeSheet();render();}
 if((e.key==='Enter'||e.key===' ')&&e.target.matches('.player[role=button],.click')){e.preventDefault();e.target.click();}});

render();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
window.__PL={get data(){return data;},S};
})();
