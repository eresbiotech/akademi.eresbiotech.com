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
let viewer=null,mode=null,ready=false,visible=true,raf=0,last=0,activeKey="",cellPhase=0;
const sources={dna:"1BNA",protein:"1CRN"};
const pdb={};
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
const vec=(x,y,z)=>({x,y,z});
const startBtn=by("start");
const initialStatus=by("status");
function selection(){return document.querySelector('[data-universe][aria-pressed="true"]')?.dataset.universe||"dna";}
function paused(){return by("ex-motion")?.getAttribute("aria-pressed")==="true";}
function background(key){return key==="dna"?0xeaf2f4:key==="cell"?0xe5f1ec:0xeeeaf4;}
// Cell-only geometry. Keep the experimental DNA and protein renderers unchanged.
function mesh(fn,color,nu=52,nv=28,reverse=false){
 const vertexArr=[],faceArr=[];
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
  const p=fn(i/nu*2*Math.PI,j/nv*Math.PI);
  vertexArr.push(new window.$3Dmol.Vector3(p.x,p.y,p.z));
 }
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
  const k=j*(nu+1)+i,l=k+nu+1;
  if(reverse)faceArr.push(k,l,k+1,k+1,l,l+1);else faceArr.push(k,k+1,l,k+1,l+1,l);
 }
 // Let 3Dmol compute normals. Use opaque double-sided meshes, with explicit bounding volumes.
 viewer.addCustom({vertexArr,faceArr,color,opacity:1,side:2,clickable:true});
}
function ellipsoid(p,r,col,rotation=0,rough=.018){
 const co=Math.cos(rotation),si=Math.sin(rotation);
 mesh((u,v)=>{
  const f=1+rough*Math.sin(v)*Math.sin(5*u+3*v)*Math.sin(4*v);
  const x=r[0]*Math.sin(v)*Math.cos(u)*f,y=r[1]*Math.sin(v)*Math.sin(u)*f,z=r[2]*Math.cos(v)*f;
  return vec(p[0]+x*co-y*si,p[1]+x*si+y*co,p[2]+z);
 },col,44,24,true);
}
function curvedSac(p,r,width,color,rotation=0,arc=.8){
 const co=Math.cos(rotation),si=Math.sin(rotation);
 mesh((u,v)=>{
  const t=(u-Math.PI)*arc, a=r+width*Math.cos(v*2);
  const x=a*Math.cos(t),y=a*Math.sin(t)*.68,z=width*Math.sin(v*2);
  return vec(p[0]+x*co-y*si,p[1]+x*si+y*co,p[2]+z);
 },color,48,16);
}
function cell(){
 // An open cutaway: the rear half of the membrane is drawn as a shallow bowl.
 // Open front deliberately reveals organelles instead of relying on transparency sorting.
 mesh((u,v)=>{
  const t=Math.PI/2+v/2, a=1+.025*Math.sin(5*u)*Math.sin(t);
  return vec(17*a*Math.sin(t)*Math.cos(u),15*a*Math.sin(t)*Math.sin(u),12*Math.cos(t));
 },0x80b7ae,72,32,true);
 // Membrane rim, closed double-layer contour.
 mesh((u,v)=>{
  const q=v*2,r=.32;
  return vec((17+r*Math.cos(q))*Math.cos(u),(15+r*Math.cos(q))*Math.sin(u),r*Math.sin(q));
 },0x3d8e89,84,16);
 // Distinct nucleus and nucleolus at the exposed cut face.
 ellipsoid([-3.2,.6,1.2],[6.1,5.6,4.0],0x9e8bc4,-.22,.035);
 viewer.addSphere({center:vec(-2.1,1.4,5.1),radius:1.65,color:0x63568c});
 // Mitochondria cutaway: outer oval and exposed inner folds in contrasting tones.
 const mitos=[[[8.5,6.1,1.2],.55],[[7.8,-6.9,1.7],-.65],[[-9.8,-7.2,1.1],.32],[[-8.7,8.2,.8],-.45]];
 mitos.forEach(([p,a])=>{
  ellipsoid(p,[3.8,1.8,1.3],0xc58055,a,.045);
  const co=Math.cos(a),si=Math.sin(a);
  ellipsoid([p[0],p[1],p[2]+.7],[3.3,1.35,.8],0xe6b77f,a,.035);
  for(let j=-2;j<=2;j++){
   const d=j*1.05;
   ellipsoid([p[0]+d*co,p[1]+d*si,p[2]+1.32],[.16,1.0,.20],0xa55f50,a+.18*Math.sin(j),.01);
  }
 });
 // Rough endoplasmic reticulum, short curved cisternae surrounding the nucleus.
 for(let j=0;j<4;j++)curvedSac([-4.0,.4,-.3+j*.28],6.3+j*.45,.24,0x4c91a0,1.6,.39);
 // Golgi stack: flattened curved cisternae, distinct from the ER.
 for(let j=0;j<5;j++)ellipsoid([7.6,1.0+j*.65,1.0+j*.21],[3.0-j*.29,.30,.68],0xb7a0ce,-.32,.065);
 for(let i=0;i<45;i++){
  const t=i*2.399963,rr=9+4.1*Math.sin(i*71.37)**2;
  viewer.addSphere({center:vec(rr*Math.cos(t),rr*.84*Math.sin(t),.2+1.3*Math.sin(i*3.11)),radius:i%9===0?.53:.14,color:i%9===0?0xa98c65:0x527c83});
 }
 // Stable cell-specific camera bounds. Invisible coordinate anchors don't appear in the image.
 const anchor=viewer.addModel("6\nCell framing anchors\nC -18 0 0\nC 18 0 0\nC 0 -16 0\nC 0 16 0\nC 0 0 -13\nC 0 0 7\n","xyz");
 anchor.setStyle({},{});
 viewer.zoomTo();
 if(typeof viewer.setSlab==="function")viewer.setSlab(-65,65);
 // Reset inherited molecule orientation while retaining the newly calculated center and zoom.
 const view=viewer.getView();
 if(Array.isArray(view)&&view.length>=8){view[4]=0;view[5]=0;view[6]=0;view[7]=1;viewer.setView(view);}
 viewer.rotate(-10,"x",0);viewer.rotate(12,"y",0);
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
  if(key==="cell"){cellPhase=0;cell();}else molecule(key);
  if(studio)viewer.zoom(key==="cell"?1.03:1.10);
  viewer.render();
  old.dataset.scientific="true";old.style.visibility="hidden";host.style.visibility="visible";annotate(key);
 }catch(e){console.warn("ERES WebGL fallback",e);fallback(e);}
}
function tick(now){
 raf=0;
 if(!ready||document.hidden)return;
 if(visible&&!paused()&&now-last>=32){const dt=last?Math.min(now-last,80):33;last=now;try{if(mode==="cell"){const oldPhase=cellPhase;cellPhase+=dt*.001;viewer.rotate(23*(Math.sin(cellPhase)-Math.sin(oldPhase)),"y",0);}else viewer.rotate(dt*(studio ? .012 : .010),"y",0);}catch(e){fallback(e);return;}}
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
