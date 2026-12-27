import * as THREE from 'three';
import {lerp,cl,seg,ez,out,back,pop,K,shape} from './char.js';
export * from './char.js';export {THREE};
export const VW=1080,VH=1920;
await document.fonts.load('30px "Lilita One"');
export const data=await (await fetch(`/${new URLSearchParams(location.search).get('h')}/salida/data.json`)).json();
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(VW,VH);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const out2=document.getElementById('c');out2.width=VW;out2.height=VH;export const G=out2.getContext('2d');
let seed=7;export const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
export const mc={},M=(c,o)=>o?new THREE.MeshLambertMaterial({color:c,...o}):(mc[c]??=new THREE.MeshLambertMaterial({color:c,flatShading:true}));
export const add=(g,geo,c,x,y,z)=>{const m=new THREE.Mesh(geo,c.isMaterial?c:M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m};
export const box=(g,x,y,z,w,h,d,c)=>add(g,new THREE.BoxGeometry(w,h,d),c,x,y+h/2,z);
export const cyl=(g,x,y,z,r1,r2,h,c,n=14)=>add(g,new THREE.CylinderGeometry(r1,r2,h,n),c,x,y+h/2,z);
export const ball=(g,x,y,z,r,c,d=1)=>add(g,new THREE.IcosahedronGeometry(r,d),c,x,y,z);
export const grp=(s,x=0,y=0,z=0,ry=0)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;s.add(g);return g};
export function prism(g,x,y,z,w,h,d,c){const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);const e=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});const m=add(g,e,c,x,y,z-d/2);return m}
export function cv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
export function pic(g,x,y,z,w,h,f,px=300,opt={}){const m=add(g,new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:cv(Math.round(w*px),Math.round(h*px),f),transparent:!!opt.tr,side:2}),x,y,z);m.castShadow=false;return m}
export const sign=(g,x,y,z,w,h,txt,bg,fg,sz=.6)=>pic(g,x,y,z,w,h,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle=fg;c.lineWidth=H*.05;c.strokeRect(H*.07,H*.07,W-H*.14,H-H*.14);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.font=`${H*sz}px "Lilita One"`;c.fillText(txt,W/2,H*.54,W*.88)});
// ---------- base de escena
export function S(o){const s=new THREE.Scene();s.background=new THREE.Color(o.bot);s.fog=new THREE.Fog(o.bot,o.f0??14,o.f1??60);
 if(o.top){const d=new THREE.Mesh(new THREE.SphereGeometry(90,24,12),new THREE.ShaderMaterial({side:1,depthWrite:false,fog:false,uniforms:{a:{value:new THREE.Color(o.top)},b:{value:new THREE.Color(o.bot)}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b;varying vec3 p;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(0.,.55,p.y)),1.);\n#include <colorspace_fragment>\n}'}));s.add(d)}
 s.add(new THREE.HemisphereLight(o.hs||'#8f86e8',o.hg||'#8a6a86',(o.hi??1.75)*1.3));
 const l=new THREE.DirectionalLight(o.sc||'#ffd193',(o.si??3.3)*1.28);l.position.set(...(o.sun||[7,6,7]));l.castShadow=true;l.shadow.mapSize.set(2048,2048);const q=o.sr||9;Object.assign(l.shadow.camera,{left:-q,right:q,top:q,bottom:-q,near:.5,far:45});l.shadow.bias=-.0006;l.shadow.normalBias=.03;l.shadow.radius=3;s.add(l,l.target);l.target.position.set(...(o.tg||[0,0,-1]));
 if(o.floor){const f=add(s,new THREE.PlaneGeometry(160,160),o.floor,0,0,0);f.rotation.x=-Math.PI/2;f.castShadow=false}
 return s}
export const cloud=(s,x,y,z,k=1)=>{const g=grp(s,x,y,z);for(const [a,b,r] of[[-1,0,.7],[0,.25,1],[1.1,0,.75]]){const m=ball(g,a*k,b*k,0,r*k,new THREE.MeshLambertMaterial({color:'#fff3ea',emissive:'#66545c',fog:false}),2);m.castShadow=false}return g};
export const tree=(s,x,z,k=1,c='#5fa04e')=>{cyl(s,x,0,z,.1*k,.14*k,.9*k,'#7a5138',7);ball(s,x,1.3*k,z,.62*k,c);ball(s,x+.3*k,1.0*k,z+.2*k,.4*k,c)};
export const tufts=(s,n,c,x0,x1,z0,z1)=>{const m=new THREE.InstancedMesh(new THREE.ConeGeometry(.05,.22,4),M(c),n),o=new THREE.Object3D();for(let i=0;i<n;i++){o.position.set(lerp(x0,x1,rnd()),.09,lerp(z0,z1,rnd()));o.rotation.set((rnd()-.5)*.6,rnd()*3,(rnd()-.5)*.6);o.scale.setScalar(.6+rnd());o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.receiveShadow=true;s.add(m)};
export const win=(g,x,y,z,w,h,fr='#fff4e0',gl='#6f9fc9')=>{box(g,x,y,z,w+.12,h+.12,.06,fr);box(g,x,y+.06,z+.03,w,h,.06,gl);box(g,x,y+.06,z+.05,.05,h,.06,fr);box(g,x,y+h/2,z+.05,w,.05,.06,fr)};
export function house(s,x,z,w,h,d,c,roof,ry=0,door){const g=grp(s,x,0,z,ry);box(g,0,0,0,w,h,d,c);const r=prism(g,0,h,0,w+.35,w*.42,d+.3,roof);const fl=Math.floor((h-.6)/1.0);for(let i=0;i<fl;i++)for(const k of[-1,1])if(!(i==0&&door))win(g,k*w*.24,.55+i*1.05,d/2,w*.22,.55);if(door)box(g,0,0,d/2,.55,1.05,.08,door);return g}
export function room(s,wall,floor,trim,o={}){const z=o.z??-2.6;box(s,0,0,z-.1,14,7,.2,wall);box(s,-(o.w||3.6),0,0,.2,7,14,wall);box(s,0,0,z+.03,14,.28,.1,trim);box(s,0,1.25,z+.02,14,.08,.08,trim);for(let i=-12;i<12;i++)box(s,i*.5+.25,-.1,0,.47,.1,12,i%2?floor:new THREE.Color(floor).multiplyScalar(.88).getStyle())}
export function desk(s,x,z,c='#8a4f32',w=1.9){const g=grp(s,x,0,z);box(g,0,.78,0,w,.1,.8,c);box(g,-w/2+.28,0,0,.42,.78,.7,c);box(g,w/2-.28,0,0,.42,.78,.7,c);for(const k of[-1,1])for(const y of[.15,.45]){box(g,k*(w/2-.28),y,.36,.34,.24,.03,'#a8683f');ball(g,k*(w/2-.28),y+.12,.4,.03,'#e8c35a')}return g}
export function lamp(g,x,y,z){cyl(g,x,y,z,.12,.14,.05,'#2f5d50');cyl(g,x,y,z,.02,.02,.42,'#d8b04a');const c=cyl(g,x,y+.36,z,.1,.22,.2,new THREE.MeshLambertMaterial({color:'#3f8f6d',emissive:'#27583f'}))}
export function flat(s,tex,w,h){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h).translate(0,h/2,0),new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.35,side:2}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:tex,alphaTest:.5,side:2});s.add(m);return m}
export const cam=new THREE.PerspectiveCamera(50,VW/VH,.1,200);
export const shot=(T,a,b,p0,p1,l0,l1,fov=50)=>{const k=lerp(seg(T,a,b),ez(seg(T,a,b)),.5);cam.fov=fov;cam.position.set(...p0.map((v,i)=>lerp(v,p1[i],k)));cam.updateProjectionMatrix();cam.lookAt(...l0.map((v,i)=>lerp(v,l1[i],k)))};
// ---------- overlay
export function txt(t,x,y,sz,o={}){G.save();G.translate(x,y);G.rotate(o.r||0);const k=o.k??1;G.scale(k,k);G.font=`${sz}px "Lilita One"`;G.textAlign='center';G.textBaseline='middle';G.lineJoin='round';
 if(o.box){const w=G.measureText(t).width+sz*.7;G.fillStyle=o.box;G.strokeStyle=o.bs||K;G.lineWidth=sz*.1;G.beginPath();G.roundRect(-w/2,-sz*.68,w,sz*1.32,sz*.18);G.fill();G.stroke()}
 if(!o.flat){G.strokeStyle=K;G.lineWidth=sz*.22;G.shadowColor='rgba(20,10,40,.45)';G.shadowOffsetY=sz*.07;G.strokeText(t,0,0);G.shadowColor='transparent'}G.fillStyle=o.c||'#fff';G.fillText(t,0,0);G.restore()}
