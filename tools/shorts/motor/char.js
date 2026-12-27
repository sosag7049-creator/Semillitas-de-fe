import * as THREE from 'three';
export const K='#1b1420', W=800,H=1100, FEET=1060, LW=13;
const D=Math.PI/180;
export const lerp=(a,b,k)=>a+(b-a)*k, cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const seg=(t,a,b)=>cl((t-a)/(b-a));
export const ez=k=>k*k*(3-2*k), out=k=>1-(1-k)**3;
export const back=k=>{k=cl(k);const c=1.9;return 1+(c+1)*(k-1)**3+c*(k-1)**2};
export const pop=(t,a,d=.28)=>t<a?0:back((t-a)/d);
function limb(g,pts,col,w){g.lineCap=g.lineJoin='round';for(const [c,ww] of [[K,w+LW*1.7],[col,w]]){g.strokeStyle=c;g.lineWidth=ww;g.beginPath();g.moveTo(...pts[0]);
  g.quadraticCurveTo(...pts[1],...pts[2]);g.stroke()}}
export function shape(g,fill,f,lw=LW){g.beginPath();f(g);g.fillStyle=fill;g.fill();if(lw){g.lineWidth=lw;g.strokeStyle=K;g.lineJoin='round';g.stroke()}}
const poly=(...p)=>g=>{g.moveTo(...p[0]);p.slice(1).forEach(q=>g.lineTo(...q));g.closePath()};
export const props={
 spear(g){shape(g,'#8a5a34',poly([-9,-480],[9,-480],[9,300],[-9,300]),9);shape(g,'#c9ccd6',poly([-34,-475],[0,-600],[34,-475],[0,-440]),10)},
 staff(g){g.lineCap='round';g.lineJoin='round';for(const [c,w] of[[K,34],['#a06a3c',17]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(0,205);g.lineTo(0,-190);g.arc(38,-190,38,Math.PI,Math.PI*2.35);g.stroke()}},
 sling(g){g.lineCap='round';for(const [c,w] of[[K,20],['#c98a4e',9]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(-6,0);g.quadraticCurveTo(-34,70,-20,122);g.moveTo(8,0);g.quadraticCurveTo(34,70,22,122);g.stroke()}shape(g,'#8a5630',g=>g.ellipse(0,130,36,20,0,0,7),9)},
 // honda girando: p.spin es el ángulo
 spin(g,p){const a=p.spin||0,e=[Math.cos(a)*165,Math.sin(a)*50-40];g.lineCap='round';g.strokeStyle='rgba(255,246,220,.6)';g.lineWidth=16;g.beginPath();for(let i=0;i<=14;i++){const b=a-i*.16;g.lineTo(Math.cos(b)*165,Math.sin(b)*50-40)}g.stroke();for(const [c,w] of[[K,18],['#c98a4e',8]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(0,0);g.lineTo(...e);g.stroke()}shape(g,'#a9a4b8',g=>g.arc(...e,24,0,7),9)},
 stone(g){g.translate(0,-30);shape(g,'#b5b0c4',g=>g.ellipse(0,0,40,31,-.2,0,7),10);g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(-12,-12,12,7,-.4,0,7);g.fill()},
 basket(g){g.translate(0,62);g.lineCap='round';for(const [c,w] of[[K,26],['#b9793c',12]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,0,68,Math.PI,0);g.stroke()}for(const [x,r] of[[-38,-.4],[8,.1],[42,.5]]){g.save();g.translate(x,-14);g.rotate(r);shape(g,'#e9a95a',g=>g.ellipse(0,0,24,40,0,0,7),8);g.restore()}shape(g,'#ffd95e',poly([-20,2],[30,-34],[48,8]),8);shape(g,'#c98a45',poly([-84,0],[84,0],[62,78],[-62,78]));g.strokeStyle='rgba(27,20,32,.45)';g.lineWidth=6;for(let i=1;i<3;i++){g.beginPath();g.moveTo(-78+i*7,i*26);g.lineTo(78-i*7,i*26);g.stroke()}},
 shield(g){shape(g,'#b5732f',g=>g.arc(0,0,118,0,7));shape(g,'#d99a45',g=>g.arc(0,0,82,0,7),9);shape(g,'#ffd06a',g=>g.arc(0,0,28,0,7),9)}
};
export function draw(g,s,p){
 p={sw:0,armL:12,elL:8,armR:12,elR:8,mouth:0,smile:.4,look:0,ly:0,blink:0,brow:0,tilt:0,sq:0,walk:null,bob:0,...p};
 const q=g.r||1;g.setTransform(q,0,0,q,0,0);g.clearRect(0,0,W,H);
 g.translate(W/2,FEET);if(p.flip)g.scale(-1,1);g.scale(1+p.sq*.5,1-p.sq);
 // piernas
 const w=p.walk, hip=-125;
 for(const k of[-1,1]){let fx=k*42,fy=0;if(w!=null){fx+=Math.sin(w+(k>0?0:Math.PI))*42;fy=-Math.max(0,Math.cos(w+(k>0?0:Math.PI)))*34}
  if(!s.dress){limb(g,[[k*40,hip+5],[k*42,-70],[fx,fy-24]],s.pants,46);
  shape(g,s.shoes||'#3a2a2a',g=>{g.ellipse(fx+10,fy-14,42,21,0,0,7)})}}
 const by=(w!=null?-Math.abs(Math.sin(w))*12:0)+p.bob;g.translate(0,by);g.rotate(p.sw*D);
 const arm=(k,a,e,prop,top)=>{const A=a*D,E=(a+e)*D,sx=k*82,sy=-325;const ex=sx+k*Math.sin(A)*88,ey=sy+Math.cos(A)*88,hx=ex+k*Math.sin(E)*88,hy=ey+Math.cos(E)*88;
  limb(g,[[sx,sy],[ex+(ex-(sx+hx)/2)*.6,ey+(ey-(sy+hy)/2)*.6],[hx,hy]],s.sleeve||s.coat,42);
  if(prop){g.save();g.translate(hx,hy);if(p.flip&&/book|bottle|paper/.test(prop))g.scale(-1,1);props[prop](g,p);g.restore()}
  shape(g,s.glove||s.skin,g=>g.arc(hx,hy,28,0,7))};
 if(!p.frontL)arm(-1,p.armL,p.elL,p.propL); if(p.backR)arm(1,p.armR,p.elR,p.propR);
 // cuerpo
 const body=g=>{const b=s.dress?130:s.tunic?122:98,yb=s.dress?-12:s.tunic?-72:-112;g.moveTo(-86,-345);g.quadraticCurveTo(0,-378,86,-345);g.quadraticCurveTo(112,-230,b,yb);g.quadraticCurveTo(0,yb+16,-b,yb);g.quadraticCurveTo(-112,-230,-86,-345)};
 shape(g,s.coat,body);g.save();g.beginPath();body(g);g.clip();
 g.fillStyle='rgba(70,40,130,.2)';g.fillRect(-140,-380,72,400);
 if(s.shirt){g.fillStyle=s.shirt;g.beginPath();poly([-40,-380],[40,-380],[0,-225])(g);g.fill();g.lineWidth=8;g.strokeStyle=K;g.stroke();if(s.tie){g.fillStyle=s.tie;g.beginPath();poly([-13,-365],[13,-365],[17,-262],[0,-236],[-17,-262])(g);g.fill();g.lineWidth=6;g.stroke()}}
 if(s.overall){g.fillStyle=s.overall;g.fillRect(-120,-235,240,150);g.fillRect(-66,-385,26,170);g.fillRect(40,-385,26,170);g.strokeStyle=K;g.lineWidth=8;g.beginPath();g.moveTo(-120,-235);g.lineTo(120,-235);g.stroke()}
 if(s.scales){g.strokeStyle='rgba(60,25,30,.55)';g.lineWidth=6;for(let j=0;j<6;j++)for(let i=-4;i<5;i++){g.beginPath();g.arc(i*34+(j%2)*17,-345+j*30,17,0,Math.PI);g.stroke()}}
 if(s.skirt){g.fillStyle=s.skirt;g.fillRect(-140,-150,280,90);g.strokeStyle=K;g.lineWidth=6;for(let i=-3;i<4;i++){g.beginPath();g.moveTo(i*34,-150);g.lineTo(i*38,-50);g.stroke()}}
 if(s.cape){g.fillStyle=s.cape;for(const k of[-1,1]){g.beginPath();poly([k*30,-385],[k*130,-385],[k*150,-40],[k*62,-40])(g);g.fill();g.lineWidth=8;g.strokeStyle=K;g.stroke()}}
 if(s.strap){g.strokeStyle=K;g.lineWidth=30;g.beginPath();g.moveTo(-90,-370);g.lineTo(85,-150);g.stroke();g.strokeStyle=s.strap;g.lineWidth=16;g.stroke()}
 if(s.sash){g.fillStyle=s.sash;g.strokeStyle=K;g.lineWidth=8;g.beginPath();g.rect(-150,-178,300,34);g.fill();g.stroke()}
 if(s.uniform){g.fillStyle='#e8c35a';for(const y of[-270,-220,-170]){g.beginPath();g.arc(0,y,9,0,7);g.fill()}g.fillStyle='#2b2733';g.fillRect(-120,-150,240,24);g.fillStyle=s.collar;g.fillRect(-60,-372,120,34)}
 else if(!s.dress&&!s.overall&&!s.tunic){g.strokeStyle=K;g.lineWidth=6;g.beginPath();g.moveTo(0,-225);g.lineTo(0,-100);g.stroke();}
 g.restore();g.beginPath();body(g);g.lineWidth=LW;g.strokeStyle=K;g.stroke();
 (p.medals||[]).forEach((m,i)=>{g.save();g.translate(i?46:-48,-255);const z=.85*m[1];g.scale(z,z);props[m[0]](g);g.restore()});
 // cabeza
 g.save();g.translate(0,-505);g.rotate(p.tilt*D);const R=168;
 if(s.hairBack)shape(g,s.hairBack,g=>g.ellipse(0,30,R+22,R+35,0,0,7));
 for(const k of[-1,1])shape(g,s.skin,g=>g.ellipse(k*(R-3)-p.look*.4,12,26,34,0,0,7));
 shape(g,s.skin,g=>g.arc(0,0,R,0,7));
 g.save();g.beginPath();g.arc(0,0,R,0,7);g.clip();
 g.fillStyle='rgba(110,50,120,.17)';g.beginPath();g.rect(-R,-R,2*R,2*R);g.moveTo(38+R,-22);g.arc(38,-22,R,0,Math.PI*2,true);g.fill('evenodd');
 const L=p.look;
 if(s.hair&&s.hs==='slick'){shape(g,s.hair,g=>{g.moveTo(-200,20);g.lineTo(-R+18+L*.3,-10);g.quadraticCurveTo(-118+L*.5,-88,-50+L*.6,-98);g.quadraticCurveTo(50+L*.6,-128,118+L*.5,-74);g.lineTo(R-16+L*.3,-10);g.lineTo(200,20);g.lineTo(200,-200);g.lineTo(-200,-200);g.closePath()},10);g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=9;g.beginPath();g.arc(10,20,R-26,-1.9,-1.15);g.stroke()}
 else if(s.hair)shape(g,s.hair,g=>{g.rect(-200,-200,400,s.hs==='low'?130:120)},10);
 if(s.beard)shape(g,s.beard,g=>{g.moveTo(-190,10);g.quadraticCurveTo(-120+L,40,-95+L,48);g.quadraticCurveTo(L,18,95+L,48);g.quadraticCurveTo(120+L,40,190,10);g.lineTo(190,200);g.lineTo(-190,200);g.closePath()},10);
 g.restore();g.beginPath();g.arc(0,0,R,0,7);g.lineWidth=LW;g.strokeStyle=K;g.stroke();
 if(s.hs==='curl'){const P=[];for(let a=-178;a<=-1;a+=22)P.push([Math.cos(a*D)*R*.97,Math.sin(a*D)*R*.97-6,42]);for(let a=-160;a<=-20;a+=28)P.push([Math.cos(a*D)*R*.62+L*.5,Math.sin(a*D)*R*.62-52,38]);
  g.fillStyle=s.hairc;g.strokeStyle=K;g.lineWidth=LW*2;for(const [x,y,r] of P){g.beginPath();g.arc(x,y,r,0,7);g.stroke()}for(const [x,y,r] of P){g.beginPath();g.arc(x,y,r+1,0,7);g.fill()}
  g.beginPath();g.ellipse(L*.5,-120,110,52,0,0,7);g.fill();g.strokeStyle='rgba(255,220,170,.35)';g.lineWidth=9;for(const x of[-70,0,70]){g.beginPath();g.arc(x+L*.5,-140,22,-2.4,-.9);g.stroke()}}
 // cara
 g.save();g.translate(L,p.ly);
 for(const k of[-1,1]){g.fillStyle=K;g.strokeStyle=K;g.lineCap='round';const x=k*56;
  if(p.blink===1||(p.blink===2&&k>0)){g.lineWidth=11;g.beginPath();g.arc(x,8,22,Math.PI*1.12,Math.PI*1.88);g.stroke()}
  else{const z=1+(p.wide||0)*.35;g.beginPath();g.ellipse(x,0,17*z,23*z,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+6,-9,6.5*z,0,7);g.fill()}
  g.lineWidth=13;g.strokeStyle=s.browc||K;g.beginPath();const bo=p.brow;g.moveTo(x-k*26,-46-bo*4+(bo<0?-bo*13:-bo*10));g.lineTo(x+k*26,-50-bo*8+(bo<0?bo*12:bo*6));g.stroke();
  g.fillStyle='rgba(240,90,90,.28)';g.beginPath();g.ellipse(k*98,48,26,17,0,0,7);g.fill()}
 g.strokeStyle=K;g.lineWidth=9;g.beginPath();g.moveTo(4,14);g.quadraticCurveTo(26,30,2,36);g.stroke();
 if(s.monocle){g.strokeStyle='#e8c35a';g.lineWidth=10;g.beginPath();g.arc(56,0,41,0,7);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(90,24);g.quadraticCurveTo(130,90,100,150);g.stroke()}
 g.strokeStyle=K;const my=84;if(p.mouth>.06){const h=12+p.mouth*40,mw=34+p.mouth*14+(p.laugh?22:0);g.save();shape(g,'#6d1526',g=>{if(p.smile>=0){g.moveTo(-mw,my-10);g.quadraticCurveTo(0,my-2,mw,my-10);g.quadraticCurveTo(mw*.8,my+h*1.3,0,my+h*1.3);g.quadraticCurveTo(-mw*.8,my+h*1.3,-mw,my-10)}else g.ellipse(0,my+6,mw*.62,h*.8,0,0,7)},9);g.clip();g.fillStyle='#ff7b86';g.beginPath();g.ellipse(0,my+h*1.35,mw*.6,h*.55,0,0,7);g.fill();if(p.smile>=0){g.fillStyle='#fff';g.fillRect(-mw,my-14,mw*2,15)}g.restore()}
 else{g.lineWidth=11;g.beginPath();g.moveTo(-36,my-p.smile*7);g.quadraticCurveTo(0,my+p.smile*30,36,my-p.smile*7);g.stroke()}
 if(s.stache==='big')shape(g,s.stachec,g=>{g.moveTo(0,46);g.quadraticCurveTo(50,34,92,74);g.quadraticCurveTo(104,58,112,52);g.quadraticCurveTo(108,104,60,92);g.quadraticCurveTo(24,88,0,68);g.quadraticCurveTo(-24,88,-60,92);g.quadraticCurveTo(-108,104,-112,52);g.quadraticCurveTo(-104,58,-92,74);g.quadraticCurveTo(-50,34,0,46)},9);
 if(p.tears){g.fillStyle='#5cc3ff';g.strokeStyle=K;for(const k of[-1,1]){const q=(p.tears*1.6+(k>0?.5:0))%1;g.beginPath();g.ellipse(k*62,34+q*110,11,17,0,0,7);g.fill();g.lineWidth=4;g.stroke()}}
 if(p.sweat){g.fillStyle='#7ad0ff';g.lineWidth=5;g.strokeStyle=K;g.beginPath();g.ellipse(122,-70+p.sweat*70,14,21,0,0,7);g.fill();g.stroke()}
 g.restore();
 // sombreros
 const hx=L*.35;g.translate(hx,p.hatY||0);
 const h=s.hat;
 if(h==='bowler'){shape(g,s.hatc,g=>{g.moveTo(-125,-98);g.bezierCurveTo(-130,-262,130,-262,125,-98);g.closePath()});shape(g,s.hatc,g=>g.ellipse(0,-98,186,24,0,0,7));g.fillStyle='#5a4b78';g.fillRect(-117,-138,234,20)}
 if(h==='straw'){shape(g,'#f3cc62',g=>{g.moveTo(-108,-100);g.bezierCurveTo(-100,-240,100,-240,108,-100);g.closePath()});shape(g,'#f3cc62',g=>g.ellipse(0,-98,218,32,0,0,7));g.fillStyle='#c2402f';g.fillRect(-103,-143,206,22)}
 if(h==='fedora'){shape(g,s.hatc,g=>{g.moveTo(-122,-95);g.lineTo(-100,-215);g.quadraticCurveTo(-50,-245,0,-212);g.quadraticCurveTo(50,-245,100,-215);g.lineTo(122,-95);g.closePath()});shape(g,s.hatc,g=>g.ellipse(0,-92,212,30,0,0,7));g.fillStyle='rgba(0,0,0,.45)';g.fillRect(-114,-140,228,26)}
 if(h==='flat'){shape(g,s.hatc,g=>{g.moveTo(-165,-70);g.quadraticCurveTo(-170,-210,10,-205);g.quadraticCurveTo(180,-200,172,-82);g.closePath()});shape(g,s.hatc,g=>{g.moveTo(-60,-78);g.quadraticCurveTo(80,-118,196,-66);g.quadraticCurveTo(80,-52,-60,-78)})}
 if(h==='officer'){shape(g,s.hatc,g=>{g.moveTo(-140,-110);g.quadraticCurveTo(-215,-190,-160,-205);g.quadraticCurveTo(0,-275,160,-205);g.quadraticCurveTo(215,-190,140,-110);g.closePath()});shape(g,s.collar,g=>{g.moveTo(-143,-82);g.lineTo(-140,-125);g.lineTo(140,-125);g.lineTo(143,-82);g.closePath()});shape(g,'#26222e',g=>{g.moveTo(-138,-84);g.quadraticCurveTo(0,-102,138,-84);g.quadraticCurveTo(90,-34,0,-34);g.quadraticCurveTo(-90,-34,-138,-84)});shape(g,'#e8c35a',g=>g.arc(0,-165,17,0,7),7)}
 if(h==='helmet'){shape(g,s.hatc,g=>{g.moveTo(-196,-22);g.quadraticCurveTo(-172,-60,-166,-100);g.bezierCurveTo(-150,-240,150,-240,166,-100);g.quadraticCurveTo(172,-60,196,-22);g.quadraticCurveTo(0,-88,-196,-22)})}
 if(h==='bronze'){shape(g,s.crest||'#c2333a',g=>{g.moveTo(-60,-150);g.bezierCurveTo(-110,-330,110,-330,60,-150);g.closePath()});g.strokeStyle='rgba(27,20,32,.5)';g.lineWidth=6;for(let i=-2;i<3;i++){g.beginPath();g.moveTo(i*22,-190);g.lineTo(i*30,-262);g.stroke()}
  for(const k of[-1,1])shape(g,s.hatc,g=>{g.moveTo(k*178,-70);g.lineTo(k*186,40);g.quadraticCurveTo(k*160,78,k*138,60);g.lineTo(k*132,-70);g.closePath()});
  shape(g,s.hatc,g=>{g.moveTo(-182,-58);g.bezierCurveTo(-190,-262,190,-262,182,-58);g.quadraticCurveTo(0,-104,-182,-58)});g.strokeStyle='rgba(255,240,190,.55)';g.lineWidth=12;g.beginPath();g.arc(0,-40,140,-2.5,-1.9);g.stroke();for(let i=-3;i<4;i++){g.fillStyle=K;g.beginPath();g.arc(i*46,-98+Math.abs(i)*5,6,0,7);g.fill()}}
 if(h==='cap'){shape(g,s.hatc,g=>{g.moveTo(-172,-52);g.bezierCurveTo(-180,-250,180,-250,172,-52);g.quadraticCurveTo(0,-100,-172,-52)});g.strokeStyle='rgba(27,20,32,.45)';g.lineWidth=7;g.beginPath();g.moveTo(0,-198);g.lineTo(0,-80);g.stroke()}
 if(h==='cloth'){shape(g,s.hatc,g=>{g.moveTo(-186,110);g.bezierCurveTo(-235,-262,235,-262,186,110);g.lineTo(150,70);g.bezierCurveTo(160,-120,-160,-120,-150,70);g.closePath()});g.strokeStyle=K;g.lineWidth=30;g.beginPath();g.moveTo(-178,-66);g.quadraticCurveTo(0,-158,178,-66);g.stroke();g.strokeStyle=s.band;g.lineWidth=15;g.stroke()}
 if(h==='crown'){shape(g,'#ffc93c',g=>{g.moveTo(-135,-92);g.lineTo(-152,-225);g.lineTo(-78,-165);g.lineTo(0,-250);g.lineTo(78,-165);g.lineTo(152,-225);g.lineTo(135,-92);g.quadraticCurveTo(0,-122,-135,-92)});for(const [x,y,q] of[[-80,-128,'#d9446b'],[0,-140,'#3f8fd8'],[80,-128,'#d9446b']])shape(g,q,g=>g.arc(x,y,14,0,7),6)}
 if(h==='veil'){shape(g,s.hatc,g=>{g.moveTo(-190,120);g.bezierCurveTo(-240,-260,240,-260,190,120);g.lineTo(150,95);g.bezierCurveTo(170,-130,-170,-130,-150,95);g.closePath()});shape(g,'#d9446b',g=>g.arc(88,-150,28,0,7))}
 g.restore();
 if(p.frontL)arm(-1,p.armL,p.elL,p.propL); if(!p.backR)arm(1,p.armR,p.elR,p.propR);
}
// Cada historia registra aquí su reparto
export const SP={};
export const U=3.3/H; // unidades por px
const geo=new THREE.PlaneGeometry(W*U,H*U).translate(0,(H/2-(H-FEET))*U,0);
export class Char{
 constructor(spec,scene,sc=1,res=1){this.s=SP[spec]||spec;const c=this.c=document.createElement('canvas');c.width=W*res;c.height=H*res;this.g=c.getContext('2d');this.g.r=res;
  this.tex=new THREE.CanvasTexture(c);this.tex.colorSpace=THREE.SRGBColorSpace;this.tex.generateMipmaps=false;this.tex.minFilter=THREE.LinearFilter;
  this.m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:this.tex,transparent:true,alphaTest:.35,side:2}));
  this.m.castShadow=true;this.m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:this.tex,alphaTest:.5,side:2});
  this.m.scale.setScalar(sc);this.sc=sc;scene.add(this.m)}
 set(T,x,z,p={}){this.m.visible=!p.hide;if(p.hide)return;const bl=((T*.37+x*.31+10)%1)<.035?1:0;const br=Math.sin(T*3.4+x*2)*.008;
  draw(this.g,this.s,{blink:bl,...p,sq:(p.sq||0)+br});this.tex.needsUpdate=true;this.m.position.set(x,p.y||0,z);const k=p.k??1;this.m.scale.set(this.sc*k,this.sc*k,1);this.m.rotation.set(p.rx||0,p.ry||0,p.rz||0)}
}
export function cut(spec,pose={}){const c=document.createElement('canvas');c.width=W;c.height=H;draw(c.getContext('2d'),SP[spec],pose);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
 return()=>{const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.35,side:2}));m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:t,alphaTest:.5,side:2});return m}}
