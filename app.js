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
const ruolo=c=>RUOLI.find(x=>x.c===c)||RUOLI[0];

let data=load(); let tab='rosa'; let filtro='TUTTI'; let cerca='';
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&typeof d==='object')return {team:d.team||null,players:Array.isArray(d.players)?d.players:[]};}catch(e){}return {team:null,players:[]};}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));}catch(e){toast('Errore nel salvataggio');}}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const $=s=>document.querySelector(s);
const view=$('#view'), sheet=$('#sheet'), sheetBox=$('#sheetBox');

function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),1800);}
function age(b){if(!b)return '';const d=new Date(b);if(isNaN(d))return '';const n=new Date();let a=n.getFullYear()-d.getFullYear();if(n<new Date(n.getFullYear(),d.getMonth(),d.getDate()))a--;return a>=0&&a<100?a+' anni':'';}

function render(){
  document.querySelectorAll('#tabbar button').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
  $('#topTeam').textContent=data.team?data.team.name+' · '+data.team.category:'';
  if(!data.team){view.innerHTML=welcome();return;}
  if(tab==='rosa')view.innerHTML=rosa();
  else view.innerHTML=soon(tab);
  window.scrollTo(0,0);
}
function welcome(){return `<div class="welcome"><img src="logo.svg" alt="PitchLab"><h1>Benvenuto, Mister!</h1><p>Iniziamo creando la tua squadra.</p></div>
<div class="card">${teamFields({})}<div class="err" id="err"></div><button type="button" class="btn full" data-action="saveTeam" style="margin-top:14px">Crea squadra ⚽</button></div>`;}
function teamFields(t){
  const y=new Date().getFullYear(), m=new Date().getMonth(), s0=m>=6?y:y-1, def=t.season||(s0+'/'+String(s0+1).slice(2));
  return `<label for="tName">Nome squadra *</label><input id="tName" maxlength="40" placeholder="Es. ASD Pisa Calcio" value="${esc(t.name)}">
<label for="tCat">Categoria *</label><select id="tCat"><option value="">— Scegli la categoria —</option>${CATEGORIE.map(c=>`<option ${t.category===c?'selected':''}>${esc(c)}</option>`).join('')}</select>
<div class="grid2"><div><label for="tSeason">Stagione</label><input id="tSeason" maxlength="12" value="${esc(def)}"></div>
<div><label for="tCoach">Allenatore</label><input id="tCoach" maxlength="40" placeholder="Il tuo nome" value="${esc(t.coach)}"></div></div>`;}

