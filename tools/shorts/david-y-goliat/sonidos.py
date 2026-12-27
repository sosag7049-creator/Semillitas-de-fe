# Efectos y música de David y Goliat. Los tiempos dentro de o(...) son segundos de voz.mp3.
import sys;sys.path.insert(0,'motor')
from sonido import *
for c in [4.65,9.4,11.6,15,18.62,21.3,25.6,29.45,33.1,34.75]:put(sfx,whoosh(),o(c)-.17,.4)
# gancho: pasos del gigante, regla que sube, David aparece
for t in(.05,.45):put(sfx,boom(),o(t),.6)
put(sfx,tone(300,900,.6,1.5)*.6,o(.75),.25);put(sfx,ding(1700),o(1.55),.25)
put(sfx,pop_,o(2.78),.6);put(sfx,oveja(),o(3.45),.3)
# cuarenta días: tictac que se acelera, y grito
for i in range(20):put(sfx,key(),o(4.85)+1.45*(i/20)**.8,.35)
put(sfx,ding(1200,.8),o(6.62),.35)
for t in(7.3,8.6):put(sfx,boom(80,.6),o(t),.7)
# se esconden y se asoman
for i in range(3):put(sfx,tone(900,260,.22,5),o(10.32)+i*.05,.3);put(sfx,thud(),o(10.6)+i*.05,.35);put(sfx,pop_,o(10.98)+i*.05,.3)
# almuerzo
put(sfx,oveja(),o(12.45),.25);put(sfx,ding(1568,.7),o(13.28),.3);put(sfx,ding(2093,.8),o(13.28)+.13,.3)
for i in range(3):put(sfx,pop_,o(14.12)+i*.07,.4)
# armadura
put(sfx,clank(),o(15.95),.5);put(sfx,clank(.35),o(16.15),.4)
for i in range(5):put(sfx,clank(.16),o(17.0)+i*.17,.22)
put(sfx,tone(700,180,.28,2),o(17.92),.22);put(sfx,clank(.8),o(18.18),.8);put(sfx,thud(),o(18.18),.8)
# arroyo: agua y cinco piedras, cada una más aguda
d=o(21.3)-o(18.62);t=t_(d);put(sfx,nube(d,500,2200)[:len(t)]*(.6+.4*np.sin(2*np.pi*1.7*t))*np.minimum(1,np.minimum(t,d-t)/.2),o(18.62),.12)
for i,n in enumerate((72,74,76,79,84)):put(sfx,pluck(nt(n),.5,.9),o(20.2+i*.17),.5);put(sfx,pop_,o(20.2+i*.17),.3)
# burla: el perro ofendido
put(sfx,pop_,o(23.2),.5);put(sfx,perro(),o(23.62),.55);put(sfx,perro(),o(23.62)+.19,.5);put(sfx,voz_animal(700,480,.3,5,.03,.1),o(25.3),.2)
# honda que gira cada vez más rápido, vuelo y golpe
a,b=o(29.5),o(30.6);u=0
while a+u<b:put(sfx,whoosh(.2),a+u,.45+.5*u);u+=.23-.09*u/(b-a)
put(sfx,whoosh(.5),o(30.55),.9);put(sfx,tone(500,1500,o(31.92)-o(30.7),.4),o(30.7),.16)
put(sfx,boom(150,.6),o(31.92),1);put(sfx,clank(.7),o(31.92),.6)
put(sfx,tone(900,160,.42,1.2),o(32.1),.25);put(sfx,boom(70,1.0),o(32.72),1.2)
for i in range(5):put(sfx,ding(1900+i*160,.35),o(33.15)+i*.11,.14)
for t in(33.35,34.0):put(sfx,oveja(),o(t),.25)
# fiesta final
for i in range(4):put(sfx,pop_,o(36.6+i*.1),.35)
c=nube(2.2,900,3500);t=t_(2.2);put(sfx,c*(.5+.5*np.sign(np.sin(2*np.pi*11*t+3*np.sin(9*t))))*np.sin(np.pi*t/2.2),o(36.6),.10)
for i,n in enumerate((79,83,86,91)):put(sfx,ding(nt(n),.8),o(38.3)+i*.07,.2)
# música: paso alegre en sol mayor, contrabajo, pizzicato y escobillas
b=60/122;bass=[43,47,50,47, 48,52,55,52, 43,47,50,47, 50,54,57,54]
mel=[(0,67),(1,71),(1.67,74),(3,71),(4,72),(5,76),(5.67,74),(7,72),(8,71),(9,74),(9.67,79),(11,74),(12,78),(13,76),(13.67,74),(14.67,69)]
ch=[[62,67,71],[64,67,72],[62,67,71],[62,66,69]]
B={m:pluck(nt(m),.55,.35,.994) for m in set(bass)};P={m:pluck(nt(m),.35,.8,.985) for m in {x for _,x in mel}};CH=[chord([nt(x) for x in c],.22,.6) for c in ch]
hat=nube(.06,6000,16000)*np.exp(-60*t_(.06));br=nube(.16,2000,7000)*np.sin(np.pi*t_(.16)/.16)**2
q=[(o(17.9),o(18.6)),(o(25.6),o(33.0))]  # silencio en la caída y durante la respuesta de David
ok=lambda t:t<end-.9 and not any(a<=t<c for a,c in q)
k=0
while k*b<end:
    t=k*b
    if ok(t):
        put(mus,B[bass[k%16]],t,.75);put(mus,hat,t,.16);put(mus,hat,t+b*.67,.1)
        if k%2:put(mus,br,t,.22);put(mus,CH[(k//4)%4],t+b*.67*(k%4==3),.5)
    if k%16==0:
        for off,m in mel:
            if ok(t+off*b):put(mus,P[m],t+off*b,.42);put(mus,P[m],t+off*b+.19,.09)
    k+=1
# bajo la respuesta de David: acordes largos y tambor grave
for t,c in((25.7,(43,50,55,59,62)),(27.0,(48,55,60,64,67)),(28.3,(50,57,62,66,69))):put(mus,chord([nt(x) for x in c],1.6,.5),o(t),1.5)
for t in np.arange(o(25.7),o(29.4),.62):put(mus,boom(70,.5),t,.35)
r=nube(1.0,60,900);t=t_(1.0);put(mus,r*(.4+.6*(np.sin(2*np.pi*20*t)>0))*np.linspace(.1,1,len(t)),o(30.6),.45)
put(mus,chord([nt(x) for x in(43,55,62,67,71,74,79)],1.6),o(38.45),1.6)
mezclar()
