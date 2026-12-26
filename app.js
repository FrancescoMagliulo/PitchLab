/* PitchLab – Modulo Allenatore v4.5 */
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

const PHASES=[['base','Base'],['poss','In possesso'],['nopos','Non possesso']];
const ARC=['#A3E635','#FFFFFF','#EF4444','#FACC15'];
function normMatch(m){m.lineup=m.lineup||{};m.bench=Array.isArray(m.bench)?m.bench:[];m.nums=m.nums||{};m.lay=m.lay||{};m.arrows=m.arrows||{};
 PHASES.forEach(([k])=>{m.lay[k]=m.lay[k]||{};m.lay[k].us=m.lay[k].us||{};m.lay[k].op=m.lay[k].op||{};m.arrows[k]=Array.isArray(m.arrows[k])?m.arrows[k]:[];});
 m.oppModule=m.oppModule||m.module||'4-3-3';m.oppNames=m.oppNames||{};m.subs=Array.isArray(m.subs)?m.subs:[];m.events=Array.isArray(m.events)?m.events:[];return m;}
function daysTo(d){return Math.round((new Date(d+'T00:00:00')-new Date(today()+'T00:00:00'))/864e5);}
function backTxt(p){if(!p||(p.status||'ok')==='ok')return '';let t='';if(p.back){const n=daysTo(p.back);t=n<0?' · <span class="warn">⚠️ rientro previsto superato ('+esc(fmtD(p.back))+')</span>':n===0?' · <span class="warn">rientro previsto oggi</span>':' · rientro '+esc(fmtD(p.back))+' (tra '+n+' gg)';}if(p.reason)t+=' · '+esc(p.reason);return t;}
/* ---------- DATI ---------- */
let data=load();
function load(){let d=null;try{d=JSON.parse(localStorage.getItem(KEY));}catch(e){}return norm(d);}
function norm(d){d=(d&&typeof d==='object')?d:{};const o={v:2,team:d.team||null,players:Array.isArray(d.players)?d.players:[],exercises:Array.isArray(d.exercises)?d.exercises:[],trainings:Array.isArray(d.trainings)?d.trainings:[],matches:Array.isArray(d.matches)?d.matches:[]};
 o.players.forEach(p=>{p.attrs=p.attrs||{};p.tests=Array.isArray(p.tests)?p.tests:[];p.alt=Array.isArray(p.alt)?p.alt:[];});
 o.trainings.forEach(t=>{t.items=Array.isArray(t.items)?t.items:[];t.att=t.att||{};t.fb=t.fb||{};});
 o.matches.forEach(normMatch);return o;}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));}catch(e){toast('Errore nel salvataggio');}}

const S={tab:data.team?'home':'rosa',page:null,sub:'',filtro:'TUTTI',cerca:'',exCat:'ALL',exQ:'',trWhen:'next',mWhen:'next',picker:null,tplPhase:'',tplGoal:'',teamTest:'s10',tcV:'cl',dg:null,phase:'base',tool:'move',arrC:0,arrD:0,showOpp:true};
const view=$('#view'),sheet=$('#sheet'),sheetBox=$('#sheetBox');
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),1800);}
function openSheet(h){sheetBox.innerHTML=h;sheet.classList.remove('hidden');document.body.style.overflow='hidden';sheetBox.scrollTop=0;}
function closeSheet(){S.crop=null;sheet.classList.add('hidden');sheetBox.innerHTML='';document.body.style.overflow='';S.picker=null;if(S.dg)S.dg=null;dgDrag=null;}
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
 const nextM=data.matches.filter(x=>!x.done&&x.date>=td).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))[0];
 const last=data.trainings.filter(x=>Object.keys(x.att).length&&x.date<=td).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
 const avg=last.length?Math.round(last.reduce((s,x)=>{const c=trAttCount(x);return s+(c.n?c.p*100/c.n:0);},0)/last.length):null;
 const out=data.players.filter(p=>p.status&&p.status!=='ok');
 const h=new Date().getHours();const sal=h<13?'Buongiorno':h<18?'Buon pomeriggio':'Buonasera';
 return `<h1>${sal}, Mister${t.coach?' '+esc(t.coach.split(' ')[0]):''}! 👋</h1>
<div class="card hero"><div class="tname">${esc(t.name)}</div><div class="meta"><span class="badge">${esc(t.category)}</span> &nbsp;Stagione ${esc(t.season)}</div>
<div class="stats"><div class="stat"><b>${data.players.length}</b><small>Giocatori</small></div><div class="stat"><b>${data.trainings.length}</b><small>Allenamenti</small></div><div class="stat"><b>${data.matches.length}</b><small>Partite</small></div><div class="stat"><b>${avg==null?'–':avg+'%'}</b><small>Presenze (ult. 5)</small></div></div></div>
<h2>Prossimi impegni</h2>
${nextT?`<div class="card click" data-action="openTraining" data-id="${nextT.id}"><div class="kicker">📋 Allenamento · ${esc(fmtD(nextT.date))}${nextT.time?' · ore '+esc(nextT.time):''}</div><div class="ctitle">${esc(nextT.title||'Allenamento')}</div><div class="mut">${nextT.items.length} esercizi · ${trDur(nextT)} min</div></div>`:`<div class="card mut">Nessun allenamento in programma. <button type="button" class="link" data-action="newTraining">Creane uno →</button></div>`}
${nextM?`<div class="card click" data-action="openMatch" data-id="${nextM.id}"><div class="kicker">🏟️ Partita · ${esc(fmtD(nextM.date))}${nextM.time?' · ore '+esc(nextM.time):''}${nextM.round?' · '+rnd(nextM):''}</div><div class="ctitle">${matchTitle(nextM)}</div><div class="mut">${esc(nextM.module)} · ${Object.keys(nextM.lineup).length} titolari scelti</div></div>`:`<div class="card mut">Nessuna partita in programma. <button type="button" class="link" data-action="newMatch">Aggiungila →</button></div>`}
${data.team.tc&&(data.team.tc.cl||data.team.tc.ri)?`<div class="card click" data-action="goCamp"><div class="kicker">🏆 Campionato</div><div class="ctitle">Classifica e risultati in tempo reale →</div></div>`:''}
<h2>Azioni rapide</h2>
<div class="quick"><button type="button" data-action="newTraining">📋<span>Nuovo allenamento</span></button><button type="button" data-action="newMatch">🏟️<span>Nuova partita</span></button><button type="button" data-action="newPlayer">👤<span>Nuovo giocatore</span></button><button type="button" data-action="teamTest">⏱️<span>Test di squadra</span></button></div>
${out.length?`<h2>Indisponibili</h2>`+out.map(p=>`<div class="player" data-action="openPlayer" data-id="${p.id}" role="button" tabindex="0"><div class="num ${ruolo(p.role).r}">${esc(p.number||'–')}</div><div class="pinfo"><div class="pname">${esc(pName(p))}</div><div class="prole">${esc(ruolo(p.role).n)}${backTxt(p)}</div></div><span class="st ${p.status}">${STATI[p.status]}</span></div>`).join(''):''}
<h2>Backup dati</h2><div class="card"><p class="mut" style="margin-top:0">I dati sono salvati solo su questo dispositivo. Esporta un backup ogni tanto per non perderli o per spostarli su un altro dispositivo.</p>
<div class="row wrap"><button type="button" class="btn sec" data-action="backupExp">📤 Esporta backup</button><button type="button" class="btn sec" data-action="backupImp">📥 Importa backup</button></div></div><h2>Aggiornamenti</h2><div class="card"><div class="row wrap"><button type="button" class="btn sec" data-action="checkUpd">🔄 Cerca aggiornamenti</button><button type="button" class="btn sec" data-action="forceUpd">🧹 Forza aggiornamento</button></div><p class="mut small" style="margin-bottom:0">“Forza aggiornamento” ricarica l'app dai file più recenti, senza toccare i tuoi dati.</p></div><p class="mut small center">PitchLab v4.5</p>`;}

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

