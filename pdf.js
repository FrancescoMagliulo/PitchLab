/* PitchLab – PDF dell'allenamento (creato nell'app) */
'use strict';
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
/* azioni */
Object.assign(ACT,{
 printTraining(el,id,v,pid){{const t=curTraining();if(t)pdfTraining(t);return;}},
 pdfShare(el,id,v,pid){pdfShare();},
 pdfDown(el,id,v,pid){pdfDown();},
 pdfOpen(el,id,v,pid){if(lastPdf){const w=window.open(lastPdf.url,'_blank');if(!w)pdfDown();}}
});