function rosa(){
  const t=data.team, P=data.players;
  const cnt=r=>P.filter(p=>ruolo(p.role).r===r).length;
  const disp=P.filter(p=>p.status==='ok').length;
  let html=`<div class="card hero"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><div class="tname">${esc(t.name)}</div>
<div class="meta"><span class="badge">${esc(t.category)}</span> &nbsp;Stagione ${esc(t.season)}${t.coach?' · Mister '+esc(t.coach):''}</div></div>
<button type="button" class="btn sec sm" data-action="editTeam">✏️ Modifica</button></div>
<div class="stats"><div class="stat"><b>${P.length}</b><small>Giocatori</small></div><div class="stat"><b>${disp}</b><small>Disponibili</small></div><div class="stat"><b>${P.filter(p=>p.status==='inf').length}</b><small>Infortunati</small></div><div class="stat"><b>${P.filter(p=>p.status==='sq').length}</b><small>Squalificati</small></div></div></div>`;
  if(!P.length) return html+`<div class="empty"><div class="big">👥</div><p>Nessun giocatore in rosa.<br>Aggiungi il primo con il pulsante qui sotto.</p></div><button type="button" class="fab" data-action="newPlayer">+ Giocatore</button>`;
  html+=`<input id="cerca" placeholder="🔍 Cerca giocatore…" value="${esc(cerca)}" style="margin-bottom:10px"><div class="chips">`+
   [['TUTTI','Tutti ('+P.length+')'],['POR','Portieri ('+cnt('POR')+')'],['DIF','Difensori ('+cnt('DIF')+')'],['CEN','Centrocampisti ('+cnt('CEN')+')'],['ATT','Attaccanti ('+cnt('ATT')+')']]
   .map(([k,l])=>`<button type="button" class="chip ${filtro===k?'on':''}" data-action="filtro" data-v="${k}">${l}</button>`).join('')+`</div><div id="lista">${lista()}</div>`;
  return html+`<button type="button" class="fab" data-action="newPlayer">+ Giocatore</button>`;
}
function lista(){
  const q=cerca.trim().toLowerCase();
  let out='';
  ['POR','DIF','CEN','ATT'].forEach(r=>{
    if(filtro!=='TUTTI'&&filtro!==r)return;
    const L=data.players.filter(p=>ruolo(p.role).r===r&&(!q||(p.name+' '+p.surname).toLowerCase().includes(q)||String(p.number)===q))
      .sort((a,b)=>(Number(a.number)||999)-(Number(b.number)||999));
    if(!L.length)return;
    out+=`<h2>${REPARTI[r]}</h2>`+L.map(p=>{const rr=ruolo(p.role);const alt=(p.alt||[]).map(c=>ruolo(c).c).join(', ');
      return `<div class="player" data-action="openPlayer" data-id="${p.id}" role="button" tabindex="0"><div class="num ${rr.r}">${esc(p.number||'–')}</div>
<div class="pinfo"><div class="pname">${esc(p.name)} ${esc(p.surname)}</div><div class="prole">${esc(rr.n)}${alt?' · prova: '+esc(alt):''}${p.foot?' · '+esc(p.foot):''}${age(p.birth)?' · '+age(p.birth):''}</div></div>
<span class="st ${p.status||'ok'}">${STATI[p.status||'ok']}</span></div>`;}).join('');
  });
  return out||`<div class="empty"><p>Nessun giocatore trovato.</p></div>`;
}
function soon(t){const m={home:['🏠','Home','Il riepilogo di squadra, prossimo allenamento e prossima partita.'],allenamenti:['📋','Allenamenti','Creazione sedute: pronte, personalizzate o ibride.'],esercizi:['📚','Esercizi','La libreria esercizi e i tuoi esercizi “Miei”.'],partita:['🏟️','Partita','Formazione, convocati e modulo in campo.']}[t];
  return `<div class="soon"><div class="big">${m[0]}</div><h1>${m[1]}</h1><p>${m[2]}</p><span class="badge g">In arrivo nel prossimo passo</span></div>`;}

function openSheet(h){sheetBox.innerHTML=h;sheet.classList.remove('hidden');document.body.style.overflow='hidden';}
function closeSheet(){sheet.classList.add('hidden');sheetBox.innerHTML='';document.body.style.overflow='';}

function playerForm(p){
  const isNew=!p; p=p||{status:'ok',role:'',alt:[],foot:'Destro'};
  const opt=RUOLI.map(r=>`<option value="${r.c}" ${p.role===r.c?'selected':''}>${r.c} – ${esc(r.n)}</option>`).join('');
  openSheet(`<div class="sheet-head"><h3>${isNew?'Nuovo giocatore':'Scheda giocatore'}</h3><button type="button" class="x" data-action="close" aria-label="Chiudi">✕</button></div>
<div class="grid2"><div><label for="pName">Nome *</label><input id="pName" maxlength="30" value="${esc(p.name)}"></div><div><label for="pSur">Cognome *</label><input id="pSur" maxlength="30" value="${esc(p.surname)}"></div></div>
<div class="grid2"><div><label for="pNum">Numero maglia</label><input id="pNum" type="number" inputmode="numeric" min="1" max="99" value="${esc(p.number)}"></div><div><label for="pBirth">Data di nascita</label><input id="pBirth" type="date" value="${esc(p.birth)}"></div></div>
<label for="pRole">Ruolo principale *</label><select id="pRole"><option value="">— Scegli il ruolo —</option>${opt}</select>
<label>Ruoli alternativi / da provare</label><div class="multi" id="pAlt">${RUOLI.map(r=>`<button type="button" class="chip ${(p.alt||[]).includes(r.c)?'on':''}" data-action="toggleAlt" data-v="${r.c}" title="${esc(r.n)}">${r.c}</button>`).join('')}</div>
<div class="grid2"><div><label for="pFoot">Piede</label><select id="pFoot">${PIEDI.map(f=>`<option ${p.foot===f?'selected':''}>${f}</option>`).join('')}</select></div>
<div><label for="pStatus">Stato</label><select id="pStatus">${Object.entries(STATI).map(([k,v])=>`<option value="${k}" ${p.status===k?'selected':''}>${v}</option>`).join('')}</select></div></div>
<label for="pNotes">Note</label><textarea id="pNotes" rows="3" maxlength="500" placeholder="Es. carattere, recupero infortunio, osservazioni…">${esc(p.notes)}</textarea>
<div class="err" id="err"></div>
<button type="button" class="btn full" data-action="savePlayer" data-id="${isNew?'':p.id}" style="margin-top:10px">💾 Salva</button>
${isNew?'':`<button type="button" class="btn danger full" data-action="delPlayer" data-id="${p.id}" style="margin-top:10px">🗑️ Elimina giocatore</button>`}`);
}