/* ---------- ALLENAMENTI ---------- */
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

/* ---------- PARTITE ---------- */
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
/* immagini da condividere */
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
/* trascinamento giocatori e frecce */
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

/* ---------- PDF ALLENAMENTO ---------- */
function printTraining(t){const INT=['','Bassa','Media','Alta'],COL={A:'#F59E0B',C:'#16A34A',P:'#2563EB',D:'#64748B'};
 const toMin=s=>{const m=String(s||'').match(/^(\d{1,2}):(\d{2})/);return m?Number(m[1])*60+Number(m[2]):null;},hhmm=v=>pad(Math.floor(v/60)%24)+':'+pad(v%60);
 const st=toMin(t.time);let cum=0;const rows=[];const order=[];SECS.forEach(([k])=>t.items.filter(i=>i.sec===k).forEach(i=>order.push(i)));
 order.forEach(i=>{const e=getEx(i.ex),d=Number(i.dur)||0;rows.push({i,e,from:cum,to:cum+d,d});cum+=d;});
 const mats={};order.forEach(i=>{const e=getEx(i.ex);if(e&&e.mat)e.mat.split(',').forEach(s=>{s=s.trim();if(s&&s!=='Nessuno'){const k=s.toLowerCase();mats[k]=mats[k]||s.charAt(0).toUpperCase()+s.slice(1);}});});
 const pres=Object.values(t.att).filter(x=>x==='P').length;
 const sched=rows.map(r=>`<tr><td>${st!=null?hhmm(st+r.from)+' - '+hhmm(st+r.to):r.from+"' - "+r.to+"'"}</td><td><span class="pr-dot" style="background:${COL[r.i.sec]}"></span>${SECS.find(s=>s[0]===r.i.sec)[1]}</td><td>${esc(r.e?r.e.title:'Esercizio eliminato')}</td><td class="r">${r.d}</td></tr>`).join('');
 let body='';SECS.forEach(([k,l])=>{const R=rows.filter(r=>r.i.sec===k);R.forEach((r,idx)=>{const e=r.e;if(!e)return;const lines=esc(e.desc).split('\n');
  const part=name=>{const L=lines.map(x=>x.match(/^(Organizzazione|Svolgimento|Varianti|Regole|Preparazione):\s*(.*)$/)).filter(m=>m&&m[1]===name);return L.map(m=>`<p>${m[2]}</p>`).join('');};
  const free=lines.filter(x=>x&&!/^(Organizzazione|Svolgimento|Varianti|Regole|Preparazione):/.test(x)).map(x=>`<p>${x}</p>`).join('');
  const dg=getDiag(e);
  body+=`<div class="pr-blk"><div class="pr-sec" style="border-color:${COL[k]}"><span>${l} (${idx+1}/${R.length})</span><span class="pr-when">Inizio: ${r.from} minuti · Durata: ${r.d} minuti</span></div>
<div class="pr-title"><b>${esc(e.title)}</b><span>⏱ ${r.d} min · 👥 ${esc(e.players)} · ${INT[e.int]?'Intensità '+INT[e.int]:''}</span></div>
<div class="pr-cols"><div class="pr-left">${dg?DG.svg(dg,{id:'p'+r.i.uid}):`<div class="pr-nodg">Schema non disponibile</div>`}</div>
<div class="pr-right"><h4>Preparazione</h4><ul><li>Durata: ${r.d} minuti</li><li>Giocatori: ${esc(e.players)}</li>${e.mat?`<li>Materiale: ${esc(e.mat)}</li>`:''}${INT[e.int]?`<li>Intensità: ${INT[e.int]}</li>`:''}</ul>
${part('Organizzazione')?`<h4>Organizzazione</h4>${part('Organizzazione')}`:''}${part('Svolgimento')||free?`<h4>Descrizione</h4>${part('Svolgimento')}${free}`:''}${part('Regole')?`<h4>Regole</h4>${part('Regole')}`:''}${part('Varianti')?`<h4>Varianti</h4>${part('Varianti')}`:''}
${e.video?`<p class="pr-mat"><b>Video:</b> ${esc(e.video)}</p>`:''}<div class="pr-notes">Note del mister:</div></div></div></div>`;});});
 $('#printArea').innerHTML=`<div class="pr-top"><div><div class="pr-brand">Pitch<span>Lab</span></div><div class="pr-team">${esc(data.team.name)} · ${esc(data.team.category)}${data.team.coach?' · Mister '+esc(data.team.coach):''}</div></div><div class="pr-date">${esc(fmtD(t.date,true))}${t.time?'<br><b>ore '+esc(t.time)+'</b>':''}</div></div>
<h1 class="pr-h1">${esc(t.title)}</h1>${t.phase||t.goal?`<div class="pr-sub">${esc(t.phase)}${t.phase&&t.goal?' · ':''}${esc(t.goal)}</div>`:''}
<table class="pr-tab"><tr><th>Tempo</th><th>Fase</th><th>Titolo</th><th class="r">Min</th></tr>${sched}<tr class="tot"><td colspan="3" class="r">Durata totale</td><td class="r">${cum}</td></tr></table>
${pres?`<p class="pr-small">Giocatori presenti: <b>${pres}</b></p>`:''}
<div class="pr-band"><span>ALLENAMENTO PRINCIPALE</span><span>DURATA: ${cum} MINUTI</span></div>${body||'<p>Nessun esercizio inserito.</p>'}
${Object.keys(mats).length?`<div class="pr-box"><b>Materiale da preparare:</b> ${Object.values(mats).map(esc).join(', ')}</div>`:''}${t.notes?`<div class="pr-box"><b>Note:</b> ${esc(t.notes)}</div>`:''}
<div class="pr-foot">Creato con PitchLab</div>`;
 setTimeout(()=>{try{window.print();}catch(e){toast('Stampa non disponibile su questo dispositivo');}},80);}
