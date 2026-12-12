/* ERES scientific viewer — WebGL enhancement with original local Canvas fallback.
 * 3Dmol.js (BSD-3-Clause), RCSB PDB 1BNA/1CRN experimental coordinates.
 * The cell is an explicitly schematic, not-to-scale 3D reconstruction.
 */
(function(){
"use strict";
const old=document.getElementById("ex-universe");
if(!old)return;
const by=id=>document.getElementById(id);
const studio=!!by("stage");
const parent=old.parentElement;
const host=document.createElement("div");
host.id="ex-scientific-viewer";
host.setAttribute("aria-label","Etkileşimli bilimsel üç boyutlu model");
host.style.cssText="position:absolute;inset:0;overflow:hidden;z-index:1;visibility:hidden;";
parent.insertBefore(host,old.nextSibling);
let viewer=null,mode=null,ready=false,visible=true,raf=0,last=0,activeKey="";
const sources={dna:"1BNA",protein:"1CRN"};
const pdb={};
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
const vec=(x,y,z)=>({x,y,z});
const startBtn=by("start");
const initialStatus=by("status");
function selection(){return document.querySelector('[data-universe][aria-pressed="true"]')?.dataset.universe||"dna";}
function paused(){return by("ex-motion")?.getAttribute("aria-pressed")==="true";}
function background(key){return key==="dna"?0xeaf2f4:key==="cell"?0xe5f1ec:0xeeeaf4;}
function surface(fn,color,opacity=1,nu=56,nv=30,reverse=false){
 const vertexArr=[],faceArr=[];
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)vertexArr.push(fn(i/nu*Math.PI*2,j/nv*Math.PI));
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const k=j*(nu+1)+i,l=k+nu+1;if(reverse)faceArr.push(k,l,k+1,k+1,l,l+1);else faceArr.push(k,k+1,l,k+1,l+1,l);}
 // Accumulate smooth area-weighted vertex normals.
 const normals=vertexArr.map(()=>vec(0,0,0));
 for(let i=0;i<faceArr.length;i+=3){
  const ia=faceArr[i],ib=faceArr[i+1],ic=faceArr[i+2],a=vertexArr[ia],b=vertexArr[ib],c=vertexArr[ic];
  const u=vec(b.x-a.x,b.y-a.y,b.z-a.z),v=vec(c.x-a.x,c.y-a.y,c.z-a.z);
  const n=vec(u.y*v.z-u.z*v.y,u.z*v.x-u.x*v.z,u.x*v.y-u.y*v.x);
  for(const k of [ia,ib,ic]){normals[k].x+=n.x;normals[k].y+=n.y;normals[k].z+=n.z;}
 }
 for(const n of normals){const d=Math.hypot(n.x,n.y,n.z)||1;n.x/=d;n.y/=d;n.z/=d;}
 viewer.addCustom({vertexArr,faceArr,normalArr:normals,color,opacity});
}
function ellipsoid(p,r,col,opacity=1,rough=.025,rotation=0){
 const co=Math.cos(rotation),si=Math.sin(rotation);
 surface((u,v)=>{
  const a=1+rough*(Math.sin(u*5+v*3)*Math.sin(v*4)+.5*Math.cos(u*8-v*3));
  const x=r[0]*Math.sin(v)*Math.cos(u)*a,y=r[1]*Math.sin(v)*Math.sin(u)*a,z=r[2]*Math.cos(v)*a;
  return vec(p[0]+x*co-y*si,p[1]+x*si+y*co,p[2]+z);
 },col,opacity,48,26,true);
}
function torus(p,R,r,col,rotation=0,flatten=.45,open=0){
 const co=Math.cos(rotation),si=Math.sin(rotation);
 surface((u,v)=>{const t=u*(1-open)+open*Math.PI;const x=(R+r*Math.cos(v*2))*Math.cos(t),y=(R+r*Math.cos(v*2))*Math.sin(t)*flatten,z=r*Math.sin(v*2);return vec(p[0]+x*co-y*si,p[1]+x*si+y*co,p[2]+z);},col,1,48,14);
}
function cell(){
 // Transparent irregular cell membrane. 3D organelles sit at different depths.
 ellipsoid([0,0,0],[17,15,12],0x83b7af,.14,.08,.12);
 ellipsoid([0,0,0],[16.5,14.5,11.6],0xa0c8bf,.075,.08,.12);
 ellipsoid([-3.2,.8,-.7],[6.7,6.1,5.4],0x9c8ac4,.94,.055,-.22);
 ellipsoid([-2.0,1.6,4.2],[2.1,1.9,1.45],0x695d98,.93,.08);
 // Mitochondria with translucent outer membranes and folded inner membranes.
 const mitos=[[[8.5,6.1,2.3],.6],[[7.8,-6.4,3],-.7],[[-9.4,-7.3,2.1],.2],[[-8.5,8,-1],-.5]];
 mitos.forEach(([p,a])=>{
  ellipsoid(p,[4.1,2.1,2],0xe1a36a,.38,.07,a);
  const co=Math.cos(a),si=Math.sin(a);
  for(let j=-2;j<=2;j++){
   const cx=p[0]+j*1.18*co,cy=p[1]+j*1.18*si;
   ellipsoid([cx,cy,p[2]],[.22,1.55,1.45],0xae654e,.92,.13,a+.32*Math.sin(j));
  }
 });
 // Rough ER: undulating, continuous cisternae near nucleus.
 for(let j=0;j<5;j++){
  const z=-3+j*.74;
  torus([-3,1,z],7.2+j*.48,.3,0x4f9fae,.55,.78,.19);
 }
 // Golgi: stacked, flattened, gently curved sacs, not discrete toy blocks.
 for(let j=0;j<5;j++){
  ellipsoid([6.4,2.3+j*.68,-3+j*.3],[3.9-j*.32,.33,1.3],0xc39cc7,.93,.14,-.35);
 }
 // Vesicles and ribosomes. Use small spheres only for actual particulate structures.
 for(let i=0;i<55;i++){
  const t=i*2.399963,u=(i+.5)/55,rad=9.0+4.7*Math.sin(i*71.37)**2;
  const x=rad*Math.cos(t)*Math.sqrt(1-(2*u-1)**2),y=rad*Math.sin(t)*Math.sqrt(1-(2*u-1)**2),z=9*(2*u-1);
  viewer.addSphere({center:vec(x,y,z),radius:i%13===0?.66:.17,color:i%13===0?0xb58c63:0x507e83,opacity:.82});
 }
 viewer.zoomTo();
}
function molecule(key){
 const m=viewer.addModel(pdb[key],"pdb");
 if(key==="dna"){
  m.setStyle({},{});
  m.setStyle({chain:"A"},{stick:{radius:.17,color:0x227a83},sphere:{scale:.21,color:0x227a83}});
  m.setStyle({chain:"B"},{stick:{radius:.17,color:0x8278bd},sphere:{scale:.21,color:0x8278bd}});
  m.setStyle({atom:["N1","N3","N7","N9","N2","N4","N6","O2","O4","O6"]},{sphere:{scale:.23,colorscheme:"Jmol"}},true);
  m.setStyle({resn:"HOH"},{});
 }else{
  m.setStyle({},{cartoon:{color:"spectrum",arrows:true,tubes:false,thickness:.35}});
  // Cysteine side chains as subtle atomic detail; no invented contacts.
  m.setStyle({resn:"CYS"},{stick:{radius:.15,color:0xb28345}},true);
  m.setStyle({resn:"HOH"},{});
 }
 viewer.zoomTo({resn:"HOH",invert:true});
 viewer.rotate(key==="dna"?65:25,"x",0);
 viewer.rotate(key==="dna"?20:35,"z",0);
}
function annotate(key){
 const name={dna:"DNA · PDB 1BNA",cell:"Hücre · 3B şematik kesit",protein:"Crambin · PDB 1CRN"};
 const facts={dna:"Deneysel B-DNA dodekameri · 1,9 Å çözünürlük",cell:"Çekirdek, mitokondri, ER ve Golgi · Ölçekli değildir",protein:"Deneysel protein yapısı · Şerit gösterimi"};
 if(by("ex-scene-title"))by("ex-scene-title").textContent=name[key];
 if(by("ex-scene-fact"))by("ex-scene-fact").textContent=facts[key];
 if(studio&&by("model-label"))by("model-label").textContent=key==="dna"?"B-DNA · PDB 1BNA":key==="cell"?"Ökaryotik hücre · Şematik 3B kesit":"Crambin · PDB 1CRN";
 if(!studio){
  const d=parent.closest(".ex-scene")?.querySelector('[data-model-legend="dna"]');
  const p=parent.closest(".ex-scene")?.querySelector('[data-model-legend="protein"]');
  if(d)d.innerHTML='<span><i style="background:#227a83"></i> Zincir A</span><span><i style="background:#8278bd"></i> Zincir B</span><small>Deneysel yapı · <a href="https://www.rcsb.org/structure/1BNA" target="_blank" rel="noopener noreferrer">RCSB PDB: 1BNA ↗</a></small>';
  if(p)p.innerHTML='<span>Şerit gösterimi · N-ucundan C-ucuna spektrum</span><small>Deneysel yapı · <a href="https://www.rcsb.org/structure/1CRN" target="_blank" rel="noopener noreferrer">RCSB PDB: 1CRN ↗</a></small>';
 }
}
function fallback(error){
 ready=false;old.dataset.scientific="false";old.style.visibility="visible";host.style.visibility="hidden";cancelAnimationFrame(raf);raf=0;
 const reason=error instanceof Error?error.message:String(error||"WebGL başlatılamadı");
 const badge=by("renderer-status");if(badge){badge.textContent="Eski motor · "+reason;badge.dataset.state="error";}
 if(startBtn){startBtn.disabled=true;if(initialStatus)initialStatus.textContent="Yeni modeller yüklenemedi. Reklam kaydını başlatmayın; sayfayı yenileyin. "+reason;}
}
function drawMode(key){
 if(!ready)return;
 if(mode===key){annotate(key);return;}
 try{
  mode=key;host.dataset.scienceMode=key;viewer.resize();viewer.clear();viewer.setBackgroundColor(background(key),0);
  if(key==="cell")cell();else molecule(key);
  if(studio)viewer.zoom(1.10);
  viewer.render();
  old.dataset.scientific="true";old.style.visibility="hidden";host.style.visibility="visible";annotate(key);
 }catch(e){console.warn("ERES WebGL fallback",e);fallback(e);}
}
function tick(now){
 raf=0;
 if(!ready||document.hidden)return;
 if(visible&&!paused()&&now-last>=32){const dt=last?Math.min(now-last,80):33;last=now;try{viewer.rotate(dt*(studio ? .012 : .010),"y",0);}catch(e){fallback(e);return;}}
 if(ready)raf=requestAnimationFrame(tick);
}
function schedule(){if(ready&&!raf&&!document.hidden){last=0;raf=requestAnimationFrame(tick);}}
function update(){if(!ready)return;const key=selection();if(key!==activeKey||mode!==key){activeKey=key;drawMode(key);}schedule();}
function loadScript(){return new Promise((resolve,reject)=>{
 if(window.$3Dmol){resolve();return;}
 const urls=["/js/vendor/3Dmol-min.js","https://cdnjs.cloudflare.com/ajax/libs/3Dmol/2.5.5/3Dmol-min.js","https://cdn.jsdelivr.net/npm/3dmol@2.5.5/build/3Dmol-min.js","https://3dmol.org/build/3Dmol-min.js"];let i=0;
 function next(){if(window.$3Dmol?.createViewer){resolve();return;}if(i>=urls.length){reject(Error("3Dmol kütüphanesi yüklenemedi"));return;}const s=document.createElement("script");s.src=urls[i++];s.async=true;let done=false;const timer=setTimeout(()=>finish(false),7000);function finish(ok){if(done)return;done=true;clearTimeout(timer);if(ok&&window.$3Dmol?.createViewer)resolve();else{s.remove();next();}}s.onload=()=>finish(true);s.onerror=()=>finish(false);document.head.appendChild(s);}next();
 });}
