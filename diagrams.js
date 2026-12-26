/* PitchLab – Schemi grafici degli esercizi (motore + schemi della libreria) */
(function(){
'use strict';
/* Linguaggio degli schemi (campo 160x100):
 f rect|half|full  tipo di campo · a/b/j x y [L] giocatore squadra A (blu) / B (rossa) / jolly (giallo) · g x y portiere · k x y mister
 c x y cono · o x y palla · s x y sagoma · m x y [rot] porticina · G x y [rot] porta · l x y len scaletta · z x1 y1 x2 y2 zona · ci x y r cerchio
 P/R/D x1 y1 x2 y2 ... passaggio / movimento senza palla / conduzione · T x y testo */
const COL={a:'#2563EB',b:'#DC2626',j:'#FACC15',g:'#F97316',k:'#111827'};
function parse(src){const items=[];let f='rect';String(src||'').split(';').forEach(tok=>{const p=tok.trim().split(/\s+/);if(!p[0])return;const c=p[0],n=p.slice(1).map(Number);
 if(c==='f'){f=p[1]||'rect';return;}
 if('abjgk'.includes(c)&&c.length===1){items.push({t:'p',c,x:n[0],y:n[1],l:p[3]||''});return;}
 if(c==='c')items.push({t:'cone',x:n[0],y:n[1]});else if(c==='o')items.push({t:'ball',x:n[0],y:n[1]});else if(c==='s')items.push({t:'pole',x:n[0],y:n[1]});
 else if(c==='m')items.push({t:'mg',x:n[0],y:n[1],r:isNaN(n[2])?null:n[2]});else if(c==='G')items.push({t:'goal',x:n[0],y:n[1],r:isNaN(n[2])?null:n[2]});
 else if(c==='l')items.push({t:'lad',x:n[0],y:n[1],w:n[2]||30});else if(c==='z')items.push({t:'zone',x1:n[0],y1:n[1],x2:n[2],y2:n[3]});
 else if(c==='ci')items.push({t:'circ',x:n[0],y:n[1],r:n[2]||20});
 else if(c==='P'||c==='R'||c==='D')items.push({t:{P:'pass',R:'run',D:'drib'}[c],pts:n.filter(v=>!isNaN(v))});
 else if(c==='T')items.push({t:'txt',x:n[0],y:n[1],s:p.slice(3).join(' ')});});
 return {f,items};}
function autoRot(x,y){const d=[[x*0.625,270],[(160-x)*0.625,90],[y,0],[100-y,180]].sort((a,b)=>a[0]-b[0]);return d[0][1];}
function smooth(pts){if(pts.length<6)return `M${pts[0]},${pts[1]} L${pts[2]},${pts[3]}`;const P=[];for(let i=0;i<pts.length;i+=2)P.push([pts[i],pts[i+1]]);
 let d=`M${P[0][0]},${P[0][1]}`;for(let i=0;i<P.length-1;i++){const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2;
  d+=` C${(p1[0]+(p2[0]-p0[0])/6).toFixed(2)},${(p1[1]+(p2[1]-p0[1])/6).toFixed(2)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(2)},${(p2[1]-(p3[1]-p1[1])/6).toFixed(2)} ${p2[0]},${p2[1]}`;}return d;}
function wave(pts){const out=[];let dist=0;for(let i=0;i<pts.length-2;i+=2){const x1=pts[i],y1=pts[i+1],x2=pts[i+2],y2=pts[i+3],L=Math.hypot(x2-x1,y2-y1);if(!L)continue;const ux=(x2-x1)/L,uy=(y2-y1)/L;
  const last=i+4>=pts.length;const lim=last?L-3:L;for(let s=0;s<lim;s+=0.6){const a=Math.sin((dist+s)*1.4)*0.9;out.push([(x1+ux*s-uy*a).toFixed(2),(y1+uy*s+ux*a).toFixed(2)]);}
  if(last)out.push([x2,y2]);dist+=L;}return out.length?'M'+out.map(p=>p.join(',')).join(' L'):'';}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
function field(f,id){let s=`<defs><pattern id="gr${id}" width="20" height="100" patternUnits="userSpaceOnUse"><rect width="10" height="100" fill="#4CA64C"/><rect x="10" width="10" height="100" fill="#449944"/></pattern>
<marker id="mr${id}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#E11D2E"/></marker>
<marker id="mk${id}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#111"/></marker></defs>
<rect width="160" height="100" fill="url(#gr${id})"/>`;const L='fill="none" stroke="#fff" stroke-width=".6" opacity=".9"';
 if(f==='half')s+=`<rect x="5" y="5" width="150" height="90" ${L}/><path d="M5,35 A15,15 0 0 1 5,65" ${L}/><rect x="127" y="22" width="28" height="56" ${L}/><rect x="146" y="38" width="9" height="24" ${L}/><circle cx="135" cy="50" r=".7" fill="#fff"/><path d="M127,41 A10,10 0 0 0 127,59" ${L}/>`;
 else if(f==='full')s+=`<rect x="5" y="5" width="150" height="90" ${L}/><line x1="80" y1="5" x2="80" y2="95" ${L}/><circle cx="80" cy="50" r="10" ${L}/><rect x="5" y="27" width="20" height="46" ${L}/><rect x="5" y="40" width="7" height="20" ${L}/><rect x="135" y="27" width="20" height="46" ${L}/><rect x="148" y="40" width="7" height="20" ${L}/>`;
 return s;}
function svg(d,opt){opt=opt||{};const id=opt.id||Math.random().toString(36).slice(2,8);const f=d&&d.f||'rect',items=(d&&d.items)||[];let z='',m='',a='',p='';
 items.forEach((it,i)=>{const sel=opt.sel===i?' class="dsel"':'';
  if(it.t==='zone'){const x=Math.min(it.x1,it.x2),y=Math.min(it.y1,it.y2);z+=`<rect${sel} x="${x}" y="${y}" width="${Math.abs(it.x2-it.x1)}" height="${Math.abs(it.y2-it.y1)}" fill="rgba(255,255,255,.13)" stroke="#fff" stroke-width=".6" stroke-dasharray="2 1.2"/>`;}
  else if(it.t==='circ')z+=`<circle${sel} cx="${it.x}" cy="${it.y}" r="${it.r}" fill="rgba(255,255,255,.1)" stroke="#fff" stroke-width=".6" stroke-dasharray="2 1.2"/>`;
  else if(it.t==='lad'){let r='';for(let q=0;q<=it.w;q+=4)r+=`<line x1="${it.x+q}" y1="${it.y-3}" x2="${it.x+q}" y2="${it.y+3}"/>`;m+=`<g${sel} stroke="#FACC15" stroke-width=".6"><line x1="${it.x}" y1="${it.y-3}" x2="${it.x+it.w}" y2="${it.y-3}"/><line x1="${it.x}" y1="${it.y+3}" x2="${it.x+it.w}" y2="${it.y+3}"/>${r}</g>`;}
  else if(it.t==='mg'||it.t==='goal'){const w=it.t==='goal'?16:8,h=it.t==='goal'?4:2.6,r=it.r==null?autoRot(it.x,it.y):it.r;let net='';for(let q=-w/2+1.5;q<w/2;q+=1.5)net+=`<line x1="${q}" y1="${-h}" x2="${q}" y2="0"/>`;
   m+=`<g${sel} transform="translate(${it.x},${it.y}) rotate(${r})"><g stroke="#fff" stroke-width=".25" opacity=".7">${net}</g><path d="M${-w/2},0 L${-w/2},${-h} L${w/2},${-h} L${w/2},0" fill="none" stroke="#fff" stroke-width=".8"/></g>`;}
  else if(it.t==='cone')m+=`<path${sel} d="M${it.x-1.6},${it.y+1.4} L${it.x},${it.y-1.8} L${it.x+1.6},${it.y+1.4} z" fill="#F97316" stroke="#7C2D12" stroke-width=".3"/>`;
  else if(it.t==='pole')m+=`<g${sel}><rect x="${it.x-1.2}" y="${it.y-3.2}" width="2.4" height="6" rx="1" fill="#FDE047" stroke="#713F12" stroke-width=".35"/></g>`;
  else if(it.t==='pass'||it.t==='run'||it.t==='drib'){const pts=it.pts||[];if(pts.length<4)return;
   if(it.t==='pass')a+=`<path${sel} d="${smooth(pts)}" fill="none" stroke="#E11D2E" stroke-width=".75" marker-end="url(#mr${id})"/>`;
   else if(it.t==='run')a+=`<path${sel} d="${smooth(pts)}" fill="none" stroke="#111" stroke-width=".65" stroke-dasharray="1.8 1.2" marker-end="url(#mk${id})"/>`;
   else a+=`<path${sel} d="${wave(pts)}" fill="none" stroke="#111" stroke-width=".6" marker-end="url(#mk${id})"/>`;}
  else if(it.t==='ball')p+=`<g${sel}><circle cx="${it.x}" cy="${it.y}" r="1.25" fill="#fff" stroke="#111" stroke-width=".35"/><circle cx="${it.x}" cy="${it.y}" r=".45" fill="#111"/></g>`;
  else if(it.t==='p'){const c=COL[it.c]||COL.a,tc=it.c==='j'?'#111':'#fff';p+=`<g${sel}><ellipse cx="${it.x+.6}" cy="${it.y+3.3}" rx="2.6" ry=".9" fill="rgba(0,0,0,.25)"/><circle cx="${it.x}" cy="${it.y}" r="3" fill="${c}" stroke="#fff" stroke-width=".55"/>${it.l?`<text x="${it.x}" y="${it.y+1.1}" text-anchor="middle" font-size="3.1" font-weight="700" font-family="Arial,sans-serif" fill="${tc}">${esc(it.l)}</text>`:''}</g>`;}
  else if(it.t==='txt')p+=`<text${sel} x="${it.x}" y="${it.y}" text-anchor="middle" font-size="4" font-weight="700" font-family="Arial,sans-serif" fill="#fff" stroke="rgba(0,0,0,.35)" stroke-width=".2">${esc(it.s)}</text>`;});
 return `<svg class="dg ${opt.cls||''}" viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schema dell'esercizio" ${opt.attr||''}>${field(f,id)}${z}${m}${a}${p}</svg>`;}
const SRC={
a01:"f rect;c 70 12;c 70 88;a 40 25 A;a 100 25 B;o 45 28;P 44 25 96 25;a 40 50 A;a 100 50 B;P 96 50 44 50;o 96 53;a 40 75 A;a 100 75 B;P 44 75 96 75",
a02:"f rect;c 30 30;c 50 30;c 70 30;c 90 30;c 110 30;c 130 30;c 30 70;c 50 70;c 70 70;c 90 70;c 110 70;c 130 70;a 18 30;a 18 70;R 22 30 40 26 60 34 80 26 100 34 128 30;R 22 70 128 70;R 132 36 140 50 132 64",
a03:"f rect;z 50 15 110 85;c 50 15;c 110 15;c 50 85;c 110 85;a 80 15;a 110 40;a 110 70;a 62 85;a 50 45;b 76 45;b 90 60;o 84 18;P 83 18 107 38;P 108 44 108 66;P 106 72 66 84",
a04:"f rect;c 35 20;c 125 20;c 35 40;c 125 40;c 35 60;c 125 60;c 35 80;c 125 80;a 27 20;a 27 40;a 27 60;a 27 80;R 39 20 120 20;R 39 40 120 40;R 39 60 120 60;R 39 80 120 80",
a05:"f rect;z 35 10 125 90;a 50 25;a 100 22;a 115 60;a 70 80;a 45 62;b 80 45;b 95 66;b 62 42;k 132 50 M;o 54 28;P 54 25 96 22;P 101 26 113 56;P 112 63 74 79",
a06:"f rect;l 30 35 48;l 30 65 48;c 105 35;c 105 65;a 22 35;a 22 65;R 82 35 102 35;R 82 65 102 65;k 125 50 M;P 122 47 108 38;P 122 53 108 62",
a07:"f rect;z 30 10 130 90;a 45 25 1;a 90 20 2;a 120 50 3;a 95 80 4;a 50 75 5;a 72 50 6;o 49 27;P 49 25 86 21;P 93 23 117 47;P 117 54 98 77;P 91 79 54 75;P 52 71 69 53",
a08:"f rect;z 35 10 125 90;a 50 25;a 90 30;a 110 70;a 60 70;a 82 55;a 105 20;a 45 50;R 53 27 68 38;R 92 33 100 45;R 107 67 95 60;R 63 68 75 60;R 47 48 52 38",
a09:"f rect;c 80 90;c 80 55;c 50 18;c 110 18;a 80 84 A;a 80 50 B;a 50 23 C;a 110 23 D;o 84 87;P 80 80 80 54;P 83 52 85 72;P 85 74 54 27;R 76 82 74 60",
a10:"f rect;a 18 50;o 22 52;s 35 50;s 45 50;s 55 50;s 65 50;D 22 50 30 44 40 56 50 44 60 56 72 50;c 86 43;c 86 57;c 101 43;c 101 57;D 74 50 114 50;a 142 50;P 116 50 138 50",
a11:"f rect;z 55 15 105 85;a 80 15;a 105 50;a 80 85;a 55 50;b 80 50;o 84 18;P 83 18 103 46;P 103 54 84 82;P 77 82 58 54",
a12:"f rect;z 30 8 130 92;a 50 25;o 55 27;D 55 27 72 36;a 95 18;a 112 60;o 116 62;D 116 62 100 74;a 70 75;a 52 55;P 56 55 92 21;a 85 50;R 85 50 95 40",
p01:"f rect;c 45 15;c 115 15;c 115 85;c 45 85;a 45 20;a 110 15;a 115 80;a 50 85;o 49 22;P 49 20 106 16;R 44 24 104 22;P 114 20 115 76;P 111 84 54 85",
p02:"f rect;c 40 82;c 80 22;c 120 82;a 40 76 A;a 80 28 B;a 120 76 C;o 44 79;P 44 74 77 32;P 78 33 48 68;P 48 70 118 40;R 120 72 121 44",
p03:"f rect;c 40 18;c 40 30;c 40 70;c 40 82;c 130 18;c 130 30;c 130 70;c 130 82;a 85 50 A;b 93 50;a 18 50 B;o 22 52;P 22 50 81 50;D 85 46 98 34 122 24",
p04:"f rect;z 15 25 45 75;z 115 25 145 75;a 30 40;a 30 60;a 130 40;a 130 60;o 35 42;P 34 40 80 22 126 40;P 126 60 80 78 34 60",
p05:"f rect;a 20 35;a 20 65;o 24 37;R 20 35 140 35;R 20 65 140 65;P 30 37 50 63;P 56 63 76 37;P 82 37 102 63;P 108 63 128 37",
p06:"f rect;c 80 10;c 130 50;c 80 90;c 30 50;a 30 56 A;a 80 50 B;a 80 15 C;a 125 50 D;o 34 58;P 34 55 76 51;P 78 47 40 47;P 42 45 77 18;P 84 17 122 46;R 28 50 70 12",
p07:"f rect;z 25 10 135 90;a 45 30;a 80 20;a 115 40;a 90 75;a 50 70;b 65 45;b 100 52;b 75 63;b 110 24;b 40 50;o 49 32;P 48 30 77 22;P 83 22 112 38;P 113 44 93 72",
p08:"f rect;z 30 10 130 90;c 80 28;c 80 42;c 80 58;c 80 72;a 40 35;a 120 35;a 40 65;a 120 65;o 44 37;P 44 35 116 35;R 120 40 116 58;P 116 65 44 65",
p09:"f rect;z 40 10 120 90;a 80 50 M;a 40 10;a 120 10;a 120 90;a 40 90;o 44 13;P 43 13 77 47;D 83 47 115 15;P 83 53 116 86",
p10:"f rect;z 50 20 110 80;a 55 25;a 105 25;a 55 75;a 130 50 V;b 80 45;b 86 60;o 59 28;P 59 25 101 25;P 103 29 59 72;P 60 75 105 68 127 54",
p11:"f rect;a 50 30;a 110 30;o 54 30;P 54 30 106 30;P 106 34 54 34;a 50 70;a 110 70;o 106 72;P 106 70 54 70",
p12:"f rect;c 80 90;c 40 55;c 120 55;c 80 20;a 80 85 A;a 45 55 B;a 115 55 C;a 80 25 D;a 80 52 E;o 84 88;P 80 80 48 59;P 50 58 76 53;P 84 52 111 55;R 116 60 84 84;P 117 50 84 28",
p13:"f rect;z 55 20 105 80;c 72 40;c 88 60;c 80 50;a 60 25;a 100 25;a 100 75;a 60 75;o 64 27;P 64 25 96 25;P 100 29 100 71;P 96 75 64 75",
p14:"f rect;z 30 15 130 85;j 80 10;j 80 90;j 25 50;j 135 50;a 55 35;a 100 30;a 60 65;a 105 65;b 75 45;b 90 55;b 50 50;b 115 45;o 59 37;P 59 35 97 31;P 100 27 83 13;P 83 13 105 62",
r01:"f rect;z 30 10 130 90;j 80 50;j 30 50;j 130 50;a 50 25;a 105 25;a 55 75;a 105 75;b 70 35;b 95 38;b 68 65;b 95 65;o 54 27;P 54 25 101 25;P 104 29 83 47;P 78 53 58 73",
r02:"f rect;z 50 15 110 85;a 50 30;a 80 15;a 110 30;b 110 70;b 80 85;b 50 70;j 75 45;j 88 55;j 72 60;o 53 33;P 53 30 77 18;P 83 18 108 66;P 107 72 53 69",
r03:"f rect;z 25 20 135 80;j 18 50;j 142 50;a 50 30;a 80 62;a 110 35;a 60 70;b 70 42;b 95 50;b 115 65;b 45 50;o 22 52;P 22 50 47 33;P 53 32 77 59;P 84 60 107 38;P 113 38 138 48",
r04:"f rect;z 15 25 55 75;z 60 25 100 75;z 105 25 145 75;a 15 40;a 35 25;a 55 52;a 30 75;b 30 45;b 40 58;a 145 40;a 125 25;a 105 60;a 130 75;o 39 28;P 38 27 121 27;R 40 55 115 50;R 30 47 120 44",
r05:"f rect;z 20 8 140 92;z 20 8 40 28;z 120 8 140 28;z 20 72 40 92;z 120 72 140 92;a 30 18;a 70 30;a 110 45;a 60 70;a 100 78;b 80 42;b 50 50;b 122 60;b 90 60;b 60 22;o 34 20;P 34 18 66 29;P 73 32 107 44",
r06:"f rect;ci 80 50 38;a 80 12;a 107 23;a 118 50;a 107 77;a 80 88;a 53 77;a 42 50;a 53 23;b 75 45;b 88 55;o 84 15;P 83 15 104 22;P 109 27 117 46;P 116 54 84 86",
r07:"f rect;c 80 10;c 130 86;c 30 86;j 105 46;j 55 46;j 80 92;a 70 50;a 90 66;a 75 76;b 85 40;b 64 66;b 95 55;o 74 52;P 74 50 101 46;P 102 50 82 88",
r08:"f rect;z 30 10 130 90;m 30 50;m 130 50;a 50 25;a 80 20;a 110 25;a 110 70;a 80 80;a 50 70;b 65 45;b 95 45;b 70 60;b 96 62;o 54 27;P 54 25 77 21;P 83 21 107 26;R 96 47 125 50",
r09:"f rect;z 55 15 105 85;a 80 15;a 105 50;a 80 85;a 55 50;b 76 45;b 87 56;o 84 18;P 83 18 102 46;P 102 53 59 53;P 58 47 77 18",
r10:"f rect;z 25 10 135 90;a 45 25;a 105 30;a 60 75;a 115 70;b 80 15;b 130 50;b 30 50;b 85 85;j 70 45;j 90 55;j 75 60;j 95 40;o 49 27;P 49 25 77 16;P 83 17 102 28;P 108 32 127 48",
r11:"f rect;z 45 10 115 90;c 74 10;c 86 10;c 74 90;c 86 90;c 45 44;c 45 56;c 115 44;c 115 56;a 60 25;a 100 25;a 105 72;a 60 75;a 80 50;b 75 35;b 92 60;b 70 62;o 64 27;P 64 25 96 25;P 100 29 104 67;D 108 72 116 58 132 50",
r12:"f half;a 40 30;a 70 25;a 100 30;a 120 50;a 95 72;a 60 75;a 35 55;b 55 40;b 85 40;b 110 40;b 82 56;b 107 62;b 62 60;b 47 46;j 80 48;o 44 32;P 44 30 67 26;P 73 26 97 30;P 103 32 118 47;P 117 54 98 69",
r13:"f rect;z 40 25 120 75;a 60 25;a 100 25;a 120 50;a 80 75;a 40 50;b 75 45;b 92 56;o 64 28;P 64 25 96 25;P 100 29 117 47;P 117 53 84 73",
r14:"f rect;z 50 15 110 85;j 80 10;j 80 90;j 45 50;j 115 50;a 70 40;a 92 62;b 82 45;b 72 60;o 73 42;P 73 40 79 14;P 82 13 112 47;P 112 53 96 60",
d01:"f rect;a 15 30;o 19 32;s 35 30;s 47 30;s 59 30;s 71 30;s 83 30;s 95 30;D 20 30 29 25 41 35 53 25 65 35 77 25 89 35 106 30;c 116 30;a 15 70;o 19 72;s 35 70;s 47 70;s 59 70;s 71 70;s 83 70;s 95 70;D 20 70 29 65 41 75 53 65 65 75 77 65 89 75 106 70;c 116 70;a 7 30;a 7 70",
d02:"f rect;z 40 20 120 80;m 40 35 270;m 40 65 270;m 120 35 90;m 120 65 90;a 68 50;o 72 52;b 92 50;D 73 52 84 40 104 36 116 35;R 92 50 104 42",
d03:"f rect;c 45 25;b 72 25;a 20 25;o 24 27;D 24 25 52 25 62 18 82 15 100 22;c 45 75;b 72 75;a 20 75;o 24 77;D 24 75 52 75 62 82 82 85 100 78;T 130 27 DOPPIO PASSO;T 130 77 FINTA DI CORPO",
d04:"f half;G 155 50;g 151 50;a 80 50;b 148 38;o 144 40;P 144 40 84 50;R 146 42 112 48;D 84 52 100 59 118 61;P 120 60 152 53",
d05:"f rect;z 40 15 120 85;a 55 30;o 59 32;a 90 25;o 94 27;a 105 60;o 101 62;a 65 70;o 69 72;a 82 48;o 86 50;D 59 32 71 40;D 94 27 105 37;D 101 62 92 73;D 69 72 57 62;R 86 50 98 50",
d06:"f rect;z 30 10 130 90;c 50 25;c 80 20;c 112 30;c 60 60;c 95 55;c 75 80;c 115 75;a 40 42;o 44 44;D 44 44 70 42 76 30;D 76 30 94 40 98 64;R 98 66 118 84",
d07:"f half;G 155 50;g 151 50;z 60 6 150 24;a 85 15 A;a 64 19 T;b 106 15;o 89 17;R 66 21 90 23 118 21 135 15;P 89 15 128 12;P 136 16 141 45;a 112 50;R 114 50 140 48",
d08:"f rect;ci 55 50 20;a 55 50;o 59 52;b 46 43;R 40 38 47 44;D 59 52 64 57 64 63;ci 110 50 20;a 110 50;o 105 52;b 119 44;R 125 38 118 44;T 82 88 20 SECONDI",
d09:"f rect;m 142 50 90;m 18 50 270;b 125 50;b 133 43;b 133 57;a 35 50;a 27 43;a 27 57;o 121 52;P 121 52 39 50;R 122 48 80 46;D 40 52 62 59 90 62 115 58 138 52",
d10:"f rect;z 40 10 120 90;z 65 30 95 70;a 72 40;a 88 58;a 75 62;b 80 50;b 90 40;o 76 42;D 76 42 70 32 64 17;D 92 60 104 70 112 82;R 75 62 60 76",
d11:"f rect;a 25 30;a 17 30;a 9 30;c 115 30;o 29 32;D 29 30 106 26 116 31 106 35 32 36;b 25 70;b 17 70;b 9 70;c 115 70;o 29 72;D 29 70 106 66 116 71 106 75 32 76",
d12:"f half;G 155 50;g 151 50;z 80 20 155 80;a 90 50;o 94 52;b 112 50;D 94 52 108 62 128 60;P 130 59 152 53;b 85 26;R 88 28 120 50;T 86 16 DOPO 5 SECONDI",
t01:"f half;G 155 50;g 151 50;a 75 55;a 68 55;a 61 55;o 79 57;a 122 38 S;P 79 55 118 40;R 77 52 112 58;P 120 42 114 56;P 116 58 152 52",
t02:"f half;G 155 50;g 151 50;a 122 10;o 126 12;D 126 11 140 13;P 142 15 146 42;a 110 45;a 110 60;R 112 45 139 64;R 112 60 145 41;a 122 90",
t03:"f half;G 155 50;g 151 50;k 105 85 M;a 90 45;a 82 45;a 74 45;P 105 81 94 49;D 94 47 104 52;P 106 52 130 42 152 44",
t04:"f half;G 155 50;g 151 50;k 95 50 M;o 99 52;a 125 50;b 133 52;P 99 50 121 50;D 125 50 131 42;P 133 41 152 46;T 120 25 TIRO ENTRO 3 SECONDI",
t05:"f half;G 155 50;g 151 50;a 82 35;a 82 65;b 112 50;o 86 37;D 86 37 104 38;P 106 40 125 60;R 84 65 120 64;P 128 60 152 54",
t06:"f half;G 155 50;g 151 50;a 105 15;o 109 17;D 109 17 118 28 124 38;P 126 38 142 44 152 56;a 105 85;o 109 83;D 109 83 118 72 124 62;P 126 62 142 56 152 44",
t07:"f rect;G 6 50 270;G 154 50 90;g 10 50;g 150 50;z 70 10 90 90;a 80 30;a 72 22;b 80 70;b 88 78;o 84 32;P 84 30 147 46;P 76 70 13 54",
t08:"f half;G 155 50;g 150 50;a 100 40;o 104 42;P 104 42 147 48;a 105 62;R 108 62 135 56;P 148 52 138 56;P 136 56 152 52",
t09:"f half;G 155 50;g 151 50;a 70 50 P;o 74 52;a 118 48 A;a 85 70 C;R 118 48 106 48;P 74 50 102 48;P 104 51 112 60;R 88 70 110 62;P 114 60 152 54",
t10:"f half;G 155 50;g 151 50;a 128 8 C;o 132 12;P 132 12 140 30 141 44;a 115 45;R 117 45 138 44;a 115 60;R 117 60 141 58;a 128 92 C",
t11:"f half;G 155 50;g 151 50;a 75 30;a 72 50;a 75 70;b 115 42;b 115 60;b 70 90;o 76 52;D 76 50 92 50;P 94 49 118 30;R 77 70 120 72;R 74 88 110 70;P 122 32 152 48",
t12:"f half;G 155 50;g 151 50;k 132 22 M;o 134 26;P 134 26 131 36 129 46;a 126 50;P 130 50 152 46;a 112 50;a 105 50",
t13:"f half;G 155 50;g 151 50;a 50 50;o 54 52;D 54 52 122 50;P 124 50 152 56;b 44 57;R 48 57 118 57",
t14:"f rect;z 20 10 140 90;G 20 50 270;G 140 50 90;g 24 50;g 136 50;a 45 30;a 60 65;a 85 40;a 100 72;b 55 45;b 75 25;b 95 56;b 115 40;o 89 42;P 89 40 134 47",
c01:"f half;G 155 50;g 150 50;m 6 30 270;m 6 70 270;a 133 20;a 136 40;a 136 60;a 133 80;a 112 50 M;b 118 30;b 117 68;b 95 40;b 95 62;o 146 52;P 146 52 139 58;P 134 60 116 52;P 108 49 72 28;R 131 18 100 12 74 25;D 70 30 40 30 12 30",
c02:"f full;G 155 50;g 151 50;a 30 60 D;a 40 85 T;a 85 86 A;o 34 62;P 34 62 40 81;R 85 86 70 85;P 44 85 66 85;R 44 89 80 93 118 92;P 70 86 114 91;P 120 90 145 55;a 120 45;R 122 46 143 50",
c03:"f half;G 155 50;g 151 50;m 6 30 270;m 6 70 270;a 40 50;a 65 20;a 65 80;a 75 40;a 75 60;a 105 15;a 105 85;a 115 50;b 125 30;b 128 45;b 128 58;b 125 72;b 100 40;b 100 62;o 44 52;P 44 50 71 41;P 79 40 102 17;P 108 18 140 44;R 117 50 140 49",
c04:"f rect;z 8 10 56 90;z 56 10 104 90;z 104 10 152 90;a 25 30;a 25 70;b 45 50;a 80 52;b 70 40;b 92 62;a 128 50;b 120 40;b 136 60;o 29 72;P 29 70 76 54;D 82 52 86 46;P 88 46 124 50",
c05:"f rect;z 10 5 150 22;z 10 78 150 95;G 155 50 90;g 151 50;a 50 14;a 60 40;a 80 55;a 110 86;b 75 40;b 65 58;b 120 60;o 64 42;P 64 40 79 53;P 84 56 107 84;D 110 86 135 88;P 138 86 145 55;a 115 45;R 117 45 142 50",
c06:"f half;G 155 50;g 151 50;a 50 50 1;a 80 35 2;a 85 70 3;a 115 20 4;a 118 55 5;o 54 52;P 54 50 76 37;P 83 38 82 66;P 86 66 113 57;R 115 20 133 34;P 120 54 131 38;P 135 37 152 46",
c07:"f half;G 155 50;g 151 50;c 120 8;c 120 92;b 123 28;b 124 44;b 124 58;b 123 74;a 117 42;a 117 62;a 85 55;o 89 56;P 89 55 141 48;R 117 42 130 36 142 46;R 117 62 136 66;T 120 99 LINEA DEL FUORIGIOCO",
c08:"f rect;z 40 15 120 85;a 50 25;a 46 50;a 50 75;a 75 50 M;b 68 36;b 66 64;j 132 50;o 50 52;P 50 50 54 72;P 56 72 72 54;P 79 50 128 50;R 66 36 52 47",
c09:"f half;G 155 50;g 151 50;z 5 5 155 33;z 5 33 155 67;z 5 67 155 95;a 40 25 T;a 70 38 M;a 95 12 A;o 44 27;P 44 25 66 37;R 95 12 80 18;P 72 36 80 21;R 70 38 112 22;P 82 18 110 20;D 112 20 132 16;P 134 18 146 44;a 115 55;R 117 55 142 50",
c10:"f half;G 155 50;g 151 50;a 75 50;a 92 20;a 92 80;a 105 38;a 105 62;a 128 12;a 128 88;b 124 33;b 126 50;b 124 67;b 108 44;b 108 58;o 79 52;P 79 50 101 38;P 107 36 126 14;D 128 14 138 24;P 140 26 145 48;R 110 62 140 56",
c11:"f full;G 5 50 270;G 155 50 90;g 9 50;g 151 50;k 28 92 M;o 31 88;a 40 65;a 62 30;b 60 50;b 48 40;P 30 88 39 69;D 44 66 75 68;P 77 66 106 42;R 62 30 104 38;D 108 40 124 44;P 126 44 151 50;T 80 12 RIPARTENZA IN 10 SECONDI",
c12:"f full;G 5 50 270;G 155 50 90;g 9 50;a 30 32;a 30 68;a 55 50;a 75 24;a 75 76;a 98 50;g 151 50;b 130 32;b 130 68;b 105 50;b 85 26;b 85 74;b 62 50;o 59 52;P 59 50 74 28;P 78 28 95 47",
c13:"f rect;z 45 20 115 80;a 55 50;a 80 25;a 80 75;a 100 50;b 72 42;b 72 60;b 92 38;a 138 50 9;o 59 52;P 59 50 77 27;P 84 27 98 46;P 104 50 134 50",
c14:"f rect;G 5 50 270;G 155 50 90;g 9 50;g 151 50;z 12 8 58 92;z 58 8 102 92;z 102 8 148 92;a 25 35;a 25 65;b 40 50;a 70 30;a 90 70;b 80 45;a 120 38;a 130 62;b 125 50;o 29 37;P 29 35 67 31;P 73 33 88 66;P 93 68 117 41;P 123 40 151 48",
f01:"f rect;s 55 22;s 55 40;s 55 60;s 55 78;a 95 25;a 98 42;a 98 58;a 95 75;k 30 25 M;o 34 27;R 95 25 92 15;R 98 42 94 31;R 98 58 96 47;R 95 75 96 63",
f02:"f rect;z 40 30 120 70;a 50 50;o 54 52;b 85 50;D 54 52 70 58 95 65;R 85 50 92 60;T 80 80 ORIENTARE VERSO LA FASCIA",
f03:"f half;G 155 50;g 151 50;b 128 30;b 132 44;b 132 58;b 128 72;a 105 28;a 112 45;a 110 62;a 100 75;o 116 47;P 116 46 108 60;R 131 57 113 61;D 110 64 80 70",
f04:"f half;G 155 50;g 150 48;b 128 8;o 132 10;P 132 10 140 25 143 41;a 146 40;a 140 50;a 140 62;a 130 46;b 124 52;b 126 64;R 123 52 137 45;R 125 64 139 58",
f05:"f rect;z 40 5 150 30;b 75 17;o 79 19;D 79 19 92 20;a 105 18 T;a 80 38 E;R 82 36 95 24;R 105 18 98 20",
f06:"f rect;k 20 50 M;o 24 52;P 24 50 70 28 115 40;a 90 25;a 92 42;a 92 58;a 90 75;b 100 35;b 102 62;R 92 42 112 40;R 90 25 105 30;R 92 58 108 52",
f07:"f half;G 155 50;g 151 50;a 132 25;a 134 42;a 134 58;a 132 75;a 115 22;a 117 40;a 117 60;a 115 78;b 95 15;b 95 85;b 100 50;b 85 32;b 85 68;b 70 50;b 105 8;b 105 92;b 60 25;b 60 75;o 104 52;P 100 50 88 33;R 117 40 99 36",
f08:"f rect;z 25 15 135 45;a 35 25;b 35 37;R 39 25 60 20 85 30 110 20 128 26;R 39 37 60 33 85 42 110 33 128 38;z 25 55 135 85;a 35 65;b 35 77;R 39 65 65 72 90 60 125 68;R 39 77 65 83 90 72 125 80",
f09:"f half;G 155 50;g 151 50;a 130 25;a 133 42;a 133 58;a 130 75;a 112 40;a 112 60;b 100 20;b 105 48;b 100 80;b 118 30;b 118 70;b 90 55;o 105 52;P 105 50 101 76;R 130 75 122 79;R 112 60 107 69;R 133 58 130 66",
f10:"f half;G 155 50;g 151 50;b 70 45;o 74 47;D 74 47 125 48;a 62 53;R 66 53 120 54;T 66 33 VANTAGGIO 3 M",
f11:"f rect;z 40 10 120 90;G 120 50 90;G 40 50 270;a 100 30;a 104 50;a 100 70;b 75 25;b 70 50;b 75 75;o 74 52;P 74 50 77 70;R 104 50 99 62;R 100 70 90 73",
f12:"f half;G 155 50;g 151 50;z 5 30 155 70;a 125 38;a 128 50;a 125 62;a 108 40;a 108 60;a 95 50;b 85 15;b 85 85;b 70 45;b 115 18;o 74 47;P 74 45 85 19;R 108 40 112 26;R 125 38 118 22"
};
const LIB={};Object.keys(SRC).forEach(k=>{LIB[k]=parse(SRC[k]);});
window.PL_DG={parse,svg,lib:LIB,COL,autoRot};
})();