/* ---------- SCHEMI ESERCIZI ---------- */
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

/* ---------- IMMAGINI (IndexedDB) ---------- */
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
/* ---------- PDF (generato in app, funziona anche da cellulare) ---------- */
const PW=1240,PH=1754,PM=64,FONT='-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif';
const SCOL={A:'#F59E0B',C:'#16A34A',P:'#2563EB',D:'#64748B'};
function loadImage(src){return new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=src;});}
function svgImage(d,id){let s=DG.svg(d,{id});s=s.replace('<svg ','<svg width="960" height="600" ');return loadImage('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s));}
function wrapT(x,txt,w){const out=[];String(txt||'').split('\n').forEach(par=>{const words=par.split(/\s+/).filter(Boolean);let line='';words.forEach(wd=>{const t=line?line+' '+wd:wd;if(x.measureText(t).width>w&&line){out.push(line);line=wd;}else line=t;});out.push(line);});return out;}
function rr(x,X,Y,W,H,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W,Y,r);x.closePath();}
function descParts(e){const P={org:[],svo:[],reg:[],var:[],free:[]};String(e.desc||'').split('\n').forEach(l=>{const m=l.match(/^(Organizzazione|Preparazione|Svolgimento|Regole|Varianti):\s*(.*)$/);if(!m){if(l.trim())P.free.push(l.trim());return;}const k={Organizzazione:'org',Preparazione:'org',Svolgimento:'svo',Regole:'reg',Varianti:'var'}[m[1]];P[k].push(m[2]);});return P;}
async function buildTrainingPDF(t){
 const INT=['','Bassa','Media','Alta'];const toMin=s=>{const m=String(s||'').match(/^(\d{1,2}):(\d{2})/);return m?Number(m[1])*60+Number(m[2]):null;},hhmm=v=>pad(Math.floor(v/60)%24)+':'+pad(v%60);
 const st=toMin(t.time);let cum=0;const rows=[];SECS.forEach(([k])=>t.items.filter(i=>i.sec===k).forEach(i=>{const e=getEx(i.ex),d=Number(i.dur)||0;rows.push({i,e,from:cum,to:cum+d,d});cum+=d;}));
 const when=r=>st!=null?hhmm(st+r.from)+' – '+hhmm(st+r.to):r.from+"' – "+r.to+"'";
 for(const r of rows){if(!r.e)continue;const im=exImg(r.e);r.vis=im?await loadImage(im):(getDiag(r.e)?await svgImage(getDiag(r.e),'p'+r.i.uid):null);}
 const pages=[];let c,x,y;
 const newPage=()=>{c=document.createElement('canvas');c.width=PW;c.height=PH;x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,PW,PH);pages.push(c);
  if(pages.length>1){x.fillStyle='#0F172A';x.fillRect(0,0,PW,70);x.font='800 30px '+FONT;x.fillStyle='#fff';x.textBaseline='middle';x.fillText('Pitch',PM,36);const w=x.measureText('Pitch').width;x.fillStyle='#A3E635';x.fillText('Lab',PM+w,36);
   x.font='600 20px '+FONT;x.fillStyle='#CBD5E1';x.textAlign='right';x.fillText((t.title||'Allenamento').slice(0,60)+' · '+fmtD(t.date),PW-PM,36);x.textAlign='left';y=100;}x.textBaseline='alphabetic';};
 newPage();
 /* intestazione */
 x.fillStyle='#0F172A';x.fillRect(0,0,PW,300);x.fillStyle='#16A34A';x.fillRect(0,300,PW,8);
 x.font='800 56px '+FONT;x.fillStyle='#fff';x.fillText('Pitch',PM,96);let w=x.measureText('Pitch').width;x.fillStyle='#A3E635';x.fillText('Lab',PM+w,96);
 x.font='500 22px '+FONT;x.fillStyle='#CBD5E1';x.fillText((data.team.name+' · '+data.team.category+(data.team.coach?' · Mister '+data.team.coach:'')).slice(0,80),PM,134);
 x.textAlign='right';x.font='500 24px '+FONT;x.fillStyle='#E2E8F0';const dl=fmtD(t.date,true);x.fillText(dl.charAt(0).toUpperCase()+dl.slice(1),PW-PM,70);if(t.time){x.font='800 44px '+FONT;x.fillStyle='#A3E635';x.fillText('ore '+t.time,PW-PM,120);}x.textAlign='left';
 x.font='800 46px '+FONT;x.fillStyle='#fff';wrapT(x,t.title||'Allenamento',PW-2*PM).slice(0,2).forEach((l,i)=>x.fillText(l,PM,212+i*52));
 const sub=[t.phase,t.goal].filter(Boolean).join(' · ');if(sub){x.font='500 22px '+FONT;x.fillStyle='#94A3B8';x.fillText(sub,PM,276);}
 /* box riassunto */
 const pres=Object.values(t.att).filter(v=>v==='P').length,ints=rows.filter(r=>r.e).map(r=>Number(r.e.int)||2),avgI=ints.length?ints.reduce((a,b)=>a+b,0)/ints.length:0;
 const boxes=[['DURATA',cum+' min'],['ESERCIZI',String(rows.length)],['PRESENTI',pres?String(pres):'—'],['INTENSITÀ',avgI?INT[Math.round(avgI)]:'—']];const bw=(PW-2*PM-3*18)/4;
 boxes.forEach((b,i)=>{const bx=PM+i*(bw+18);rr(x,bx,336,bw,92,14);x.fillStyle='#F1F5F9';x.fill();x.fillStyle='#64748B';x.font='700 16px '+FONT;x.fillText(b[0],bx+20,368);x.fillStyle='#0F172A';x.font='800 34px '+FONT;x.fillText(b[1],bx+20,412);});
 y=476;
 /* linea del tempo */
 x.fillStyle='#16A34A';x.font='800 20px '+FONT;x.fillText('LINEA DEL TEMPO',PM,y);y+=20;
 const tw=PW-2*PM,base=y+96;let tx=PM;
 if(cum>0)rows.forEach(r=>{const ww=Math.max(6,tw*r.d/cum-4),hh=[0,34,62,92][(r.e&&r.e.int)||2];rr(x,tx,base-hh,ww,hh,6);x.fillStyle=SCOL[r.i.sec];x.fill();tx+=tw*r.d/cum;});
 x.fillStyle='#CBD5E1';x.fillRect(PM,base+2,tw,3);
 x.font='600 15px '+FONT;x.fillStyle='#475569';tx=PM;let lastX=-99;rows.forEach(r=>{if(tx-lastX>70){x.fillText(st!=null?hhmm(st+r.from):r.from+"'",tx,base+24);lastX=tx;}tx+=cum?tw*r.d/cum:0;});
 x.textAlign='right';x.fillText(st!=null?hhmm(st+cum):cum+"'",PW-PM,base+24);x.textAlign='left';
 let lx=PM;SECS.forEach(([k,l])=>{if(!rows.some(r=>r.i.sec===k))return;x.fillStyle=SCOL[k];rr(x,lx,base+40,16,16,4);x.fill();x.fillStyle='#334155';x.font='600 16px '+FONT;x.fillText(l,lx+24,base+54);lx+=x.measureText(l).width+56;});
 x.fillStyle='#94A3B8';x.font='500 14px '+FONT;x.textAlign='right';x.fillText('altezza = intensità',PW-PM,base+54);x.textAlign='left';
 y=base+90;
 /* programma */
 x.fillStyle='#16A34A';x.font='800 20px '+FONT;x.fillText('PROGRAMMA',PM,y);y+=14;
 rows.forEach((r,i)=>{if(i%2===0){x.fillStyle='#F8FAFC';x.fillRect(PM,y,tw,40);}x.fillStyle=SCOL[r.i.sec];x.fillRect(PM,y,6,40);
  x.fillStyle='#0F172A';x.font='700 18px '+FONT;x.fillText(when(r),PM+20,y+27);x.fillStyle='#64748B';x.font='600 16px '+FONT;x.fillText(SECS.find(s=>s[0]===r.i.sec)[1],PM+210,y+27);
  x.fillStyle='#0F172A';x.font='600 18px '+FONT;let tt=r.e?r.e.title:'Esercizio eliminato';while(x.measureText(tt).width>tw-470&&tt.length>4)tt=tt.slice(0,-2);x.fillText(tt===(r.e?r.e.title:'Esercizio eliminato')?tt:tt+'…',PM+380,y+27);
  x.textAlign='right';x.font='800 18px '+FONT;x.fillText(r.d+"'",PW-PM-14,y+27);x.textAlign='left';y+=40;if(y>PH-120){newPage();}});
 y+=30;
 /* schede esercizi */
 const secCount={};rows.forEach(r=>{secCount[r.i.sec]=(secCount[r.i.sec]||0)+1;});const secIdx={};
 rows.forEach((r,n)=>{const e=r.e;if(!e)return;secIdx[r.i.sec]=(secIdx[r.i.sec]||0)+1;
  const LW=520,RX=PM+LW+36,RW=PW-PM-RX-20;const P=descParts(e);const blocks=[];
  if(P.org.length)blocks.push(['ORGANIZZAZIONE',P.org.join('\n')]);if(P.svo.length||P.free.length)blocks.push(['SVOLGIMENTO',P.svo.concat(P.free).join('\n')]);if(P.reg.length)blocks.push(['REGOLE',P.reg.join('\n')]);if(P.var.length)blocks.push(['VARIANTI',P.var.join('\n')]);
  x.font='400 19px '+FONT;let lines=[];blocks.forEach(b=>{lines.push({h:b[0]});wrapT(x,b[1],RW).forEach(l=>lines.push({t:l}));lines.push({gap:1});});
  const textH=lines.reduce((s,l)=>s+(l.h?30:l.gap?10:27),0);
  x.font='500 17px '+FONT;const matL=e.mat?wrapT(x,'Materiale: '+e.mat,LW-40):[];
  const visH=r.vis?Math.round(LW*(r.vis.height/r.vis.width||0.625)):0;const leftH=(r.vis?Math.min(visH,420):150)+20+3*30+matL.length*24;
  let bodyH=Math.max(leftH,textH+70)+30;const maxBody=PH-200-96;if(bodyH>maxBody){const keep=Math.floor((maxBody-100)/27);lines=lines.slice(0,keep);lines.push({t:'…'});bodyH=maxBody;}
  const cardH=96+bodyH;if(y+cardH>PH-80)newPage();
  const X0=PM,Y0=y,col=SCOL[r.i.sec];
  rr(x,X0,Y0,tw,cardH,18);x.fillStyle='#fff';x.fill();x.strokeStyle='#E2E8F0';x.lineWidth=2;x.stroke();
  x.save();rr(x,X0,Y0,tw,84,18);x.clip();x.fillStyle=col;x.fillRect(X0,Y0,tw,84);x.restore();x.fillStyle=col;x.fillRect(X0,Y0+60,tw,24);
  x.beginPath();x.arc(X0+46,Y0+42,24,0,Math.PI*2);x.fillStyle='#fff';x.fill();x.fillStyle=col;x.font='800 24px '+FONT;x.textAlign='center';x.fillText(String(n+1),X0+46,Y0+51);x.textAlign='left';
  x.fillStyle='rgba(255,255,255,.85)';x.font='700 15px '+FONT;x.fillText((SECS.find(s=>s[0]===r.i.sec)[1]+' '+secIdx[r.i.sec]+'/'+secCount[r.i.sec]+'  ·  '+when(r)).toUpperCase(),X0+86,Y0+32);
  x.fillStyle='#fff';x.font='800 27px '+FONT;let ttl=e.title;while(x.measureText(ttl).width>tw-260&&ttl.length>4)ttl=ttl.slice(0,-2);x.fillText(ttl===e.title?ttl:ttl+'…',X0+86,Y0+66);
  x.textAlign='right';x.font='800 40px '+FONT;x.fillText(r.d+"'",X0+tw-26,Y0+60);x.textAlign='left';
  let ly=Y0+104;
  if(r.vis){const vh=Math.min(visH,420),vw=Math.round(vh*(r.vis.width/r.vis.height));x.save();rr(x,X0+20,ly,vw,vh,12);x.clip();x.drawImage(r.vis,X0+20,ly,vw,vh);x.restore();ly+=vh+20;}
  else{rr(x,X0+20,ly,LW,130,12);x.strokeStyle='#CBD5E1';x.setLineDash([8,6]);x.stroke();x.setLineDash([]);x.fillStyle='#94A3B8';x.font='500 18px '+FONT;x.textAlign='center';x.fillText('Schema non disponibile',X0+20+LW/2,ly+72);x.textAlign='left';ly+=150;}
  const kv=(k,v)=>{x.fillStyle='#64748B';x.font='700 15px '+FONT;x.fillText(k,X0+24,ly+18);x.fillStyle='#0F172A';x.font='600 19px '+FONT;x.fillText(v,X0+150,ly+18);ly+=30;};
  kv('GIOCATORI',String(e.players||'—'));kv('DURATA',r.d+' minuti');x.fillStyle='#64748B';x.font='700 15px '+FONT;x.fillText('INTENSITÀ',X0+24,ly+18);
  for(let k=1;k<=3;k++){x.beginPath();x.arc(X0+158+(k-1)*26,ly+12,9,0,Math.PI*2);x.fillStyle=k<=(Number(e.int)||0)?col:'#E2E8F0';x.fill();}x.fillStyle='#0F172A';x.font='600 19px '+FONT;x.fillText(INT[e.int]||'',X0+238,ly+18);ly+=34;
  x.fillStyle='#475569';x.font='500 17px '+FONT;matL.forEach(l=>{x.fillText(l,X0+24,ly+14);ly+=24;});
  let ry=Y0+116;lines.forEach(l=>{if(l.h){x.fillStyle=col;x.fillRect(RX,ry-14,4,18);x.fillStyle='#0F172A';x.font='800 16px '+FONT;x.fillText(l.h,RX+12,ry);ry+=30;}else if(l.gap){ry+=10;}else{x.fillStyle='#1E293B';x.font='400 19px '+FONT;x.fillText(l.t,RX,ry);ry+=27;}});
  const ny=Y0+cardH-46;x.strokeStyle='#CBD5E1';x.lineWidth=1.5;x.setLineDash([4,6]);x.beginPath();x.moveTo(RX,ny+18);x.lineTo(X0+tw-24,ny+18);x.stroke();x.setLineDash([]);x.fillStyle='#94A3B8';x.font='600 14px '+FONT;x.fillText('NOTE DEL MISTER',RX,ny+6);
  y+=cardH+24;});
 /* materiale e note */
 const mats={};rows.forEach(r=>{const e=r.e;if(e&&e.mat)e.mat.split(',').forEach(s=>{s=s.trim();if(s&&s!=='Nessuno'){const k=s.toLowerCase();mats[k]=mats[k]||s.charAt(0).toUpperCase()+s.slice(1);}});});
 const fin=[];if(Object.keys(mats).length)fin.push(['MATERIALE DA PREPARARE',Object.values(mats).join(', ')]);if(t.notes)fin.push(['NOTE',t.notes]);
 fin.forEach(([h,v])=>{x.font='500 19px '+FONT;const L=wrapT(x,v,tw-48);const bh=60+L.length*27;if(y+bh>PH-80)newPage();rr(x,PM,y,tw,bh,14);x.fillStyle='#F0FDF4';x.fill();x.strokeStyle='#86EFAC';x.lineWidth=2;x.stroke();
  x.fillStyle='#15803D';x.font='800 16px '+FONT;x.fillText(h,PM+24,y+34);x.fillStyle='#14532D';x.font='500 19px '+FONT;L.forEach((l,i)=>x.fillText(l,PM+24,y+64+i*27));y+=bh+18;});
 /* piè di pagina */
 pages.forEach((cv,i)=>{const g=cv.getContext('2d');g.fillStyle='#94A3B8';g.font='500 15px '+FONT;g.textBaseline='alphabetic';g.fillText('Creato con PitchLab · '+data.team.name,PM,PH-30);g.textAlign='right';g.fillText('Pagina '+(i+1)+' di '+pages.length,PW-PM,PH-30);g.textAlign='left';});
 return pdfFromCanvases(pages);}
