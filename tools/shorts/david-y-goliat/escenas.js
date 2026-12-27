// David y Goliat (1 Samuel 17). Todos los tiempos T están en segundos de voz.mp3, no del video final.
import {THREE,SP,Char,cut,props,shape,K,S,M,add,box,cyl,ball,grp,prism,cv,flat,cloud,tree,tufts,rnd,cam,shot,tag,stamp,txt,G,VW,VH,voz,arrancar,lerp,cl,seg,ez,out,back,pop} from '../motor/kit.js';
Object.assign(SP,{
 david:{skin:'#eeb98c',hs:'curl',hairc:'#8a4526',browc:'#6b3018',coat:'#f6ead0',sleeve:'#f6ead0',tunic:1,sash:'#d8503f',strap:'#9a6236',pants:'#eeb98c',shoes:'#8a5630'},
 davidArmado:{skin:'#eeb98c',hat:'bronze',hatc:'#c98f3c',browc:'#6b3018',coat:'#c98f3c',sleeve:'#c98f3c',tunic:1,scales:1,skirt:'#9c3b34',pants:'#eeb98c',shoes:'#8a5630'},
 goliat:{skin:'#dfa076',hat:'bronze',hatc:'#c98f3c',crest:'#c2333a',browc:'#2a1a1c',coat:'#b87a34',sleeve:'#dfa076',tunic:1,scales:1,skirt:'#7d2f36',beard:'#2f2024',pants:'#b87a34',shoes:'#5a3a2a'},
 saul:{skin:'#eab58e',hat:'crown',hair:'#5a3b2b',hs:'low',beard:'#5a3b2b',browc:'#3f2820',coat:'#e9d3a4',sleeve:'#6d4aa3',cape:'#6d4aa3',tunic:1,sash:'#ffc93c',pants:'#eab58e'},
 sold1:{skin:'#efbd95',hat:'cap',hatc:'#8d6a48',coat:'#4a7fb5',tunic:1,sash:'#8a5630',beard:'#4a2f26',browc:'#3a231c',pants:'#efbd95'},
 sold2:{skin:'#d99f74',hat:'cap',hatc:'#77808c',coat:'#5b9a86',tunic:1,sash:'#8a5630',stache:'big',stachec:'#2f2024',browc:'#2f2024',pants:'#d99f74'},
 sold3:{skin:'#f2c7a0',hat:'cloth',hatc:'#e6d6b4',band:'#4a7fb5',coat:'#4a7fb5',tunic:1,sash:'#c2402f',browc:'#7a4a2c',pants:'#f2c7a0'},
 filis:{skin:'#dfa076',hat:'bronze',hatc:'#8f7a5a',crest:'#7d2f36',coat:'#8a4a3c',tunic:1,scales:1,pants:'#dfa076'}
});
// ---------- piezas de esta historia
const oveja=()=>cv(300,240,c=>{c.lineJoin='round';c.strokeStyle=K;c.lineWidth=20;c.lineCap='round';for(const x of[100,130,185,212]){c.beginPath();c.moveTo(x,170);c.lineTo(x,226);c.stroke()}
 const P=[[90,120,40],[120,85,42],[165,78,44],[205,105,42],[205,145,38],[160,160,42],[110,155,40]];c.lineWidth=16;for(const[x,y,r]of P){c.beginPath();c.arc(x,y,r,0,7);c.stroke()}c.fillStyle='#fff8ea';for(const[x,y,r]of P){c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.fillRect(100,90,110,70);
 shape(c,'#5a4650',g=>g.ellipse(240,104,32,40,-.25,0,7),9);shape(c,'#5a4650',g=>g.ellipse(204,82,20,11,.5,0,7),8);c.fillStyle='#fff';c.beginPath();c.arc(246,96,11,0,7);c.fill();c.fillStyle=K;c.beginPath();c.arc(249,97,6,0,7);c.fill();shape(c,'#fff8ea',g=>g.arc(226,62,20,0,7),8)});
const perro=()=>cv(320,320,c=>{c.lineCap='round';c.strokeStyle=K;c.lineWidth=36;c.beginPath();c.moveTo(80,250);c.quadraticCurveTo(28,215,44,170);c.stroke();c.strokeStyle='#c98a4e';c.lineWidth=17;c.stroke();
 shape(c,'#c98a4e',g=>{g.moveTo(74,300);g.quadraticCurveTo(70,185,150,165);g.lineTo(206,180);g.quadraticCurveTo(232,240,222,300);g.closePath()},12);shape(c,'#f3dcb5',g=>g.ellipse(172,262,34,38,0,0,7),0);for(const x of[160,206])shape(c,'#f3dcb5',g=>g.ellipse(x,298,24,14,0,0,7),9);
 shape(c,'#c98a4e',g=>g.arc(175,112,76,0,7),12);for(const k of[-1,1])shape(c,'#7a4a2c',g=>g.ellipse(175+k*76,108,22,48,k*.25,0,7),11);shape(c,'#f3dcb5',g=>g.ellipse(175,142,38,29,0,0,7),0);
 for(const k of[-1,1]){c.fillStyle=K;c.beginPath();c.ellipse(175+k*30,100,10,14,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(178+k*30,95,4,0,7);c.fill();c.strokeStyle=K;c.lineWidth=8;c.beginPath();c.moveTo(175+k*44,76);c.lineTo(175+k*20,68-(k>0?10:0));c.stroke()}
 shape(c,K,g=>g.ellipse(175,127,14,10,0,0,7),0);c.lineWidth=7;c.beginPath();c.moveTo(160,156);c.quadraticCurveTo(175,148,190,156);c.stroke()});
const estrella=()=>cv(120,120,c=>{shape(c,'#ffd72e',g=>{for(let i=0;i<10;i++){const a=i*Math.PI/5,r=i%2?22:50;g.lineTo(60+Math.sin(a)*r,60-Math.cos(a)*r)}g.closePath()},8)});
function tienda(s,x,z,k,c,c2,ry=0){const g=grp(s,x,0,z,ry);g.scale.setScalar(k);const m=prism(g,0,0,0,2.6,2,2.6,c);prism(g,0,0,1.31,.9,1.35,.04,'#4a3040');for(const q of[-1,1]){const b=box(g,q*.66,.95,0,.3,.06,2.66,c2);b.rotation.z=-q*.99}cyl(g,0,1.95,1.25,.03,.03,.5,'#7a5138',6);return g}
const vasija=(s,x,z,k=1,c='#c4683f')=>{const g=grp(s,x,0,z);g.scale.setScalar(k);const p=[[.02,0],[.24,0],[.44,.3],[.46,.6],[.3,.9],[.24,1],[.3,1.1]].map(q=>new THREE.Vector2(...q));add(g,new THREE.LatheGeometry(p,18),new THREE.MeshLambertMaterial({color:c,side:2}),0,0,0);cyl(g,0,.52,0,.465,.465,.09,'#f0c668',18);return g};
const roca=(s,x,z,r,c='#b39a94')=>{const m=ball(s,x,r*.35,z,r,c,1);m.scale.y=.8;m.rotation.set(x,z,r);return m};
const ondas=(s,n,c='#ffe08a')=>[...Array(n)].map(()=>{const m=new THREE.Mesh(new THREE.TorusGeometry(1,.035,8,40),new THREE.MeshBasicMaterial({color:c,transparent:true}));s.add(m);return m});
const temblor=(T,t0,f=.12)=>{const d=T-t0;if(d>0&&d<.6){const k=f*Math.exp(-d*7);cam.position.x+=Math.sin(d*70)*k;cam.position.y+=Math.cos(d*83)*k}};
const contraluz=(x,y,n=16)=>{const g=G.createRadialGradient(x,y,20,x,y,1300);g.addColorStop(0,'rgba(255,240,180,.75)');g.addColorStop(.35,'rgba(255,225,150,.28)');g.addColorStop(1,'rgba(255,225,150,0)');return g};
const rayos=(T,x,y,k=1)=>{G.save();G.globalCompositeOperation='screen';G.globalAlpha=k;G.fillStyle=contraluz(x,y);for(let i=0;i<16;i++){const a=i*Math.PI/8+T*.07;G.beginPath();G.moveTo(x,y);G.arc(x,y,1700,a,a+.17);G.closePath();G.fill()}G.fillRect(0,0,VW,VH);G.restore()};
const sets={};
// ================= VALLE DE ELA: 0 gancho · 1 cuarenta días · 2 burla · 3 respuesta · 4 honda y caída · 5 después
sets.valle=()=>{const s=S({top:'#4f86e6',bot:'#ffd6a0',floor:'#c9b06a',f0:20,f1:75,sr:11});tufts(s,900,'#93a048',-9,9,-11,4);
 for(const[x,z,r,c]of[[-13,-22,10,'#a9a85a'],[13,-24,12,'#b99a58'],[0,-42,14,'#c2aa72'],[-24,-36,16,'#9aa062']])ball(s,x,-r*.5,z,r,c,3).castShadow=false;
 // ejército filisteo al fondo
 const mk=[cut('filis',{armR:40,elR:60,propR:'spear',brow:-1,smile:-.3}),cut('filis',{armR:20,armL:50,elL:-80,smile:.8}),cut('filis',{armR:35,elR:70,propR:'spear',mouth:.6})];
 const fila=[];for(let i=0;i<15;i++){const r=i<7?0:1,m=mk[i%3]();m.scale.setScalar(.75);m.position.set((i-(r?11:3))*(1.15),r*.5,-6.2-r*1.4);s.add(m);fila.push(m);if(r)box(s,m.position.x,0,-7.6,1.2,.5,1.2,'#b79a5c')}
 for(const[x,z,k,c]of[[-6,-11,1.5,'#b5523d'],[-2.4,-12.5,1.7,'#e0a04e'],[2,-12.5,1.6,'#b5523d'],[6,-11,1.5,'#e0a04e']])tienda(s,x,z,k,c,'#fff1d8');
 roca(s,-2.6,-1.4,.5);roca(s,3.1,-2.4,.8);roca(s,2.4,1.1,.25);roca(s,-1.9,1.7,.18);
 const n1=cloud(s,-6,14,-32,2.2),n2=cloud(s,8,18,-36,2.4);
 const sol=add(s,new THREE.SphereGeometry(2.2,20,14),new THREE.MeshBasicMaterial({color:'#fff0b0',fog:false}),0,0,-50);sol.castShadow=false;
 const g=new Char('goliat',s,2.3,2),d=new Char('david',s,.82),lv=flat(s,oveja(),.85,.68),pr=flat(s,perro(),1.15,1.15),an=ondas(s,4);
 const pie=new THREE.Group();s.add(pie);const pd=cv(220,200,c=>{c.translate(110,130);c.scale(1.6,1.6);props.stone(c)});const pi=new THREE.Mesh(new THREE.PlaneGeometry(.34,.31),new THREE.MeshBasicMaterial({map:pd,transparent:true,alphaTest:.3,side:2}));s.add(pi);
 const te=estrella(),est=[...Array(5)].map(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.5,.5),new THREE.MeshBasicMaterial({map:te,transparent:true,alphaTest:.3,side:2}));s.add(m);return m});
 const pol=[...Array(14)].map((_,i)=>{const m=ball(s,0,0,0,.5,new THREE.MeshLambertMaterial({color:'#f0dcae',transparent:true}),2);m.castShadow=m.receiveShadow=false;return m});
 // regla para medirlo
 const reg=grp(s,-1.42,0,-1.2);box(reg,0,0,0,.3,4.62,.06,'#fff1d8');for(let i=1;i<24;i++)box(reg,i%4?.07:0,i*.19,.035,i%4?.14:.28,.03,.01,'#5a3a2a');
 return{s,u(T,m){lv.visible=pr.visible=pi.visible=reg.visible=false;an.forEach(r=>r.visible=false);est.forEach(e=>e.visible=false);pol.forEach(e=>e.visible=false);n1.position.x=-6+T*.05;
  sol.position.set(-14,24,-60);fila.forEach((f,i)=>{f.position.y=(i<7?0:.5)+(m==2?Math.abs(Math.sin(T*9+i))*.22:0)});
  if(m==0){const p=pop(T,2.75,.32);reg.visible=true;reg.scale.y=Math.max(.01,ez(seg(T,.75,1.55)));
   g.set(T,.55,-1.2,{armR:34,elR:52,propR:'spear',armL:38,elL:-92,brow:-1,smile:-.5,look:T>2.9?-26:0,ly:T>2.9?16:0,mouth:0});
   d.set(T,-.62,1.25,{hide:p<=0,k:Math.max(.01,p),armR:lerp(20,140,cl(p)),elR:10,armL:24,elL:-90,smile:1,mouth:T<4.3?.45:0,brow:.8,propR:'sling',sq:T>2.9&&T<3.3?.1*Math.sin((T-2.9)*24)*Math.exp(-(T-2.9)*5):0});
   lv.visible=p>0;lv.position.set(-1.42,Math.abs(Math.sin(T*8))*.1,1.0);lv.scale.setScalar(Math.max(.01,pop(T,3.3,.3)));
   if(T<2.72)shot(T,0,2.6,[.2,.55,4.6],[0,1.0,8.8],[.55,1.4,-1.2],[.1,2.5,-1],54);else shot(T,2.72,4.65,[-.5,.9,7.4],[-.25,1.15,8.3],[-.15,2.0,0],[-.05,2.2,0],52)}
  if(m==1){const q=cl(seg(T,4.7,7.2)),a=q*Math.PI*8;const gr=T>7.25;if(!gr)sol.position.set(-Math.cos(a)*13,Math.abs(Math.sin(a))*24+1,-60);
   const v=gr?voz.E:.35+.3*Math.abs(Math.sin(T*13));
   g.set(T,.15,-1.2,{armR:gr?48:34,elR:gr?70:52,propR:'spear',armL:gr?70+Math.sin(T*10)*14:128,elL:gr?-70:-150,brow:-1,smile:0,mouth:T<9.35?.35+v*.65:0,ly:-4,tilt:Math.sin(T*9)*2,wide:.3});
   d.set(T,0,0,{hide:1});an.forEach((r,i)=>{const k=((T*1.3)+i/4)%1;r.visible=T<9.35;r.position.set(.15,3.05,-1+k);r.scale.setScalar(.35+k*2.6);r.material.opacity=(1-k)*.8});
   if(gr){shot(T,7.25,9.4,[-.5,1.1,5.2],[-.1,2.0,3.9],[.15,2.7,-1.2],[.15,3.0,-1.2],54);temblor(T,7.3,.08);temblor(T,8.6,.08)}else shot(T,4.65,7.25,[1.0,.8,8.6],[.4,1.0,8.0],[0,2.35,-1],[.1,2.4,-1],52)}
  if(m==2){const la=T<22.5,ha=Math.sin(T*26);
   g.set(T,.62,-1.2,{armR:34,elR:52,propR:'spear',armL:la?40:lerp(40,66,ez(seg(T,22.6,22.9))),elL:la?-105:-70+Math.sin(T*9)*16,laugh:la,mouth:la?.65+.35*ha:voz.E*.95,smile:la?1:0,brow:la?1:-1,bob:la?ha*8:0,tilt:la?6:-3,look:la?-8:-24,ly:la?-6:14});
   d.set(T,-1.0,1.3,{armR:50,elR:70,propR:'staff',armL:16,smile:-.1,look:20,ly:-12,brow:T>24.5?-.8:.4});
   const p=pop(T,23.2,.28);pr.visible=p>0;pr.position.set(.62,0,1.7);pr.scale.set(Math.max(.01,p),Math.max(.01,p*(1+.03*Math.sin(T*12))),1);pr.rotation.z=T>23.75?.16*ez(seg(T,23.75,24)):0;
   shot(T,21.3,25.6,[.9,.9,8.2],[-.2,1.05,7.3],[0,2.2,-.5],[-.1,1.95,-.3],52)}
  if(m==3){g.set(T,0,0,{hide:1});const h=T>26.95;
   d.set(T,0,.4,{armR:h?lerp(20,52,ez(seg(T,26.95,27.3))):18,elR:h?85:8,propR:'sling',armL:h?26+Math.sin(T*5)*6:20,elL:h?-28:-6,smile:.15,brow:-.75,mouth:h&&T<29.3?voz.E:0,look:h?6:14,ly:-6});
   shot(T,25.6,29.45,[.5,.42,4.1],[-.05,.62,2.75],[0,1.1,.4],[0,1.22,.4],50)}
  if(m==4){const hit=31.92,vu=seg(T,30.62,hit),f=seg(T,32.2,32.72);
   if(T<30.62){g.set(T,1.75,-4.6,{armR:34,elR:52,propR:'spear',armL:38,elL:-92,brow:-1,smile:-.4,look:-20});d.set(T,-.05,.5,{armR:150,elR:18,propR:'spin',spin:T*(14+8*seg(T,29.4,30.5)),armL:70,elL:-20,brow:-1,smile:.2,mouth:T>30.45?.5:0,sw:Math.sin(T*16)*3});
    shot(T,29.45,30.62,[-.5,.7,4.9],[.1,.8,4.4],[.05,1.6,.3],[.05,1.65,.3],54)}
   else{d.set(T,-1.05,1.7,{hide:T<hit,armR:150,elR:-10,propR:'sling',armL:30,smile:.6,look:20,ly:-10,brow:.5});
    const gx=lerp(.4,-2.75,ez(f)),b=T>hit;const d0=T-hit;
    g.set(T,gx,-1.2,{armR:T<hit?34:lerp(34,120,seg(d0,0,.12)),elR:b?0:52,propR:b?null:'spear',armL:b?lerp(40,120,seg(d0,0,.12)):40,elL:b?0:-90,wide:1,blink:T>32.15?1:0,mouth:T>31.1?.7:.2,smile:T>31.1?-1:-.3,brow:T>31.1?1:-1,ly:T>31.1&&!b?-14:0,tilt:b?-14*Math.exp(-d0*3):0,rz:-Math.PI/2*f*f+(b&&f==0?Math.sin(d0*22)*.06:0),y:lerp(0,1.3,f*f),hatY:b?-26*Math.exp(-d0*5):0});
    pi.visible=true;if(!b){pi.position.set(lerp(-.5,.4,vu),lerp(1.5,3.75,vu)+Math.sin(vu*Math.PI)*.5,lerp(5.2,-.4,vu));pi.scale.setScalar(1.5);pi.rotation.z=T*22}else{pi.position.set(.4+d0*1.8,3.75+d0*3-9*d0*d0,-.3);pi.rotation.z=T*22;pi.visible=pi.position.y>0}
    est.forEach((e,i)=>{const a=i*1.256+.3;e.visible=b&&d0<.5;e.position.set(.4+Math.cos(a)*d0*5,3.7+Math.sin(a)*d0*5,-.2);e.rotation.z=T*8});
    const t2=T-32.72;pol.forEach((p,i)=>{const a=i/14*Math.PI*2;p.visible=t2>0;const k=out(cl(t2/.7));p.position.set(.6+Math.cos(a)*(1.2+k*1.6),.2+k*.5,-.6+Math.sin(a)*.9);p.scale.setScalar(.5+k*1.1);p.material.opacity=Math.max(0,.85-t2*1.2)});
    if(!b)shot(T,30.62,hit,[-.4,1.7,7.4],[.2,2.9,3.6],[.3,2.4,-1.2],[.4,3.2,-1.2],54);else shot(T,hit,33.1,[-.1,1.35,7.6],[0,1.2,7.9],[.1,2.4,-1],[.1,1.95,-1],54);temblor(T,hit,.2);temblor(T,32.72,.25)}}
  if(m==5){g.set(T,-3.25,-.9,{rz:-Math.PI/2,y:1.3,blink:1,smile:0,mouth:.25,brow:1,armL:30,armR:40});
   d.set(T,-.35,1.35,{armR:22,armL:22,smile:.9,brow:.8,look:T<34?22*Math.sin((T-33)*5):0,ly:T<34?-8:0,armR:T>34?70:22,elR:T>34?95:8,propR:'sling'});
   lv.visible=true;const j=Math.abs(Math.sin(T*7));lv.position.set(-1.45,2.02+j*.32,-.8);lv.scale.set(1,1-.12*(1-j),1);
   est.forEach((e,i)=>{const a=T*3.4+i*1.256;e.visible=true;e.position.set(0.55+Math.cos(a)*.95,2.85+Math.sin(a)*.24,-.8+Math.sin(a)*.6);e.rotation.z=Math.sin(T*5+i)*.3});
   shot(T,33.1,34.75,[.35,.95,7.9],[-.1,1.05,7.2],[-.1,1.75,0],[-.1,1.65,0],52)}},
 o(T,m){if(m==0){tag('2.9 METROS',T,1.55,2.7,205)}
  if(m==1&&T<7.25){const n=Math.max(1,Math.round(lerp(1,40,ez(seg(T,4.85,6.6)))));txt('DÍA '+n,VW/2,215,120,{k:pop(T,4.75)*(n==40?1+.08*Math.sin((T-6.6)*22)*Math.exp(-Math.max(0,T-6.6)*5):1),box:n==40?'#ff6b4a':'#ffd23f',c:n==40?'#fff':K,flat:1})}
  if(m==3)rayos(T,VW/2,-120,.3+.25*ez(seg(T,26.9,28.6)));
  if(m==4&&T>31.92&&T<32.75){const k=back(seg(T,31.92,32.05)),q=1-ez(seg(T,32.55,32.75));G.save();G.translate(VW*.5,300);G.rotate(-.1);G.scale(k*q*.8,k*q*.8);shape(G,'#ff6b2e',g=>{for(let i=0;i<28;i++){const a=i*Math.PI/14,r=i%2?270:400;g.lineTo(Math.sin(a)*r*1.12,Math.cos(a)*r*.72)}g.closePath()},16);shape(G,'#ffd72e',g=>{for(let i=0;i<28;i++){const a=i*Math.PI/14+.1,r=i%2?215:320;g.lineTo(Math.sin(a)*r*1.12,Math.cos(a)*r*.72)}g.closePath()},0);txt('¡PUM!',0,6,190,{c:'#fff'});G.restore()}
  if(m==4&&T>31.92&&T<31.99){G.fillStyle='rgba(255,255,255,.35)';G.fillRect(0,0,VW,VH)}}}};