export function stamp(t,T,t0,x,y,sz,r,col){if(T<t0)return;const k=lerp(2.6,1,out(seg(T,t0,t0+.12)));G.save();G.globalAlpha=cl((T-t0)/.06);G.translate(x,y);G.rotate(r);G.scale(k,k);G.font=`${sz}px "Lilita One"`;const w=G.measureText(t).width+sz*.6;G.fillStyle='rgba(255,246,228,.94)';G.strokeStyle=col;G.lineWidth=sz*.1;G.beginPath();G.roundRect(-w/2,-sz*.7,w,sz*1.36,sz*.12);G.fill();G.stroke();G.fillStyle=col;G.textAlign='center';G.textBaseline='middle';G.fillText(t,0,sz*.04);G.restore()}
export const tag=(t,T,a,b,y=250,c='#ffd23f')=>{if(T<a||T>b)return;txt(t,VW/2,y,92,{k:pop(T,a)*(1-ez(seg(T,b-.12,b))),box:c,c:K,flat:1})};
export const voz={E:0}; // energía de la voz en este cuadro, para mover la boca
// SH: [segundo de inicio, escenario, variante]; claves: palabras que salen en amarillo
export function arrancar({sets,SH,claves}){const inst={};
window.frame=i=>{const T=data.T[i],t=i/data.fps;voz.E=.6*data.E[i]+.4*(data.E[i-1]||0);let k=0;while(k<SH.length-1&&T>=SH[k+1][0])k++;const [t0,n,m]=SH[k];const q=inst[n]??=sets[n]();
 q.u(T,m);const p=Math.max(0,1-(T-t0)/.22);cam.fov*=1-.05*p*p;cam.setViewOffset(VW,VH,0,VH*.055,VW,VH);R.render(q.s,cam);
 G.setTransform(1,0,0,1,0,0);G.drawImage(R.domElement,0,0);
 const g=G.createRadialGradient(VW/2,VH*.45,VH*.35,VW/2,VH*.48,VH*.72);g.addColorStop(0,'rgba(40,20,70,0)');g.addColorStop(1,'rgba(40,20,70,.24)');G.fillStyle=g;G.fillRect(0,0,VW,VH);
 q.o?.(T,m);
 const c=data.caps.find(c=>t>=c[1]-.02&&t<c[2]-.02);if(c){const z=.72+.28*back((t-c[1]+.03)/.16);const hot=claves.test(c[0]);let sz=132;G.font=`${sz}px "Lilita One"`;const w=G.measureText(c[0]).width;if(w>900)sz*=900/w;txt(c[0],VW/2,VH*.772,sz,{k:z,c:hot?'#ffd72e':'#fff'})}
 return out2.toDataURL('image/jpeg',.93)};
window.ready=data.n;
}
