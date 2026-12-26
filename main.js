/* PitchLab – Avvio: eventi globali, service worker (va caricato per ultimo) */
'use strict';
document.addEventListener('click',e=>{
 const tb=e.target.closest('#tabbar button');if(tb){if(!data.team){toast('Prima crea la tua squadra');return;}if(!sheet.classList.contains('hidden'))closeSheet();go(tb.dataset.tab);return;}
 if(e.target===sheet){closeSheet();render();return;}
 const el=e.target.closest('[data-action]');if(!el||el.disabled)return;
 const a=el.dataset.action,id=el.dataset.id||'',v=el.dataset.v,pid=el.dataset.pid;
 const f=ACT[a];if(f)f(el,id,v,pid);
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
render();
loadImgs();
function showUpdate(){if($('#updBar'))return;const b=document.createElement('div');b.id='updBar';b.className='upd';b.innerHTML='🎉 Nuova versione di PitchLab disponibile <button type="button" class="btn sm" id="updBtn">Aggiorna</button>';document.body.appendChild(b);$('#updBtn').addEventListener('click',()=>location.reload());}
if('serviceWorker' in navigator){window.addEventListener('load',()=>{let had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)showUpdate();had=true;});
 navigator.serviceWorker.register('./sw.js').then(r=>{if(r&&r.update)r.update();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&r.update)r.update();});}).catch(()=>{});});}
window.__PL={get data(){return data;},S};
