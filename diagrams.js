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
r14:"f rect;z 50 15 110 85;j 80 10;j 80 90;j 45 50;j 115 50;a 70 40;a 92 62;b 82 45;b 72 60;o 73 42;P 73 40 79 14;P 82 13 112 47;P 112 53 96 60"
};
const LIB={};Object.keys(SRC).forEach(k=>{LIB[k]=parse(SRC[k]);});
window.PL_DG={parse,svg,lib:LIB,COL,autoRot};
})();
