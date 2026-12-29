import json,sys
from pathlib import Path
E=Path(sys.argv[1]);META=json.load(open(E/"meta.json"))
import numpy as np, wave
SR=48000; D=META['dur']; N=int(SR*D); rng=np.random.default_rng(4); L=np.zeros(N)
def add(buf,t,x,g=1):
    i=int(t*SR); 
    if i<N: x=x[:N-i]; buf[i:i+len(x)]+=x*g
tt=lambda d:np.arange(int(SR*d))/SR
def pluck(f,d=.35):
    t=tt(d); return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)+.15*np.sin(6*np.pi*f*t))*np.exp(-t*11)
def kick(): t=tt(.3); return np.sin(2*np.pi*(45*t+(110/28)*(1-np.exp(-28*t))))*np.exp(-t*13)
def shake(): t=tt(.07); n=rng.normal(size=len(t)); return np.diff(n,prepend=0)*np.exp(-t*60)
def whoosh(d=.4): 
    n=rng.normal(size=int(SR*d)); n=np.convolve(n,np.ones(24)/24,'same'); return n*np.sin(np.pi*np.linspace(0,1,len(n)))**2
def boom(): t=tt(.9); return np.sin(2*np.pi*(38*t+6*(1-np.exp(-14*t))))*np.exp(-t*5)+np.convolve(rng.normal(size=len(t)),np.ones(40)/40,'same')*np.exp(-t*16)*1.5
def ding(f): t=tt(.8); return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*8))*np.exp(-t*5)

beat=60/74; m=np.zeros(N); hz=lambda n:440*2**((n-69)/12)
ch=[(45,[57,60,64,67]),(50,[57,60,62,65]),(43,[55,59,62,65]),(48,[55,59,60,64])]
def organ(f,d=.22):
    t=tt(d); return sum(np.sin(2*np.pi*f*k*t)/k**1.6 for k in (1,2,3))*np.minimum(1,t/.008)*np.exp(-t*9)
def bass(f,d=.6):
    t=tt(d); return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.minimum(1,t/.01)*np.exp(-t*3.5)
def snare(): t=tt(.18); return rng.normal(size=len(t))*np.exp(-t*24)*.5+np.sin(2*np.pi*190*t)*np.exp(-t*26)
for b in range(int(D/beat)+1):
    r,c=ch[(b//4)%4]
    if b%4 in(0,2): add(m,b*beat,kick() if b%4==0 else snare(),.5 if b%4==0 else .28)
    for off,n,gg in ([(0,0,.5),(.66,7,.3)] if b%2==0 else [(.33,12,.3)]): add(m,(b+off)*beat,bass(hz(r+n-(12 if r>46 else 0))),gg)
    for n in c: add(m,(b+.5)*beat,organ(hz(n)),.1)
    for h in (0,.66): add(m,(b+h)*beat,shake(),.05)
add(m,0,rng.normal(size=N)*(rng.random(N)<.0004),.12)
s=np.zeros(N)
for kind,t0,*x in META['sfx']:
    if kind=='whoosh': add(s,t0-.2,whoosh(),1.3)
    if kind=='boom': add(s,t0,boom(),.75)
    if kind=='ding': add(s,t0,ding(x[0] if x else 880),.13)
    if kind=='swell':
        t=tt(1.6); add(s,t0-.4,sum(np.sin(2*np.pi*(f*t+60*t*t)) for f in (330,415,494,622))*np.sin(np.pi*t/1.6)**2,.12)
    if kind=='huh':
        t=tt(.5); [add(s,t0+k*.28,np.sin(2*np.pi*(f*t-60*t*t))*np.exp(-t*7),.16) for k,f in enumerate((330,262))]
def w(n,x):
    x=np.clip(x,-1,1); f=wave.open(str(E/n),'wb'); f.setparams((1,2,SR,0,'NONE','')); f.writeframes((x*32767).astype('<i2').tobytes()); f.close()
fade=np.minimum(1,(D-np.arange(N)/SR)/.7); w('music.wav',m*fade*.6); w('sfx.wav',s*.6)