function pdfFromCanvases(cs){const enc=new TextEncoder(),parts=[];let len=0;const off=[];
 const add=b=>{if(typeof b==='string')b=enc.encode(b);parts.push(b);len+=b.length;};
 const obj=(n,body)=>{off[n]=len;add(n+' 0 obj\n');body.forEach(add);add('\nendobj\n');};
 add('%PDF-1.4\n');add(new Uint8Array([37,226,227,207,211,10]));
 const n=cs.length,kids=[];for(let i=0;i<n;i++)kids.push((3+i*3)+' 0 R');
 obj(1,['<< /Type /Catalog /Pages 2 0 R >>']);obj(2,['<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+n+' >>']);
 cs.forEach((c,i)=>{const b64=c.toDataURL('image/jpeg',0.86).split(',')[1],bin=atob(b64),jb=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)jb[k]=bin.charCodeAt(k);
  const p=3+i*3,cn='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';
  obj(p,['<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 '+(p+2)+' 0 R >> >> /Contents '+(p+1)+' 0 R >>']);
  obj(p+1,['<< /Length '+cn.length+' >>\nstream\n'+cn+'\nendstream']);
  obj(p+2,['<< /Type /XObject /Subtype /Image /Width '+c.width+' /Height '+c.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jb.length+' >>\nstream\n',jb,'\nendstream']);});
 const total=3+n*3,xo=len;let xr='xref\n0 '+total+'\n0000000000 65535 f \n';for(let i=1;i<total;i++)xr+=String(off[i]).padStart(10,'0')+' 00000 n \n';
 add(xr+'trailer\n<< /Size '+total+' /Root 1 0 R >>\nstartxref\n'+xo+'\n%%EOF');return new Blob(parts,{type:'application/pdf'});}
let lastPdf=null;
async function pdfTraining(t){toast('Creo il PDF…');try{const blob=await buildTrainingPDF(t);const name='Allenamento_'+(t.date||today())+'_'+fileSafe(t.title).slice(0,30)+'.pdf';
 if(lastPdf)URL.revokeObjectURL(lastPdf.url);lastPdf={blob,name,url:URL.createObjectURL(blob)};window.__PL_lastPdf=lastPdf;
 const canSh=!!(navigator.canShare&&navigator.canShare({files:[new File([blob],name,{type:'application/pdf'})]}));
 openSheet(head('📄 PDF pronto')+`<p class="mut" style="margin-top:0">${esc(name)} · ${Math.max(1,Math.round(blob.size/1024))} KB</p>${canSh?`<button type="button" class="btn full" data-action="pdfShare">📤 Condividi o salva</button><p class="mut small">Da qui puoi mandarlo su WhatsApp, salvarlo in File o stamparlo.</p>`:''}
<button type="button" class="btn ${canSh?'sec ':''}full" data-action="pdfDown" style="margin-top:10px">⬇️ Scarica</button><button type="button" class="btn sec full" data-action="pdfOpen" style="margin-top:10px">👁️ Apri</button>`);}
 catch(err){console.error(err);toast('Errore nella creazione del PDF');}}
function pdfDown(){if(!lastPdf)return;const a=document.createElement('a');a.href=lastPdf.url;a.download=lastPdf.name;document.body.appendChild(a);a.click();a.remove();toast('PDF scaricato');}
async function pdfShare(){if(!lastPdf)return;const f=new File([lastPdf.blob],lastPdf.name,{type:'application/pdf'});try{await navigator.share({files:[f],title:lastPdf.name});}catch(e){if(!e||e.name!=='AbortError')pdfDown();}}
/* ---------- IMPORTA ALLENAMENTO DA PDF ---------- */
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

/* ---------- CAMPIONATO (Tuttocampo) ---------- */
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

/* ---------- AGGIORNAMENTI ---------- */
let swReg=null;
function checkUpd(){if(!('serviceWorker' in navigator)){toast('Aggiornamenti automatici non supportati');return;}toast('Cerco aggiornamenti…');
 navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{}).then(()=>setTimeout(()=>{if(!$('#updBar'))toast('Hai già l\'ultima versione ✅');},3000));}