function savePlayer(id){
  const v=s=>($(s)?$(s).value:'').trim();
  const name=v('#pName'),surname=v('#pSur'),role=v('#pRole');let num=v('#pNum');
  const err=$('#err');
  if(!name||!surname){err.textContent='Inserisci nome e cognome.';return;}
  if(!role){err.textContent='Scegli il ruolo principale.';return;}
  if(num!==''){const n=parseInt(num,10);if(isNaN(n)||n<1||n>99){err.textContent='Il numero di maglia deve essere tra 1 e 99.';return;}num=String(n);
    const dup=data.players.find(p=>p.number===num&&p.id!==id);if(dup){err.textContent='Il numero '+num+' è già di '+dup.name+' '+dup.surname+'.';return;}}
  const alt=[...document.querySelectorAll('#pAlt .chip.on')].map(b=>b.dataset.v).filter(c=>c!==role);
  const obj={name,surname,number:num,role,alt,birth:v('#pBirth'),foot:v('#pFoot'),status:v('#pStatus')||'ok',notes:v('#pNotes')};
  if(id){const p=data.players.find(x=>x.id===id);if(p)Object.assign(p,obj);toast('Giocatore aggiornato');}
  else{data.players.push(Object.assign({id:uid(),created:new Date().toISOString()},obj));toast('Giocatore aggiunto ✅');}
  save();closeSheet();render();
}
function saveTeam(fromSheet){
  const name=$('#tName').value.trim(),category=$('#tCat').value,season=$('#tSeason').value.trim(),coach=$('#tCoach').value.trim();
  if(!name||!category){$('#err').textContent='Inserisci nome squadra e categoria.';return;}
  data.team=Object.assign(data.team||{created:new Date().toISOString()},{name,category,season,coach});
  save();if(fromSheet)closeSheet();tab='rosa';render();toast(fromSheet?'Squadra aggiornata':'Squadra creata! ⚽');
}

document.addEventListener('click',e=>{
  const tb=e.target.closest('#tabbar button');
  if(tb){if(!data.team){toast('Prima crea la tua squadra');return;}tab=tb.dataset.tab;render();return;}
  if(e.target===sheet){closeSheet();return;}
  const el=e.target.closest('[data-action]');if(!el)return;
  const a=el.dataset.action,id=el.dataset.id||'';
  switch(a){
    case 'saveTeam':saveTeam(!!el.dataset.sheet);break;
    case 'editTeam':openSheet(`<div class="sheet-head"><h3>Modifica squadra</h3><button type="button" class="x" data-action="close" aria-label="Chiudi">✕</button></div>${teamFields(data.team)}<div class="err" id="err"></div><button type="button" class="btn full" data-action="saveTeam" data-sheet="1" style="margin-top:14px">💾 Salva</button>`);break;
    case 'newPlayer':playerForm(null);break;
    case 'openPlayer':playerForm(data.players.find(p=>p.id===id));break;
    case 'savePlayer':savePlayer(id);break;
    case 'delPlayer':{const p=data.players.find(x=>x.id===id);if(p&&confirm('Eliminare '+p.name+' '+p.surname+' dalla rosa?')){data.players=data.players.filter(x=>x.id!==id);save();closeSheet();render();toast('Giocatore eliminato');}break;}
    case 'toggleAlt':el.classList.toggle('on');break;
    case 'filtro':filtro=el.dataset.v;render();break;
    case 'close':closeSheet();break;
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!sheet.classList.contains('hidden'))closeSheet();
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('.player')){e.preventDefault();e.target.click();}
});
document.addEventListener('input',e=>{if(e.target.id==='cerca'){cerca=e.target.value;const l=$('#lista');if(l)l.innerHTML=lista();}});

render();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
})();
