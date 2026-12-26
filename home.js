/* PitchLab – Squadra, Home, backup e aggiornamenti */
'use strict';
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
function attStats(pid){let n=0,p=0;data.trainings.forEach(t=>{const v=t.att[pid];if(v){n++;if(v==='P')p++;}});return {n,p,pct:n?Math.round(p*100/n):null};}
function trDur(t){return t.items.reduce((s,i)=>s+(Number(i.dur)||0),0);}
function trAttCount(t){const v=Object.values(t.att);return {p:v.filter(x=>x==='P').length,n:v.length};}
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
<div class="row wrap"><button type="button" class="btn sec" data-action="backupExp">📤 Esporta backup</button><button type="button" class="btn sec" data-action="backupImp">📥 Importa backup</button></div></div><h2>Aggiornamenti</h2><div class="card"><div class="row wrap"><button type="button" class="btn sec" data-action="checkUpd">🔄 Cerca aggiornamenti</button><button type="button" class="btn sec" data-action="forceUpd">🧹 Forza aggiornamento</button></div><p class="mut small" style="margin-bottom:0">“Forza aggiornamento” ricarica l'app dai file più recenti, senza toccare i tuoi dati.</p></div><p class="mut small center">PitchLab v4.6</p>`;}
let swReg=null;
function checkUpd(){if(!('serviceWorker' in navigator)){toast('Aggiornamenti automatici non supportati');return;}toast('Cerco aggiornamenti…');
 navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{}).then(()=>setTimeout(()=>{if(!$('#updBar'))toast('Hai già l\'ultima versione ✅');},3000));}
function forceUpd(){if(!confirm('Ricaricare l\'app dai file più recenti? I tuoi dati restano salvati.'))return;
 const p1=window.caches?caches.keys().then(k=>Promise.all(k.filter(x=>/^pitchlab/.test(x)).map(x=>caches.delete(x)))):Promise.resolve();
 const base=new URL('./',location.href).href;const p2=('serviceWorker' in navigator)?navigator.serviceWorker.getRegistrations().then(rs=>Promise.all(rs.filter(r=>r.scope===base).map(r=>r.unregister()))):Promise.resolve();
 Promise.all([p1,p2]).catch(()=>{}).then(()=>{location.replace(location.pathname+'?v='+Date.now());});}
function backupExp(){const imgs={};data.exercises.forEach(e=>{if(e.img&&IMG[e.img])imgs[e.img]=IMG[e.img];});const b=new Blob([JSON.stringify(Object.assign({},data,{imgs}),null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='PitchLab_backup_'+today()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);toast('Backup esportato');}
function backupImp(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.addEventListener('change',()=>{const f=i.files&&i.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||typeof d!=='object'||!('players' in d))throw new Error();if(data.team&&!confirm('Il backup sostituirà tutti i dati attuali. Continuare?'))return;if(d.imgs&&typeof d.imgs==='object')Object.keys(d.imgs).forEach(k=>{if(/^data:image\//.test(d.imgs[k]))IDB.put(k,d.imgs[k]);});data=norm(d);save();S.page=null;S.tab='home';render();toast('Backup importato ✅');}catch(e){toast('File di backup non valido');}};r.readAsText(f);});i.click();}
/* azioni */
Object.assign(ACT,{
 saveTeam(el,id,v,pid){saveTeam(!!el.dataset.sheet||!sheet.classList.contains('hidden'));},
 editTeam(el,id,v,pid){openSheet(head('Modifica squadra')+teamFields(data.team)+`<div class="err" id="err"></div><button type="button" class="btn full" data-action="saveTeam" data-sheet="1" style="margin-top:14px">💾 Salva</button>`);},
 checkUpd(el,id,v,pid){checkUpd();},
 forceUpd(el,id,v,pid){forceUpd();},
 backupExp(el,id,v,pid){backupExp();},
 backupImp(el,id,v,pid){backupImp();}
});