// ================= CAMPAMENTO DE ISRAEL: 0 se esconden · 1 llega David
sets.campo=()=>{const s=S({top:'#4f8fe8',bot:'#ffd9a4',floor:'#bfae62',f0:18,f1:70});tufts(s,700,'#8a9a46',-7,7,-9,4);
 for(const[x,z,r,c]of[[-9,-26,9,'#9aa85a'],[9,-30,12,'#a9a058'],[0,-40,14,'#b8b070']])ball(s,x,-r*.55,z,r,c,3).castShadow=false;
 tienda(s,-2.6,-5.2,1.35,'#4a7fb5','#fff1d8',.2);tienda(s,2.5,-5.6,1.4,'#f0dcb0','#4a7fb5',-.2);tienda(s,0,-8.4,1.4,'#6d4aa3','#ffc93c');tienda(s,-5.5,-9,1.3,'#f0dcb0','#c2402f');tienda(s,5.6,-9,1.3,'#4a7fb5','#fff1d8');
 cyl(s,0,0,-3.4,.05,.06,3.4,'#7a5138',7);const ban=[...Array(8)].map((_,i)=>box(s,.12+i*.15,2.5,-3.4,.155,.75,.03,i%2?'#4a7fb5':'#5b90c6'));
 vasija(s,-1.12,.35,1.12);vasija(s,-1.75,-.1,.7,'#a9552f');const rc=roca(s,1.2,.3,.72);const esc=pic0(s,.08,.75);cloud(s,-5,13,-30,2);cloud(s,7,16,-35,2.4);tree(s,4.6,-4.2,1.7,'#7d9a4a');
 function pic0(s,x,z){const m=flat(s,cv(280,280,c=>{c.translate(140,140);c.scale(1.1,1.1);props.shield(c)}),1.02,1.02);m.position.set(x,0,z);return m}
 const A=['sold1','sold3','sold2'].map(n=>new Char(n,s,.92)),X=[-1.12,.08,1.2],Z=[.02,.3,-.2],d=new Char('david',s,.86),lv=flat(s,oveja(),.8,.64);
 return{s,u(T,m){ban.forEach((b,i)=>b.position.z=-3.4+Math.sin(T*6-i*.7)*.03*i);const k0=ez(seg(T,10.3,10.62));
  // al decir "almuerzo" se asoman
  const as=m==1?back(seg(T,14.1,14.35)):0;
  A.forEach((a,i)=>{const mi=m==0&&T>10.95?.5*ez(seg(T,10.95+i*.05,11.2)):0;const w=Math.sin(T*46+i)*.018;let y=m==0?lerp(-1.42*k0,[-.12,-.3,-.42][i],mi*2)+(k0==0?Math.max(0,Math.sin(seg(T,10.05,10.35)*Math.PI))*.35:0):lerp(-1.12,-.3,as);
   const j=m==1&&T>14.3?Math.abs(Math.sin(T*11+i))*.14:0;
   a.set(T,X[i]+(m==0||as==0?w:0),Z[i],{y:y+j,armL:m==0&&!k0?100:as?140:20,elL:m==0&&!k0?120:0,armR:m==0&&!k0?100:as?140:20,elR:m==0&&!k0?120:0,mouth:m==0?(k0?0:.7):as?.9:0,smile:m==0?-1:as?1:-.6,brow:1,wide:1,look:m==0?Math.sin(T*9+i)*16:i==0?16:i==2?-22:-6,sweat:m==0?(T*1.4+i*.3)%1:0,blink:0})});
  d.m.visible=lv.visible=false;
  if(m==0){shot(T,9.4,11.6,[.5,1.15,5.6],[0,1.05,4.9],[0,1.25,0],[0,.95,0],52)}
  else{const x=lerp(2.6,.62,seg(T,11.6,13.05)),w=T<13.05;d.set(T,x-.55,1.55,{flip:0,walk:w?T*13:null,armR:w?34:lerp(34,112,back(seg(T,13.9,14.2))),elR:w?-10:0,propR:'basket',armL:w?20+Math.sin(T*13)*22:T>13.2?120+Math.sin(T*15)*14:16,elL:T>13.2?10:0,smile:1,mouth:T>13.2&&T<14.7?voz.E*.9:0,look:w?-18:0,brow:.8});
   lv.visible=true;lv.scale.x=-1;const q=lerp(3.6,1.25,seg(T,11.7,13.4));lv.position.set(q,T<13.4?Math.abs(Math.sin(T*12))*.13:0,1.75);
   shot(T,11.6,15,[.6,1.0,6.4],[.0,1.05,5.5],[.15,1.35,0],[.05,1.25,.3],52)}},
 o(T,m){if(m==1){tag('BELÉN EXPRESS',T,13.3,14.95,330)}}}};
