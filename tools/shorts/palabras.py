# Tiempos, recorte de silencios, velocidad y subtítulos.  uso: python3 palabras.py <historia>
import json,subprocess,sys,os,numpy as np
H=sys.argv[1].rstrip('/');O=H+'/salida';os.makedirs(O,exist_ok=True)
raw=open(H+'/palabras.txt').read().strip()
W=[(a,float(b),float(c)) for a,b,c in (x.split(' ') for x in raw.split('|'))]
SR=44100
pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',H+'/voz.mp3','-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,'<f4').copy()
# recorta silencios largos
hop=441;env=np.array([np.sqrt((pcm[i:i+hop]**2).mean()) for i in range(0,len(pcm)-hop,hop)])
q=env<.012;segs=[];i=0
while i<len(q):
    if q[i]:
        j=i
        while j<len(q) and q[j]:j+=1
        segs.append((i/100,j/100));i=j
    else:i+=1
KEEP=.24;R=1.10;COLA=1.5  # silencio que se conserva, velocidad y segundos extra al final
cuts=[(a+KEEP/2,b-KEEP/2) for a,b in segs if b-a>KEEP+.04]
if segs and segs[0][0]<.02:cuts[0]=(0,segs[0][1]-.05) if segs[0][1]>.1 else cuts[0]
if cuts and cuts[-1][1]>len(pcm)/SR-.4:cuts[-1]=(cuts[-1][0],len(pcm)/SR)
parts=[];p=0;knots=[(0,0)];o=0;f=int(.008*SR)
for a,b in cuts+[(len(pcm)/SR,None)]:
    s=pcm[int(p*SR):int(a*SR)].copy()
    if len(s)>2*f:s[:f]*=np.linspace(0,1,f);s[-f:]*=np.linspace(1,0,f)
    parts.append(s)
    m=(p+a)/2
    p0=o;o+=len(s)/SR
    knots+= [(p0,p),(o,a)]
    p=b
v=np.concatenate(parts);v.astype('<f4').tofile(O+'/cut.f32')
subprocess.run(f'ffmpeg -v error -y -f f32le -ar {SR} -ac 1 -i {O}/cut.f32 -af "atempo={R},highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,loudnorm=I=-16:TP=-2:LRA=6" -ar 44100 {O}/voz.wav',shell=True,check=True)
# mapa suave salida->original: dentro de cada corte reparte el salto en ±.12 s
xs=[];ys=[]
def orig(t): # t en tiempo cortado
    for (a,x),(b,y) in zip(knots[1::2],knots[2::2]):
        if t<=b:return x+(t-a)
    return y
dur=len(v)/SR
g=np.arange(0,dur,.01);y=np.array([orig(t) for t in g]);k=np.ones(25)/25
y=np.convolve(np.pad(y,12,mode='edge'),k,'valid')
# la cola sigue avanzando después de la voz, para el rótulo final
g=np.append(g,g[-1]+COLA*R+1);y=np.append(y,y[-1]+COLA*R+1)
fps=30;n=int((dur/R+COLA)*fps)
T=[float(np.interp(i/fps*R,g,y)) for i in range(n)]
def outT(t):return float(np.interp(t,y,g)/R)
ve=np.frombuffer(subprocess.run(f'ffmpeg -v error -i {O}/voz.wav -f f32le -ac 1 -ar 44100 -'.split(),capture_output=True).stdout,'<f4')
E=[float(min(1,np.sqrt((ve[int(i/fps*SR):int((i/fps+.045)*SR)]**2).mean())*5)) if int(i/fps*SR)<len(ve) else 0 for i in range(n)]
# subtítulos
caps=[];cur=[]
def flush():
    global cur
    if cur:caps.append([' '.join(w[0] for w in cur),outT(cur[0][1])]);cur=[]
SM={'a','la','los','el','de','un','una','y','se','lo','le','su','que','en','del','por','para','con','es','no','fue','ser'}
for i,w in enumerate(W):
    if cur and (len(cur)>=2 and not all(c[0].lower().strip('¡¿“') in SM for c in cur) or len(' '.join(c[0] for c in cur)+w[0])>15 or len(cur)>=3):flush()
    cur.append(w)
    if w[0][-1] in '.,!?:”' :flush()
flush()
for i,c in enumerate(caps):
    c.append(caps[i+1][1] if i+1<len(caps) else n/fps)
    c[0]=c[0].upper().replace('...','').rstrip('.,')
json.dump(dict(fps=fps,n=n,T=T,E=E,caps=caps),open(O+'/data.json','w'))
json.dump({'y':y.tolist(),'g':(g/R).tolist()},open(O+'/map.json','w'))
print(n/fps,dur,len(cuts));print([ (c[0],round(c[1],2)) for c in caps])