function forceUpd(){if(!confirm('Ricaricare l\'app dai file più recenti? I tuoi dati restano salvati.'))return;
 const p1=window.caches?caches.keys().then(k=>Promise.all(k.filter(x=>/^pitchlab/.test(x)).map(x=>caches.delete(x)))):Promise.resolve();
 const base=new URL('./',location.href).href;const p2=('serviceWorker' in navigator)?navigator.serviceWorker.getRegistrations().then(rs=>Promise.all(rs.filter(r=>r.scope===base).map(r=>r.unregister()))):Promise.resolve();
 Promise.all([p1,p2]).catch(()=>{}).then(()=>{location.replace(location.pathname+'?v='+Date.now());});}

/* ---------- BACKUP ---------- */
function backupExp(){const imgs={};data.exercises.forEach(e=>{if(e.img&&IMG[e.img])imgs[e.img]=IMG[e.img];});const b=new Blob([JSON.stringify(Object.assign({},data,{imgs}),null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='PitchLab_backup_'+today()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);toast('Backup esportato');}
function backupImp(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.addEventListener('change',()=>{const f=i.files&&i.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||typeof d!=='object'||!('players' in d))throw new Error();if(data.team&&!confirm('Il backup sostituirà tutti i dati attuali. Continuare?'))return;if(d.imgs&&typeof d.imgs==='object')Object.keys(d.imgs).forEach(k=>{if(/^data:image\//.test(d.imgs[k]))IDB.put(k,d.imgs[k]);});data=norm(d);save();S.page=null;S.tab='home';render();toast('Backup importato ✅');}catch(e){toast('File di backup non valido');}};r.readAsText(f);});i.click();}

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
 case 'delEx':{const used=data.trainings.some(t=>t.items.some(i=>i.ex===id));if(confirm(used?'Questo esercizio è usato in alcuni allenamenti. Eliminarlo comunque?':'Eliminare questo esercizio?')){{const ex=data.exercises.find(x=>x.id===id);if(ex&&ex.img)IDB.del(ex.img);}data.exercises=data.exercises.filter(x=>x.id!==id);save();closeSheet();render();toast('Esercizio eliminato');}break;}
 case 'dupEx':{const e=getEx(id);const n=Object.assign({},e,{id:'m'+uid(),title:e.title+' (mio)',mine:true,diagram:getDiag(e)?JSON.parse(JSON.stringify(getDiag(e))):null});if(e.img&&IMG[e.img]){n.img='im'+uid();IDB.put(n.img,IMG[e.img]);}else delete n.img;data.exercises.unshift(n);save();exForm(n);toast('Copiato nei Miei ⭐');break;}
 case 'mWhen':S.mWhen=v;render();break;
 case 'newMatch':matchForm(null);break;
 case 'editMatch':matchForm(data.matches.find(x=>x.id===id));break;
 case 'saveMatch':{const opp=$('#mOpp').value.trim(),d=$('#mDate').value;if(!opp||!d){$('#err').textContent='Inserisci avversario e data.';return;}
  const o={opp,date:d,time:$('#mTime').value,home:$('#mHome').value==='1',comp:$('#mComp').value.trim(),round:$('#mRound').value.trim(),dur:parseInt($('#mDur').value,10)||defaultDur()};
  if(id){Object.assign(data.matches.find(x=>x.id===id),o);save();closeSheet();render();toast('Partita aggiornata');}
  else{const m=normMatch(Object.assign({id:uid(),module:defaultFormat(),oppModule:defaultFormat(),gf:'',ga:'',notes:'',done:false},o));data.matches.push(m);save();closeSheet();S.tab='partita';openPage('match',m.id,'form');toast('Partita creata ✅');}break;}
 case 'delMatch':if(confirm('Eliminare questa partita?')){data.matches=data.matches.filter(x=>x.id!==id);save();closeSheet();back();toast('Partita eliminata');}break;
 case 'openMatch':closeSheet();S.tab='partita';openPage('match',id,'form');break;
 case 'setSlot':{const m=curMatch();if(!m)break;Object.keys(m.lineup).forEach(k=>{if(pid&&m.lineup[k]===pid)delete m.lineup[k];});if(pid){m.lineup[v]=pid;m.bench=m.bench.filter(b=>b!==pid);}else delete m.lineup[v];save();closeSheet();render();break;}
 case 'bench':{const m=curMatch();m.bench=m.bench.includes(pid)?m.bench.filter(b=>b!==pid):m.bench.concat(pid);save();render();break;}
 case 'clearLineup':{const m=curMatch();if(confirm('Togliere tutti i giocatori dal campo e dalla panchina?')){m.lineup={};m.bench=[];m.nums={};save();render();}break;}
 case 'shareLineup':shareLineup();break;
 case 'shareTat':shareTat();break;
 case 'numsSheet':numsSheet();break;
 case 'autoNums':document.querySelectorAll('.numv').forEach((inp,i)=>{inp.value=String(i+1);});break;
 case 'saveNums':{const m=curMatch();const seen={};let dup='';document.querySelectorAll('.numv').forEach(i=>{const x=i.value.trim();if(x){if(seen[x])dup=x;seen[x]=1;}});
  if(dup){$('#err').textContent='Il numero '+dup+' è usato due volte.';return;}
  document.querySelectorAll('.numv').forEach(i=>{const n=parseInt(i.value,10);if(isNaN(n))delete m.nums[i.dataset.pid];else m.nums[i.dataset.pid]=String(Math.min(Math.max(n,1),99));});save();closeSheet();render();toast('Numeri salvati');break;}
 case 'resetUs':{const m=curMatch();if(confirm('Riportare i giocatori nelle posizioni del modulo?')){m.lay.base.us={};save();render();}break;}
 case 'resetOp':{const m=curMatch();if(confirm('Riportare gli avversari nelle posizioni del modulo?')){m.lay.base.op={};save();render();}break;}
 case 'saveOpp':{const m=curMatch();const n=$('#oN').value.trim(),nm=$('#oName').value.trim();if(n||nm)m.oppNames[v]={n,name:nm};else delete m.oppNames[v];save();closeSheet();render();break;}
 case 'phase':S.phase=v;render();break;
 case 'tool':S.tool=v;render();break;
 case 'arrC':S.arrC=Number(v)||0;render();break;
 case 'arrD':S.arrD=Number(v)||0;render();break;
 case 'showOpp':S.showOpp=!S.showOpp;render();break;
 case 'undoArrow':{const m=curMatch();m.arrows[S.phase].pop();save();render();break;}
 case 'clearArrows':{const m=curMatch();if(confirm('Cancellare tutte le frecce di questa fase?')){m.arrows[S.phase]=[];save();render();}break;}
 case 'resetPhase':{const m=curMatch();if(S.phase==='base'){if(confirm('Riportare entrambe le squadre nelle posizioni del modulo?')){m.lay.base={us:{},op:{}};save();render();}}else if(confirm('Ripartire dalle posizioni della fase Base?')){m.lay[S.phase]={us:{},op:{}};save();render();}break;}
 case 'addSub':subSheet();break;
 case 'saveSub':{const m=curMatch(),mn=parseMin($('#sMin').value,m);if(mn==null){$('#err').textContent='Inserisci un minuto valido.';return;}m.subs.push({id:uid(),out:$('#sOut').value,in:$('#sIn').value,min:mn});save();closeSheet();render();toast('Sostituzione registrata');break;}
 case 'delSub':{const m=curMatch();m.subs=m.subs.filter(x=>x.id!==id);save();render();break;}
 case 'addGoal':goalSheet();break;
 case 'saveGoal':{const m=curMatch(),mn=parseMin($('#eMin').value,m);if(mn==null){$('#err').textContent='Inserisci un minuto valido.';return;}const sc=$('#eP').value,as=$('#eA').value;if(as&&as===sc){$('#err').textContent='Marcatore e assist devono essere diversi.';return;}
  m.events.push({id:uid(),type:'G',pid:sc,assist:as,min:mn});const g=m.events.filter(e=>e.type==='G').length;if((Number(m.gf)||0)<g)m.gf=String(g);save();closeSheet();render();toast('Gol registrato ⚽');break;}
 case 'addCard':cardSheet();break;
 case 'saveCard':{const m=curMatch(),mn=parseMin($('#eMin').value,m);if(mn==null){$('#err').textContent='Inserisci un minuto valido.';return;}const pp=$('#eP').value,ty=$('#eT').value;m.events.push({id:uid(),type:ty,pid:pp,min:mn});save();closeSheet();
  if(ty==='R'){const p=getP(pp);if(p&&confirm(pName(p)+' è stato espulso. Segnarlo come squalificato nella rosa?')){p.status='sq';p.reason='Espulsione vs '+m.opp;p.back='';save();toast('Inserisci la data di rientro nella sua scheda');}}render();break;}
 case 'delEvent':{const m=curMatch();m.events=m.events.filter(x=>x.id!==id);save();render();break;}
 case 'endMatch':endSheet();break;
 case 'saveEnd':{const m=curMatch(),gf=$('#enGf').value.trim(),ga=$('#enGa').value.trim();if(gf===''||ga===''||isNaN(parseInt(gf,10))||isNaN(parseInt(ga,10))){$('#err').textContent='Inserisci il risultato finale.';return;}
  m.gf=String(Math.max(0,parseInt(gf,10)));m.ga=String(Math.max(0,parseInt(ga,10)));m.round=$('#enRound').value.trim();m.done=true;save();closeSheet();render();toast('Partita archiviata 🏁');break;}
 case 'reopen':{const m=curMatch();m.done=false;save();render();toast('Partita riaperta');break;}
 case 'printTraining':{const t=T();if(t)pdfTraining(t);break;}
 case 'pdfShare':pdfShare();break;
 case 'pdfDown':pdfDown();break;
 case 'pdfOpen':if(lastPdf){const w=window.open(lastPdf.url,'_blank');if(!w)pdfDown();}break;
 case 'imgPick':pickImage(id);break;
 case 'imgDel':{const e=data.exercises.find(x=>x.id===id);if(e&&e.img&&confirm('Rimuovere l\'immagine?')){IDB.del(e.img);delete e.img;save();closeSheet();render();exDetail(id);}break;}
 case 'importPdf':importPdfStart();break;
 case 'impCrop':impCrop(Number(v));break;
 case 'cropPre':{const c=S.crop.c;Object.assign(c,v==='l'?{x:0,y:0,w:.5,h:1}:v==='r'?{x:.5,y:0,w:.5,h:1}:{x:0,y:0,w:1,h:1});cropDraw();break;}
 case 'cropOk':{const i=S.crop.i;IMP.blocks[i].crop=S.crop.c;IMP.blocks[i].useImg=true;S.crop=null;impReview();setTimeout(()=>{const im=$('#impImg'+i);if(im)im.scrollIntoView({block:'center'});},50);break;}
 case 'impCreate':impCreate();break;
 case 'dgEdit':dgOpen(id);break;
 case 'dgTool':S.dg.tool=v;document.querySelectorAll('#dgT .chip').forEach(b=>b.classList.toggle('on',b.dataset.v===v));$('#dgH').textContent=DHINT[v]||'Tocca il campo per aggiungere l\'elemento.';break;
 case 'dgField':dgSnap();S.dg.d.f=v;document.querySelectorAll('#dgF button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));dgRefresh();break;
 case 'dgUndo':{const h=S.dg.hist.pop();if(h){S.dg.d=JSON.parse(h);dgRefresh();}else toast('Niente da annullare');break;}
 case 'dgClear':if(S.dg.d.items.length&&confirm('Cancellare tutto lo schema?')){dgSnap();S.dg.d.items=[];dgRefresh();}break;
 case 'dgSave':{const e=data.exercises.find(x=>x.id===S.dg.eid);if(e){e.diagram=S.dg.d.items.length?S.dg.d:null;save();}const id2=S.dg.eid;S.dg=null;closeSheet();render();exDetail(id2);toast('Schema salvato ✅');break;}
 case 'goCamp':S.tab='partita';S.page=null;S.mWhen='camp';render();window.scrollTo(0,0);break;
 case 'tcV':S.tcV=v;render();break;
 case 'tcSetup':tcSheet();break;
 case 'tcSave':{const out={};let bad='';TCW.forEach(([k,l])=>{const r=tcParse($('#tc_'+k).value);if(!r.ok)bad=l;else if(r.val)out[k]=r.val;});
  if(bad){$('#err').textContent='Il codice di '+bad+' non sembra un widget di Tuttocampo. Copia la riga che inizia con <iframe.';return;}
  data.team.tc=out;save();closeSheet();S.mWhen='camp';render();toast(Object.keys(out).length?'Tuttocampo collegato ✅':'Collegamento rimosso');break;}
 case 'checkUpd':checkUpd();break;
 case 'forceUpd':forceUpd();break;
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
 if(c.indexOf('imp')===0&&IMP){const b=IMP.blocks[Number(t.dataset.i)];if(!b)return;if(c==='imp'){b[t.dataset.f]=t.dataset.f==='dur'?Math.min(240,Math.max(1,parseInt(t.value,10)||15)):t.value;}else if(c==='impOn'){b.on=t.checked;const card=t.closest('.imp');if(card)card.classList.toggle('off',!t.checked);}else if(c==='impImgOn')b.useImg=t.checked;else if(c==='impLib')b.lib=t.checked;return;}
 if(c==='attr'){const p=getP(pg.id);p.attrs[t.dataset.k]=Number(t.value)||0;save();const r=document.querySelector('.radar');if(r)r.outerHTML=radar(p.attrs);}
 else if(c==='tplF'){S.tplPhase=$('#tplPhase').value;S.tplGoal=$('#tplGoal').value;$('#tplList').innerHTML=tplItems();}
 else if(c==='pk'){const l=$('#pkList');if(l)l.innerHTML=pkItems();}
 else if(c==='itemDur'){const tr=data.trainings.find(x=>x.id===pg.id);const it=tr.items.find(x=>x.uid===t.dataset.uid);let n=parseInt(t.value,10);if(isNaN(n)||n<0)n=0;if(n>240)n=240;it.dur=n;save();render();}
 else if(c==='trNotes'){const tr=data.trainings.find(x=>x.id===pg.id);tr.notes=t.value;save();toast('Note salvate');}
 else if(c==='fb'){const tr=data.trainings.find(x=>x.id===pg.id);const f=tr.fb[t.dataset.pid]||(tr.fb[t.dataset.pid]={});f[t.dataset.f]=t.value.trim();if(!Object.values(f).some(Boolean))delete tr.fb[t.dataset.pid];save();toast('Salvato');}
 else if(c==='module'){const m=curMatch();const n=(MODS[t.value]||[]).length;Object.keys(m.lineup).forEach(k=>{if(Number(k)>=n){m.bench.includes(m.lineup[k])||m.bench.push(m.lineup[k]);delete m.lineup[k];}});m.module=t.value;PHASES.forEach(([k])=>{m.lay[k].us={};});save();render();}
 else if(c==='oppModule'){const m=curMatch();m.oppModule=t.value;PHASES.forEach(([k])=>{m.lay[k].op={};});save();render();}
 else if(c==='score'){const m=curMatch();let n=parseInt(t.value,10);m[t.dataset.f]=isNaN(n)||n<0?'':String(Math.min(n,99));save();}
 else if(c==='dur'){const m=curMatch();let n=parseInt(t.value,10);m.dur=isNaN(n)||n<10?defaultDur():Math.min(n,130);save();render();}
 else if(c==='round'){const m=curMatch();m.round=t.value.trim();save();}
 else if(c==='mNotes'){const m=curMatch();m.notes=t.value;save();toast('Note salvate');}
 else if(c==='oppNotes'){const m=curMatch();m.oppNotes=t.value;save();toast('Note salvate');}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.classList.contains('hidden')){closeSheet();render();}
 if((e.key==='Enter'||e.key===' ')&&e.target.matches('.player[role=button],.click')){e.preventDefault();e.target.click();}});

render();loadImgs();
window.addEventListener('afterprint',()=>{const pa=$('#printArea');if(pa)pa.innerHTML='';});
function showUpdate(){if($('#updBar'))return;const b=document.createElement('div');b.id='updBar';b.className='upd';b.innerHTML='🎉 Nuova versione di PitchLab disponibile <button type="button" class="btn sm" id="updBtn">Aggiorna</button>';document.body.appendChild(b);$('#updBtn').addEventListener('click',()=>location.reload());}
if('serviceWorker' in navigator){window.addEventListener('load',()=>{let had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)showUpdate();had=true;});
 navigator.serviceWorker.register('./sw.js').then(r=>{if(r&&r.update)r.update();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&r.update)r.update();});}).catch(()=>{});});}
window.__PL={get data(){return data;},S};
})();