// ================= TIENDA DEL REY
sets.rey=()=>{const s=S({bot:'#5a3a52',hi:1.9,hs:'#c3a6f0',si:3.2,sun:[5,7,8],f0:30,f1:80});
 for(let i=-14;i<15;i++){const p=box(s,i*.42,0,-3+Math.cos(i*Math.PI)*.04,.42,7,.1,i%2?'#8f5fb5':'#e8d2a0');p.castShadow=false}for(const k of[-1,1])for(let i=0;i<10;i++)box(s,k*3.3,0,-3+i*.6,.1,7,.6,i%2?'#8f5fb5':'#e8d2a0');
 box(s,0,-.1,0,14,.1,14,'#b98a5c');box(s,0,0,.1,4.2,.03,3.4,'#b5343f');box(s,0,.03,.1,3.8,.02,3,'#d9574a');for(let i=0;i<7;i++){const q=box(s,-1.5+i*.5,.05,.1,.24,.01,.24,'#ffd06a');q.rotation.y=.785}
 for(const x of[-2.6,2.6])cyl(s,x,0,-2.2,.08,.1,6,'#8a5630',10);
 const tr=grp(s,1.55,0,-1.9);box(tr,0,0,0,1.5,.6,1.1,'#d9a648');box(tr,0,.6,-.45,1.5,1.9,.2,'#d9a648');box(tr,0,.6,0,1.2,.12,.9,'#b5343f');for(const x of[-.7,.7])ball(tr,x,2.6,-.45,.16,'#ffd25a');
 vasija(s,-2.15,-1.7,1.1);vasija(s,-1.6,-2.1,.75,'#a9552f');
 const lam=grp(s,0,3.5,-1.6);cyl(lam,0,0,0,.35,.12,.2,'#d8b04a');const lz=ball(lam,0,.3,0,.14,new THREE.MeshBasicMaterial({color:'#ffe08a'}));cyl(lam,0,.2,0,.01,.01,4,'#3b3540');
 const d=new Char('david',s,.9),a=new Char('davidArmado',s,.9),r=new Char('saul',s,1.06);
 return{s,u(T){lam.rotation.z=Math.sin(T*2)*.05;const on=T>15.95,cae=seg(T,17.92,18.2),w=T>16.95&&T<17.92;
  const x=w||T>17.9?lerp(-.72,-.3,seg(T,16.95,17.92)):-.72;
  d.set(T,-.72,.3,{hide:on,look:18,ly:-6,smile:.6,brow:.8,armL:16,armR:18});
  const im=T>15.95?Math.exp(-(T-15.95)*8)*Math.cos((T-15.95)*26):0;
  a.set(T,x,.3,{hide:!on,hatY:T<16.55?lerp(-60,54,cl(pop(T,16.1,.2)))+0:54+(w?Math.abs(Math.sin(T*15))*10:0),sq:.14*im,armL:w?74+Math.sin(T*15)*20:40,elL:w?20:0,armR:w?74-Math.sin(T*15)*20:40,elR:w?20:0,walk:w?T*15:null,sw:w?Math.sin(T*15)*13:0,smile:-.7,mouth:cae>0?.4:0,rz:Math.PI/2*cae*cae,y:.34*cae*cae+(cae==1?Math.max(0,Math.sin((T-18.2)*18))*.08*Math.exp(-(T-18.2)*9):0)});
  if(cae>0)a.m.position.x=lerp(x,.95,cae);
  const ay=T>17.9;r.set(T,lerp(.85,1.2,seg(T,17.9,18.1)),-.35,{look:-20,armL:T<16.6?lerp(40,86,ez(seg(T,15.5,15.9))):ay?128:26,elL:T<16.6?0:ay?40:-100,mouth:ay?.4:T<16.6&&T>15.1?voz.E*.6:0,smile:ay?-.8:.7,brow:1,wide:ay?1:0,armR:ay?128:18,elR:ay?40:0,sweat:ay?(T*1.4)%1:0});
  shot(T,15,18.62,[.7,1.05,5.9],[.0,.95,5.2],[.1,1.45,0],[.05,1.25,0],52);temblor(T,18.18,.12);temblor(T,16.15,.05)},
 o(T){tag('TALLA: REY',T,16.3,17.75,330,'#fff1d8')}}};
