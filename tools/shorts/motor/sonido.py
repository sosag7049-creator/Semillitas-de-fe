# Sonidos sintetizados, sin muestras de terceros. Los usa <historia>/sonidos.py
import numpy as np,json,subprocess,wave,sys
SR=44100;rng=np.random.default_rng(3);H=sys.argv[1].rstrip('/');O=H+'/salida'
mp=json.load(open(O+'/map.json'));y=np.array(mp['y']);g=np.array(mp['g'])
o=lambda t:float(np.interp(t,y,g))  # segundo del mp3 original -> segundo del video
D=json.load(open(O+'/data.json'));N=int(D['n']/30*SR);sfx=np.zeros(N+SR*3);mus=np.zeros(N+SR*3);end=N/SR
t_=lambda d:np.arange(int(d*SR))/SR
def put(b,x,t,v=1):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    m=min(len(x),len(b)-i);b[i:i+m]+=x[:m]*v
def lp(x,fc):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(f/fc)**4),len(x))
def hp(x,fc):return x-lp(x,fc)
def pluck(f,d=.6,b=.5,dk=.995):
    n=int(SR/f);buf=lp(rng.uniform(-1,1,n*4),3500*b+800)[:n];buf-=buf.mean();L=int(d*SR);y=np.zeros(L);
    k=0
    while k<L:
        m=min(n,L-k);y[k:k+m]=buf[:m];buf=dk*.5*(buf+np.roll(buf,1));k+=n
    y/=abs(y).max()+1e-9;y[-400:]*=np.linspace(1,0,400);return y
def tone(f0,f1,d,dec=6):
    t=t_(d);f=f0*(f1/f0)**(t/d);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-dec*t)
pop_=tone(380,900,.09,18)
def whoosh(d=.35):
    t=t_(d);return hp(lp(rng.normal(size=len(t)),2600),350)*np.sin(np.pi*t/d)**2*.5
def thud():
    x=tone(140,45,.28,14);c=lp(rng.normal(size=int(.04*SR)),2500)*np.linspace(1,0,int(.04*SR));x[:len(c)]+=c*.7;return x
def ding(f=1800,d=.5):
    t=t_(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-8*t))*np.exp(-7*t)*.5
def cluck():
    a=t_(.09);x=np.sign(np.sin(2*np.pi*(620+260*np.sin(np.pi*a/.09))*a))*np.sin(np.pi*a/.09);return lp(x,2400)*.5
def key():
    a=t_(.03);return hp(rng.normal(size=len(a)),1500)*np.exp(-160*a)*.6+np.sin(2*np.pi*420*a)*np.exp(-130*a)*.4
def beep(d):
    a=t_(d);e=np.minimum(1,np.minimum(a,d-a)/.004);return np.sin(2*np.pi*820*a)*e*.35
def chord(fs,d=1.1,b=.9):
    n=max(int(d*SR)+len(fs)*900,1);x=np.zeros(n)
    for i,f in enumerate(fs):p=pluck(f,d,b);x[i*900:i*900+len(p)]+=p
    return x/len(fs)
nt=lambda m:440*2**((m-69)/12)
def nube(d,a,b):return hp(lp(rng.normal(size=int(d*SR)),b),a)
def boom(f=95,d=.7):
    x=tone(f,f*.35,d,6);c=nube(.12,60,1200)*np.linspace(1,0,int(.12*SR))**2;x[:len(c)]+=c;return x
def clank(d=.5):
    t=t_(d);return sum(np.sin(2*np.pi*f*t)*np.exp(-k*t) for f,k in((523,9),(1187,12),(1893,15),(2741,20),(3620,26)))/3
def voz_animal(f0,f1,d,vib,av,br=.15):  # balido o ladrido
    t=t_(d);f=(f0+(f1-f0)*t/d)*(1+av*np.sin(2*np.pi*vib*t));p=np.cumsum(f)/SR;x=2*(p%1)-1+rng.normal(size=len(t))*br
    return lp(hp(x,350),2300)*np.sin(np.pi*np.minimum(1,t/d))**.6*(1+.5*np.sin(2*np.pi*vib*t))*.5
def oveja():return voz_animal(430,370,.55,9,.05)
def perro():return voz_animal(420,210,.13,3,.0,.6)
def mezclar():
    s=sfx[:N].copy();u=mus[:N].copy()
    v=np.frombuffer(subprocess.run(f'ffmpeg -v error -i {O}/voz.wav -f f32le -ac 1 -ar 44100 -'.split(),capture_output=True).stdout,'<f4')
    V=np.zeros(N);m=min(N,len(v));V[:m]=v[:m]
    env=lp(np.abs(V),5);duck=1/(1+np.clip(env,0,None)*9)
    rms=lambda x:np.sqrt((x[abs(x)>1e-4]**2).mean())
    u*=.075/rms(u);s*=.5/np.percentile(abs(s),99.7)*.55
    mix=V+u*duck+s*(.45+.55*duck);f=int(.35*SR);mix[-f:]*=np.linspace(1,0,f)
    mix=np.tanh(mix*1.02)
    print('rms voz/mus/sfx',rms(V),rms(u*duck),rms(s),abs(mix).max())
    w=wave.open(O+'/mix.wav','wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((mix*32000).astype('<i2').tobytes())
