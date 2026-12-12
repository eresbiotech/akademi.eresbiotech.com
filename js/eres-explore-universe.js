(function(){
"use strict";
const canvas=document.getElementById("ex-universe");
if(!canvas)return;
const ctx=canvas.getContext("2d"); if(!ctx)return;
const get=id=>document.getElementById(id);
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
let mode="dna", angle=.35, tilt=-.27, playing=!reduced.matches, visible=true, dragging=false, lastX=0,lastY=0, frame=0, prev=0, w=640,h=500;
const labels={dna:["01 / 03","DNA · Çift sarmal","Baz çiftleri genetik bilginin yapı taşlarıdır."],cell:["02 / 03","Hücre · Moleküler katmanlar","Bir hücrenin farklı yapıları, farklı işlevler üstlenir."],protein:["03 / 03","Protein · Üç boyutlu yapı","Dizi ve yapı arasındaki ilişki işlevi anlamamıza yardım eder."]};
function rand(i){const n=Math.sin(i*127.1+311.7)*43758.5453;return n-Math.floor(n);}
const stars=Array.from({length:90},(_,i)=>[rand(i*3),rand(i*3+1),rand(i*3+2)]);
function resize(){const rect=canvas.getBoundingClientRect();if(rect.width<1||rect.height<1)return;w=rect.width;h=rect.height;const dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw();}
function project(x,y,z){
 const co=Math.cos(angle),si=Math.sin(angle);let xx=x*co-z*si,zz=x*si+z*co;
 const ct=Math.cos(tilt),st=Math.sin(tilt);const yy=y*ct-zz*st;zz=y*st+zz*ct;
 const s=Math.min(w,h)*.00315;const perspective=370/(370-zz);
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
function dna(){
 const N=48, segments=[], atoms=[];
 for(let i=0;i<N;i++){
  const t=i*.35, y=(i-(N-1)/2)*5.2;
  const p=project(44*Math.cos(t),y,44*Math.sin(t)),q=project(-44*Math.cos(t),y,-44*Math.sin(t));
  const a=project(44*Math.cos(t-.35),y-5.2,44*Math.sin(t-.35)),b=project(-44*Math.cos(t-.35),y-5.2,-44*Math.sin(t-.35));
  if(i>0){segments.push([a,p,"#188d88",3.2,(a.z+p.z)/2],[b,q,"#8070c0",3.2,(b.z+q.z)/2]);}
  if(i%2===0){const mid={x:(p.x+q.x)/2,y:(p.y+q.y)/2,z:(p.z+q.z)/2,s:(p.s+q.s)/2};segments.push([p,mid,"#d18b49",1.8,(p.z+mid.z)/2],[mid,q,"#5c9cbf",1.8,(q.z+mid.z)/2]);atoms.push([mid,1.6,"#b9e6fc"]);}
  atoms.push([p,3.4,"#42b8a5"],[q,3.4,"#a195de"]);
 }
 const objects=segments.map(v=>({z:v[4],v,type:0})).concat(atoms.map(v=>({z:v[0].z,v,type:1}))).sort((a,b)=>a.z-b.z);
 objects.forEach(o=>{if(o.type)atom(...o.v);else line(o.v[0],o.v[1],o.v[2],Math.max(.65,o.v[3]*(o.v[0].s+o.v[1].s)/2));});
}
const cellDots=Array.from({length:210},(_,i)=>{const t=rand(i*7+21)*Math.PI*2,u=rand(i*7+22)*2-1,r=25+rand(i*7+23)*86;return [r*Math.sqrt(1-u*u)*Math.cos(t),r*u,r*Math.sqrt(1-u*u)*Math.sin(t),i];});
function cell(){
 const center=project(0,0,0),radius=Math.min(w,h)*.36;
 const membrane=ctx.createRadialGradient(center.x-radius*.25,center.y-radius*.2,radius*.12,center.x,center.y,radius);
 membrane.addColorStop(0,"#56ad951a");membrane.addColorStop(.86,"#78cab844");membrane.addColorStop(1,"#50aa8988");
 ctx.beginPath();ctx.arc(center.x,center.y,radius,0,Math.PI*2);ctx.fillStyle=membrane;ctx.fill();ctx.strokeStyle="#369e898c";ctx.lineWidth=1.5;ctx.stroke();
 const items=cellDots.map(v=>({p:project(v[0],v[1],v[2]),i:v[3]})).sort((a,b)=>a.p.z-b.p.z);
 const nucleus=project(-20,5,0);
 function drawNucleus(){const rr=radius*.37;const g=ctx.createRadialGradient(nucleus.x-rr*.25,nucleus.y-rr*.2,1,nucleus.x,nucleus.y,rr);g.addColorStop(0,"#c3a9e4d0");g.addColorStop(.7,"#9273bc99");g.addColorStop(1,"#c5b2e850");ctx.beginPath();ctx.arc(nucleus.x,nucleus.y,rr,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle="#9a80bfbb";ctx.stroke();}
 let painted=false;
 items.forEach(o=>{if(!painted&&o.p.z>nucleus.z){drawNucleus();painted=true;}atom(o.p,1.2+rand(o.i+45)*2,o.i%4===0?"#dfab70":"#53b9ad");});if(!painted)drawNucleus();
 for(let i=0;i<5;i++){const t=i*1.256;const p=project(70*Math.cos(t),50*Math.sin(t),20*Math.sin(t*2));ctx.save();ctx.translate(p.x,p.y);ctx.rotate(angle+i);ctx.fillStyle="#f1b77d44";ctx.strokeStyle="#f1b77d9c";ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(0,0,15*p.s,6*p.s,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.restore();}
}
function protein(){
 const points=[],N=240;
 for(let i=0;i<N;i++){const t=i/(N-1)*Math.PI*2;const x=(66+28*Math.cos(3*t))*Math.cos(2*t);const y=(66+28*Math.cos(3*t))*Math.sin(2*t);const z=37*Math.sin(3*t)+9*Math.sin(13*t);points.push(project(x,y,z));}
 const seg=[];for(let i=1;i<N;i++)seg.push({a:points[i-1],b:points[i],i,z:(points[i-1].z+points[i].z)/2});seg.sort((a,b)=>a.z-b.z);
 seg.forEach(o=>{const hue=170+o.i/N*135;const width=Math.max(2,7*(o.a.s+o.b.s)/2);line(o.a,o.b,"#647e9277",width+1.5);line(o.a,o.b,"hsl("+hue+",52%,"+(37+(o.z+80)*.15)+"%)",width);if(o.i%4===0)line(o.a,o.b,"#ffffff90",Math.max(.7,width*.25));});
}
function draw(){background();if(mode==="dna")dna();else if(mode==="cell")cell();else protein();}
function tick(t){frame=0;if(!playing||!visible)return;const dt=prev?Math.min(t-prev,50):16;prev=t;if(!dragging)angle+=dt*.00028;draw();frame=requestAnimationFrame(tick);}
function schedule(){if(playing&&visible&&!frame){prev=0;frame=requestAnimationFrame(tick);}else if((!playing||!visible)&&frame){cancelAnimationFrame(frame);frame=0;}}
function motion(){const b=get("ex-motion");b.textContent=playing?"Ⅱ":"▶";b.setAttribute("aria-pressed",String(!playing));b.setAttribute("aria-label",playing?"Animasyonu durdur":"Animasyonu başlat");schedule();}
get("ex-motion").addEventListener("click",()=>{playing=!playing;motion();draw();});
document.querySelectorAll("[data-universe]").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.universe;document.querySelectorAll("[data-universe]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));const l=labels[mode];get("ex-scene-index").textContent=l[0];get("ex-scene-title").textContent=l[1];get("ex-scene-fact").textContent=l[2];const hint=get("ex-mira-scene");if(hint)hint.textContent={dna:"İki ipliğin birbirine nasıl sarıldığını fark ettin mi? Biraz çevir, başka bir açıdan bak.",cell:"Hücreye yakından bakınca ne kadar çok katman olduğunu görüyoruz. Peki bunları hangi verilerle inceleyebiliriz?",protein:"Dizi bir başlangıç; yapıyı ve işlevi anlamak için biraz daha kanıt gerekiyor."}[mode];canvas.setAttribute("aria-label","Döndürülebilir temsili model: "+l[1]);angle=.35;tilt=-.27;draw();}));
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