// ================= ARROYO
sets.arroyo=()=>{const s=S({top:'#3f8ff0',bot:'#ffe0b0',floor:'#a9b45c',f0:20,f1:70});tufts(s,900,'#7f9a40',-7,7,-10,-1.2);tufts(s,200,'#7f9a40',-6,6,2.6,4);
 for(const[x,z,r,c]of[[-10,-26,10,'#9aa85a'],[9,-28,11,'#a9a058'],[0,-40,14,'#b8b070']])ball(s,x,-r*.55,z,r,c,3).castShadow=false;
 box(s,0,-.08,.95,40,.1,2.6,'#e6cf98');const ag=box(s,0,-.05,1.15,40,.1,1.7,'#4fa8d8');ag.castShadow=false;const br=[...Array(16)].map((_,i)=>{const b=box(s,0,.05,.45+(i%5)*.33,.5+rnd()*.5,.015,.05,'#d8f1ff');b.castShadow=false;b.userData=rnd()*9;return b});
 for(let i=0;i<34;i++){const x=-4+i*.24+rnd()*.1;ball(s,x,.04,i%2?.12+rnd()*.14:2.1+rnd()*.2,.09+rnd()*.1,['#b5b0c4','#d1c5bd','#9a93ab'][i%3]).scale.y=.65}
 tree(s,-2.7,-3.6,1.8,'#7d9a4a');tree(s,3,-4.6,2.1,'#6f9048');for(const x of[-2.1,-1.9,2,2.2,2.35])for(let i=0;i<3;i++){const c=cyl(s,x+i*.07,0,-.1-i*.1,.012,.018,.9+i*.2,'#6f8f3a',5);c.rotation.z=(i-1)*.12;}
 cloud(s,-4,12,-30,2);cloud(s,6,15,-34,2.2);const d=new Char('david',s,1),lv=flat(s,oveja(),.85,.68);
 const tp=cv(220,200,c=>{c.translate(110,130);c.scale(2,2);props.stone(c)}),ps=[...Array(5)].map((_,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.42,.38),new THREE.MeshBasicMaterial({map:tp,transparent:true,alphaTest:.3,side:2}));s.add(m);return m});
 const go=ondas(s,3,'#e4f6ff');
 return{s,u(T){br.forEach((b,i)=>{b.position.x=((b.userData+T*(.8+i%3*.2)+i)%9)-4.5});
  const ho=T>19.35;d.set(T,-.05,-.1,{armL:T>20.05?72:16,elL:T>20.05?-40:0,armR:ho?lerp(20,142,back(seg(T,19.4,19.65))):20,elR:ho?0:8,propR:ho?'sling':null,smile:.9,brow:.7,look:T>20.05?-12:ho?14:0,ly:T>20.05?-14:ho?-8:10,mouth:T>20.9?.5:0});
  lv.visible=true;lv.position.set(-1.35,0,-.45);lv.rotation.z=Math.sin(T*6)*.04;
  ps.forEach((p,i)=>{const t0=20.08+i*.17,k=seg(T,t0,t0+.3);p.visible=k>0;const a=lerp(-.95,.95,i/4);p.position.set(lerp(-.2,Math.sin(a)*1.02-.05,k),lerp(.1,1.92+Math.cos(a)*.4,out(k))+Math.sin(T*5+i)*.03,lerp(1.2,.35,k));p.scale.setScalar(k<1?back(k):1);p.rotation.z=(1-k)*6});
  go.forEach((r,i)=>{const k=cl((T-20.08-i*.2)/.7);r.visible=k>0&&k<1;r.rotation.x=Math.PI/2;r.position.set(-.2+i*.2,.07,1.2);r.scale.setScalar(.1+k*.6);r.material.opacity=1-k});
  shot(T,18.62,21.3,[-.5,.85,5.4],[.15,1.1,4.6],[0,1.35,0],[0,1.5,0],52)},
 o(T){for(let i=4;i>=0;i--){const t0=20.2+i*.17;if(T>=t0){txt(String(i+1),VW*.5,205,190,{k:.7+.3*back(cl((T-t0)/.14)),c:'#ffd72e'});break}}}}};
