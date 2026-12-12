(function(){
"use strict";
const canvas=document.getElementById("ex-universe");
if(!canvas)return;
const ctx=canvas.getContext("2d"); if(!ctx)return;
const get=id=>document.getElementById(id);
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
let mode="dna", angle=.35, tilt=-.27, playing=!reduced.matches, visible=true, dragging=false, lastX=0,lastY=0, frame=0, prev=0, w=640,h=500;
const labels={dna:["01 / 03","DNA · B-form çift sarmal","Baz çiftleri ve şeker-fosfat omurgasının temsili modeli."],cell:["02 / 03","Hücre · Ökaryotik hücre","Çekirdek, mitokondri, ER ve Golgi aygıtını keşfedin."],protein:["03 / 03","Protein · Crambin (1CRN)","Deneysel yapıdan türetilmiş sadeleştirilmiş Cα omurgası."]};
function rand(i){const n=Math.sin(i*127.1+311.7)*43758.5453;return n-Math.floor(n);}
const stars=Array.from({length:90},(_,i)=>[rand(i*3),rand(i*3+1),rand(i*3+2)]);
function resize(){const rect=canvas.getBoundingClientRect();if(rect.width<1||rect.height<1)return;w=rect.width;h=rect.height;const dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw();}
function project(x,y,z){
 const co=Math.cos(angle),si=Math.sin(angle);let xx=x*co-z*si,zz=x*si+z*co;
 const ct=Math.cos(tilt),st=Math.sin(tilt);const yy=y*ct-zz*st;zz=y*st+zz*ct;
 const s=Math.min(w,h)*.00305;const perspective=370/(370-zz);
 return {x:w*.5+xx*s*perspective,y:h*.46+yy*s*perspective,z:zz,s:s*perspective};
}
function line(a,b,color,width){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineWidth=width;ctx.strokeStyle=color;ctx.lineCap="round";ctx.stroke();}
function atom(p,r,color){
 const rad=Math.max(1.2,p.s*r); const g=ctx.createRadialGradient(p.x-rad*.3,p.y-rad*.38,0,p.x,p.y,rad);
 g.addColorStop(0,"#f2ffff");g.addColorStop(.22,color);g.addColorStop(1,"#3b6074");
 ctx.beginPath();ctx.arc(p.x,p.y,rad,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();
}
function background(){
 ctx.clearRect(0,0,w,h);
 const glow=ctx.createRadialGradient(w*.5,h*.45,10,w*.5,h*.45,Math.max(w,h)*.53);
 glow.addColorStop(0,mode==="protein"?"#eee0f7":mode==="cell"?"#d6eee4":"#d7eaf2");glow.addColorStop(.65,"#f4f3f4");glow.addColorStop(1,"#fff9ef");ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
 ctx.strokeStyle="#668e9c12";ctx.lineWidth=.7;
 const grid=36;for(let x=0;x<w;x+=grid){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();}for(let y=0;y<h;y+=grid){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
 stars.forEach(([x,y,z])=>{ctx.fillStyle="rgba(76,125,139,"+(.08+z*.13)+")";ctx.beginPath();ctx.arc(x*w,y*h,.45+z*1.1,0,Math.PI*2);ctx.fill();});
 ctx.strokeStyle="#7ca2b53c";ctx.setLineDash([3,7]);ctx.beginPath();ctx.ellipse(w*.5,h*.46,Math.min(w,h)*.37,Math.min(w,h)*.37,0,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
}
// ERES Explore: local, deterministic scientific models.
// 1CRN C-alpha coordinates: wwPDB/RCSB PDB, https://www.rcsb.org/structure/1CRN
// Hendrickson & Teeter (1981); simplified backbone trace, not a full-atom model.
const crambinCA=[[16.967,12.784,4.338],[13.856,11.469,6.066],[13.66,10.707,9.787],[10.646,8.991,11.408],[9.448,9.034,15.012],[8.673,5.314,15.279],[8.912,2.083,13.258],[5.145,2.209,12.453],[5.598,5.767,11.082],[8.496,4.609,8.837],[6.5,1.584,7.565],[3.545,3.935,6.751],[5.929,6.358,5.055],[7.331,3.607,2.791],[3.782,2.599,1.742],[2.89,6.285,1.126],[5.895,6.489,-1.213],[4.933,3.431,-3.326],[2.792,5.376,-5.797],[5.366,8.191,-6.018],[3.767,10.609,-3.513],[6.143,13.513,-2.696],[8.114,13.103,0.5],[6.614,16.317,1.913],[3.074,14.894,1.756],[4.18,11.549,3.187],[5.879,13.502,6.026],[2.691,15.221,7.194],[0.715,12.045,6.657],[2.986,9.994,8.95],[4.769,12.336,11.36],[8.14,11.694,9.635],[10.28,14.76,8.823],[12.552,15.877,6.036],[15.93,17.454,6.941],[18.635,18.861,4.738],[21.452,16.969,6.513],[22.019,13.242,7.02],[21.936,12.911,10.809],[18.504,12.312,12.298],[17.924,13.421,15.877],[17.334,10.956,18.691],[13.564,11.573,18.836],[13.257,10.745,15.081],[15.445,7.667,15.246],[13.512,5.395,12.878]];
const centerCA=[0,1,2].map(k=>crambinCA.reduce((s,p)=>s+p[k],0)/crambinCA.length);
const proteinCA=crambinCA.map(p=>p.map((v,k)=>(v-centerCA[k])*8.3));
const palette={mint:["#2a7776","#84d4bc","#e8fff4"],lilac:["#7066a7","#b9a8e8","#faf3ff"],gold:["#b47739","#e6b372","#fff2d2"],blue:["#447c9f","#8bc8e2","#e7f9ff"]};
function mixTube(a,b,pal,width){
 const sw=Math.max(.7,width*(a.s+b.s)/2);line(a,b,pal[0],sw+1.25);line(a,b,pal[1],sw);
 if(sw>2){line({x:a.x-sw*.11,y:a.y-sw*.19},{x:b.x-sw*.11,y:b.y-sw*.19},pal[2],Math.max(.5,sw*.22));}
}
function bead(p,r,pal){
 const rr=Math.max(.7,p.s*r);
 const g=ctx.createRadialGradient(p.x-rr*.32,p.y-rr*.38,rr*.04,p.x,p.y,rr);
 g.addColorStop(0,pal[2]);g.addColorStop(.38,pal[1]);g.addColorStop(1,pal[0]);
 ctx.beginPath();ctx.arc(p.x,p.y,rr,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();
}
function drawShadow(){
 const cx=w*.5,cy=h*.83,rx=Math.min(w,h)*.33;ctx.save();ctx.translate(cx,cy);ctx.scale(1,.22);const g=ctx.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,"#546d8730");g.addColorStop(1,"#546d8700");ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,rx,0,Math.PI*2);ctx.fill();ctx.restore();
}
function dna(){
 // Idealized right-handed B-DNA, approximately 10.5 base pairs/turn.
 // Deliberately not an atomic structure; geometric bases and backbone.
 const N=26, subs=6, jobs=[], pitch=10.5, step=8.4, radius=26.5, seq="ATGCGTACGATCGTACGTAGCTAGCA";
 const phase=(j,side)=>j*2*Math.PI/pitch+side*Math.PI;
 const point=(j,side,r=radius)=>project(r*Math.cos(phase(j,side)),((N-1)/2-j)*step,r*Math.sin(phase(j,side)));
 for(let side=0;side<2;side++){
  const pal=side?palette.lilac:palette.mint;
  for(let j=0;j<(N-1)*subs;j++){const a=point(j/subs,side),b=point((j+1)/subs,side);jobs.push({z:(a.z+b.z)/2,draw:()=>mixTube(a,b,pal,6)});}
  for(let i=0;i<N;i++){const p=point(i,side),s=point(i,side,radius*.76);jobs.push({z:p.z,draw:()=>{bead(p,3.1,pal);mixTube(p,s,pal,3);bead(s,3.8,pal);}});}
 }
 for(let i=0;i<N;i++){
  const a=point(i,0,radius*.76),b=point(i,1,radius*.76),mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2,z:(a.z+b.z)/2,s:(a.s+b.s)/2};
  const base=seq[i%seq.length], gc=base==="G"||base==="C";const p1=gc?palette.blue:palette.gold,p2=gc?palette.gold:palette.blue;
  // Two complementary base blocks meet at the center of the helix.
  jobs.push({z:(a.z+mid.z)/2,draw:()=>mixTube(a,mid,p1,5.2)},{z:(b.z+mid.z)/2,draw:()=>mixTube(b,mid,p2,5.2)},{z:mid.z,draw:()=>bead(mid,1.45,palette.blue)});
 }
 drawShadow();jobs.sort((a,b)=>a.z-b.z).forEach(j=>j.draw());
}
const ribosomes=Array.from({length:105},(_,i)=>{const u=rand(i*7+22)*2-1,t=rand(i*7+21)*Math.PI*2,r=48+rand(i*7+23)*58;return [r*Math.sqrt(1-u*u)*Math.cos(t),r*u,r*Math.sqrt(1-u*u)*Math.sin(t)];});
const organelles=[
 {k:"mito",p:[65,-39,21],a:.42},{k:"mito",p:[-65,24,28],a:1.1},{k:"mito",p:[32,64,-19],a:-.5},
 {k:"er",p:[-20,-50,-8],a:.25},{k:"golgi",p:[64,32,10],a:-.7},
 {k:"vesicle",p:[-62,-48,22],r:11},{k:"vesicle",p:[29,77,20],r:8},{k:"vesicle",p:[45,-73,-22],r:9}
];
function cell(){
 const center=project(0,0,0),radius=Math.min(w,h)*.35;drawShadow();
 const membrane=ctx.createRadialGradient(center.x-radius*.27,center.y-radius*.33,radius*.07,center.x,center.y,radius);
 membrane.addColorStop(0,"#f7fff6");membrane.addColorStop(.65,"#b2d9ce88");membrane.addColorStop(.92,"#5eaaa67b");membrane.addColorStop(1,"#5a9d9db0");
 ctx.save();ctx.beginPath();ctx.arc(center.x,center.y,radius,0,Math.PI*2);ctx.fillStyle=membrane;ctx.fill();ctx.clip();
 const jobs=ribosomes.map(v=>{const p=project(...v);return {z:p.z,draw:()=>bead(p,1.55,palette.mint)};});
 const n=project(-17,2,-5);
 jobs.push({z:n.z,draw:()=>{
  const rr=radius*.37;const g=ctx.createRadialGradient(n.x-rr*.32,n.y-rr*.32,rr*.04,n.x,n.y,rr);g.addColorStop(0,"#f7efff");g.addColorStop(.45,"#c4b3e9");g.addColorStop(1,"#8573b9");ctx.beginPath();ctx.arc(n.x,n.y,rr,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle="#7665a8";ctx.lineWidth=1.4;ctx.stroke();
  ctx.save();ctx.beginPath();ctx.arc(n.x,n.y,rr*.88,0,Math.PI*2);ctx.clip();
  for(let i=0;i<16;i++){const t=rand(i+200)*Math.PI*2;ctx.strokeStyle="#8874bc50";ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(n.x+Math.cos(t)*rr*.65,n.y+Math.sin(t)*rr*.65);ctx.bezierCurveTo(n.x+Math.sin(t)*rr*.8,n.y-rr*.65,n.x-rr*.6,n.y+Math.cos(t)*rr*.6,n.x-Math.cos(t)*rr*.7,n.y-Math.sin(t)*rr*.7);ctx.stroke();}
  ctx.restore();bead({x:n.x+rr*.2,y:n.y-rr*.12,s:rr/8},2.5,palette.lilac);
 }});
 organelles.forEach(o=>{const p=project(...o.p);jobs.push({z:p.z,draw:()=>{
  if(o.k==="vesicle"){bead(p,o.r,palette.gold);return;}
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(o.a+angle*.42);const s=p.s;ctx.scale(s,s);
  if(o.k==="mito"){
   const g=ctx.createLinearGradient(-20,-13,20,13);g.addColorStop(0,"#fff1da");g.addColorStop(.48,"#e9ad78");g.addColorStop(1,"#b56d51");
   ctx.beginPath();ctx.ellipse(0,0,24,12,0,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle="#a95d43";ctx.lineWidth=1.2;ctx.stroke();ctx.beginPath();ctx.ellipse(0,0,20,8.6,0,0,Math.PI*2);ctx.strokeStyle="#fff4d8";ctx.stroke();
   ctx.save();ctx.beginPath();ctx.ellipse(0,0,19,8.2,0,0,Math.PI*2);ctx.clip();ctx.beginPath();ctx.moveTo(-18,0);for(let x=-18;x<18;x+=6)ctx.quadraticCurveTo(x+3,x%12===0?-9:9,x+6,0);ctx.strokeStyle="#99513f";ctx.lineWidth=1.65;ctx.stroke();ctx.restore();
  }else{
   const isER=o.k==="er";for(let j=0;j<(isER?6:5);j++){
    const y=(j-2)*6;ctx.beginPath();ctx.moveTo(-26+j*1.1,y);ctx.bezierCurveTo(-12,y-10,10,y+10,25-j*1.7,y-2);ctx.lineWidth=isER?4.5:5;ctx.strokeStyle=isER?"#73a9bf":"#b69bd0";ctx.lineCap="round";ctx.stroke();ctx.lineWidth=1;ctx.strokeStyle="#fff9f3c0";ctx.stroke();
    if(isER){for(let k=0;k<5;k++){ctx.beginPath();ctx.arc(-20+k*9,y-1+Math.sin(k)*3,1.3,0,Math.PI*2);ctx.fillStyle="#4f788a";ctx.fill();}}
   }
  }ctx.restore();
 }});});
 jobs.sort((a,b)=>a.z-b.z).forEach(j=>j.draw());
 const glass=ctx.createRadialGradient(center.x-radius*.35,center.y-radius*.4,radius*.05,center.x,center.y,radius);glass.addColorStop(0,"#ffffff35");glass.addColorStop(.55,"#ffffff00");glass.addColorStop(.9,"#ffffff00");glass.addColorStop(1,"#d7fff15e");ctx.fillStyle=glass;ctx.fillRect(center.x-radius,center.y-radius,radius*2,radius*2);ctx.restore();
 ctx.beginPath();ctx.arc(center.x,center.y,radius,0,Math.PI*2);ctx.strokeStyle="#57998c";ctx.lineWidth=1.7;ctx.stroke();ctx.beginPath();ctx.arc(center.x,center.y,radius-3,0,Math.PI*2);ctx.strokeStyle="#e4fff7bd";ctx.lineWidth=2;ctx.stroke();
}
function catmull(a,b,c,d,t){return b.map((v,k)=>.5*((2*v)+(-a[k]+c[k])*t+(2*a[k]-5*v+4*c[k]-d[k])*t*t+(-a[k]+3*v-3*c[k]+d[k])*t*t*t));}
function protein(){
 drawShadow();const jobs=[];
 for(let i=0;i<proteinCA.length-1;i++){
  const a=proteinCA[Math.max(0,i-1)],b=proteinCA[i],c=proteinCA[i+1],d=proteinCA[Math.min(proteinCA.length-1,i+2)];
  const res=i+1,helix=(res>=7&&res<=19)||(res>=23&&res<=30),sheet=(res>=1&&res<=4)||(res>=32&&res<=35);
  const pal=helix?palette.lilac:sheet?palette.gold:palette.mint;
  const width=helix?6.5:sheet?7.6:3.6;
  for(let j=0;j<5;j++){const p=project(...catmull(a,b,c,d,j/5)),q=project(...catmull(a,b,c,d,(j+1)/5));jobs.push({z:(p.z+q.z)/2,draw:()=>mixTube(p,q,pal,width)});}
 }
 jobs.sort((a,b)=>a.z-b.z).forEach(j=>j.draw());
}
function draw(){if(canvas.dataset.scientific==='true')return;background();if(mode==="dna")dna();else if(mode==="cell")cell();else protein();}
function tick(t){frame=0;if(!playing||!visible)return;const dt=prev?Math.min(t-prev,100):16;prev=t;if(!dragging)angle+=dt*.00028;if(canvas.dataset.scientific!=='true')draw();frame=requestAnimationFrame(tick);}
function schedule(){if(playing&&visible&&!frame){prev=0;frame=requestAnimationFrame(tick);}else if((!playing||!visible)&&frame){cancelAnimationFrame(frame);frame=0;}}
function motion(){const b=get("ex-motion");b.textContent=playing?"Ⅱ":"▶";b.setAttribute("aria-pressed",String(!playing));b.setAttribute("aria-label",playing?"Animasyonu durdur":"Animasyonu başlat");schedule();}
get("ex-motion").addEventListener("click",()=>{playing=!playing;motion();draw();});
document.querySelectorAll("[data-universe]").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.universe;document.querySelectorAll("[data-universe]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));const l=labels[mode];get("ex-scene-index").textContent=l[0];get("ex-scene-title").textContent=l[1];get("ex-scene-fact").textContent=l[2];const legend=get("ex-model-legend");if(legend){legend.querySelectorAll("[data-model-legend]").forEach(x=>x.hidden=x.dataset.modelLegend!==mode);}const hint=get("ex-mira-scene");if(hint)hint.textContent={dna:"İki ipliğin birbirine nasıl sarıldığını fark ettin mi? Biraz çevir, başka bir açıdan bak.",cell:"Hücreye yakından bakınca ne kadar çok katman olduğunu görüyoruz. Peki bunları hangi verilerle inceleyebiliriz?",protein:"Dizi bir başlangıç; yapıyı ve işlevi anlamak için biraz daha kanıt gerekiyor."}[mode];canvas.setAttribute("aria-label","Döndürülebilir bilimsel görselleştirme: "+l[1]);angle=.35;tilt=-.27;draw();}));
get("ex-turn-left").addEventListener("click",()=>{angle-=.4;draw();});get("ex-turn-right").addEventListener("click",()=>{angle+=.4;draw();});
canvas.addEventListener("pointerdown",e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener("pointermove",e=>{if(!dragging)return;angle+=(e.clientX-lastX)*.012;tilt=Math.max(-1.1,Math.min(1.1,tilt+(e.clientY-lastY)*.008));lastX=e.clientX;lastY=e.clientY;draw();});
["pointerup","pointercancel","lostpointercapture"].forEach(evt=>canvas.addEventListener(evt,()=>{dragging=false;}));
if("ResizeObserver" in window)new ResizeObserver(resize).observe(canvas);else window.addEventListener("resize",resize);
if("IntersectionObserver" in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule();},{threshold:.05}).observe(canvas);
document.addEventListener("visibilitychange",()=>{if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=0;}else schedule();});
if(reduced.addEventListener)reduced.addEventListener("change",e=>{if(e.matches){playing=false;motion();}});
resize();motion();
})();