async function fetchPDB(id){for(const url of ["/models/"+id+".pdb","https://files.rcsb.org/download/"+id+".pdb","https://www.ebi.ac.uk/pdbe/entry-files/download/pdb"+id.toLowerCase()+".ent"]){try{const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),7000);try{const r=await fetch(url,{credentials:"omit",signal:controller.signal});if(!r.ok)continue;const s=await r.text();if(/^ATOM  /m.test(s))return s;}finally{clearTimeout(timeout);}}catch(e){}}throw Error(id+" yapı dosyası yüklenemedi");}
if(startBtn){startBtn.disabled=true;if(initialStatus)initialStatus.textContent="Bilimsel üç boyutlu modeller hazırlanıyor…";}
const timeout=new Promise((_,reject)=>setTimeout(()=>reject(Error("Scientific viewer load timeout")),35000));
Promise.race([Promise.all([loadScript(),fetchPDB(sources.dna),fetchPDB(sources.protein)]),timeout]).then(([,dna,protein])=>{
 pdb.dna=dna;pdb.protein=protein;
 viewer=window.$3Dmol.createViewer(host.id,{backgroundColor:0xeaf2f4,backgroundAlpha:0,antialias:true,cartoonQuality:8,disableFog:true});
 if(!viewer)throw Error("WebGL unavailable");
 ready=true;drawMode(selection());if(!ready)return;
 document.querySelectorAll("[data-universe]").forEach(b=>b.addEventListener("click",()=>{if(ready){drawMode(b.dataset.universe);queueMicrotask(()=>annotate(b.dataset.universe));schedule();}}));
 by("ex-turn-left")?.addEventListener("click",()=>{if(ready)viewer.rotate(-22,"y",0);});
 by("ex-turn-right")?.addEventListener("click",()=>{if(ready)viewer.rotate(22,"y",0);});
 by("ex-motion")?.addEventListener("click",schedule);
 if("ResizeObserver" in window)new ResizeObserver(()=>{if(ready&&host.clientWidth&&host.clientHeight){viewer.resize();viewer.render();}}).observe(host);
 if("IntersectionObserver" in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule();}).observe(host);
 document.addEventListener("visibilitychange",schedule);
 if(startBtn){startBtn.disabled=false;if(initialStatus)initialStatus.textContent="Hazır. Deneysel PDB modelleri ve 3B hücre yüklendi.";}const badge=by("renderer-status");if(badge){badge.textContent="WebGL · PDB 1BNA / 1CRN";badge.dataset.state="ready";}
 schedule();
}).catch(e=>{console.warn("ERES scientific renderer unavailable",e);fallback(e);});
})();