// ================= CIELO: cierre
sets.cielo=()=>{const s=S({top:'#3a4fb0',bot:'#ffb98a',floor:'#8f9a4c',f0:24,f1:90,sc:'#ffc080',sun:[5,5,7]});tufts(s,900,'#6f8238',-8,8,-9,4);
 const lo=ball(s,0,-7.55,-.6,8,'#9fae58',4);lo.castShadow=false;for(const[x,z,r,c]of[[-14,-26,12,'#7d8a58'],[14,-30,14,'#8a7f62'],[2,-48,18,'#8f86a0'],[-22,-50,20,'#7f7aa0']])ball(s,x,-r*.55,z,r,c,3).castShadow=false;
 const cs=[cloud(s,-7,11,-34,2),cloud(s,8,14,-38,2.6),cloud(s,-9,22,-44,3),cloud(s,10,27,-46,3)];
 const st=[...Array(70)].map(()=>{const m=new THREE.Mesh(new THREE.OctahedronGeometry(.09+rnd()*.12),new THREE.MeshBasicMaterial({color:'#fff6d8',fog:false,transparent:true}));m.position.set(-28+rnd()*56,20+rnd()*38,-52);s.add(m);return m});
 const d=new Char('david',s,.95),lv=flat(s,oveja(),.85,.68),l2=flat(s,oveja(),.62,.5),A=['sold1','sold3','sold2','saul'].map(n=>new Char(n,s,.8));
 return{s,u(T){cs.forEach((c,i)=>c.position.x+=0);const f=T>36.42;st.forEach((m,i)=>m.scale.setScalar(.7+.5*Math.sin(T*4+i*2)));
  const p=back(seg(T,36.5,36.85));d.set(T,0,.1,{y:.42,armL:lerp(18,142,p),elL:8,armR:lerp(T<36.4?48:18,142,p),elR:T<36.4?112:8,propR:T<36.4?null:'sling',smile:1,mouth:T>36.5&&T<38?.55:0,brow:.7,ly:lerp(-4,-20,ez(seg(T,35.4,36))),blink:T>38.7?1:0,look:0});
  const j=Math.abs(Math.sin(T*7));lv.position.set(-1.15,.36+(f?j*.22:0),.35);l2.position.set(1.0,.36+(f?Math.abs(Math.sin(T*8+1))*.2:0),.5);l2.scale.x=-1;
  A.forEach((a,i)=>{const t0=36.6+i*.1,x=[-1.95,-1.1,1.15,1.95][i];a.set(T,x,-1.5,{y:lerp(-1.6,.2,back(seg(T,t0,t0+.3)))+(T>t0+.3?Math.abs(Math.sin(T*9+i))*.16:0),hide:T<t0,armL:140,armR:140,elL:10*Math.sin(T*9+i),elR:-10*Math.sin(T*9+i),mouth:T<39?.8:0,smile:1,brow:1})});
  if(!f)shot(T,34.75,36.42,[.35,.95,4.4],[0,1.2,3.6],[0,1.65,0],[0,1.75,0],50);else shot(T,36.42,39.4,[0,1.0,5.6],[0,.75,8.8],[0,2.0,0],[0,3.15,0],54)},
 o(T){rayos(T,VW/2,-140,.4+.2*ez(seg(T,35.6,36.6)));
  const k=pop(T,38.3,.35);if(k>0){txt('1 SAMUEL 17',VW/2,300,104,{k,box:'#ffd23f',c:K,flat:1});txt('semillitasbiblicas.space',VW/2,440,60,{k:pop(T,38.55,.35)})}}}};
arrancar({sets,
 SH:[[0,'valle',0],[4.65,'valle',1],[9.4,'campo',0],[11.6,'campo',1],[15,'rey',0],[18.62,'arroyo',0],[21.3,'valle',2],[25.6,'valle',3],[29.45,'valle',4],[33.1,'valle',5],[34.75,'cielo',0]],
 claves:/\d|!|GIGANTE|ESCONDERSE|ARMADURA|CAMINAR|PERRO|PALOS|JEHOVÁ|UNA SOLA|DIOS|DAVID$/});
