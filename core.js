/* PitchLab – Nucleo: costanti, dati, stato, interfaccia di base, gestione dei clic */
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
const MODS={};
Object.keys(MODULI).forEach(g=>Object.keys(MODULI[g]).forEach(m=>{MODS[m]=MODULI[g][m];}));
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
function curTraining(){return S.page&&data.trainings.find(x=>x.id===S.page.id);}
/* Registro delle azioni: ogni modulo aggiunge le sue con Object.assign(ACT,{...}) */
const ACT=Object.create(null);
/* azioni */
Object.assign(ACT,{
 close(el,id,v,pid){closeSheet();render();},
 closeRender(el,id,v,pid){closeSheet();render();},
 back(el,id,v,pid){if(history.state&&history.state.pl)history.back();else back();},
 sub(el,id,v,pid){S.sub=v;render();},
 link(el,id,v,pid){},
 toggle(el,id,v,pid){el.classList.toggle('on');}
});
