"""Faixas instrumentais originais do protótipo. Só síntese e ruído."""
import numpy as np, math
from scipy import signal
from scipy.io import wavfile
import json,subprocess
from pathlib import Path

folder=Path(__file__).resolve().parents[1]/'work'/'audio'
folder.mkdir(exist_ok=True,parents=True)
sr=32000;pi=2*np.pi;sin=np.sin;exp=np.exp
def ts(d):return np.arange(int(d*sr))/sr
def flt(x,cut,bt='lowpass'):return signal.sosfilt(signal.butter(2,cut,bt,fs=sr,output='sos'),x)
def hz(note):return 440*2**((note-69)/12)
def noise(t,cut=7000):
 x=flt(rng.normal(size=len(t)),cut,'highpass')
 return x/np.std(x)
def env(t,a,r,dec=0):return (1-exp(-t/a))*np.minimum(1,np.maximum(0,(t[-1]-t)/r))*exp(-t*dec)
def place(tr,s,x):
 n=int(s*sr)
 if n<0:x=x[-n:];n=0
 if n>=len(tr):return
 tr[n:n+len(x)]+=x[:len(tr)-n]
def drum(k):
 if k=='kick':
  t=ts(.47);x=sin(pi*(49*t+1.98*(1-exp(-65*t))+.51*(1-exp(-147*t))))*env(t,.0008,.12,9)
  return np.tanh(2.55*x+.25*noise(t,2300)*exp(-t*160))
 if k=='clap':
  t=ts(.27);r=flt(rng.normal(size=t.shape),[520,7600],'bandpass')
  amp=sum(np.where(t>a,exp(-(t-a)*250),0) for a in [.002,.008,.018,.022])
  return (amp+.42*exp(-t*21))*r+.59*env(t,.0004,.1,22)*sin(pi*(174*t+1-exp(-112*t)))
 if k=='rim':
  t=ts(.11);return env(t,.00045,.02,68)*(.73*noise(t,6100)+.64*sin(pi*t*752)+.4*sin(pi*t*1157))
 t=ts(.27 if k=='open' else .088)
 return noise(t,6900)*env(t,.0006,.025,19 if k=='open' else 67)
def tone(note,d,kind,mode=0):
 t=ts(d);f=hz(note);a=pi*t*f
 if kind=='bass':
  x=sin(a)+.45*sin(2*a)*exp(-t*5)+.24*sin(3*a)*exp(-t*10)+.125*sin(5*a)*exp(-t*13)
  return np.tanh(x*(1.6+.74*(mode==1)))*env(t,.003,.058,1.85)
 if kind=='lead':
  bump=env(t,.004,.12,3.45);pitch=a+.009*sin(pi*t*5.2)
  if mode==1:
   x=sin(pitch+.73*sin(2*pitch))+.38*sin(pitch*1.476)+.45*sin(2*pitch)*exp(-5*t)
   return np.tanh(2.2*x)*bump*exp(-t*.89)
  if mode==4:
   return (sin(a+2.14*exp(-t*2.2)*sin(2*a))+.36*sin(a*1.003))*env(t,.009,.08,3.63)
  x=sin(pitch+(.68+mode*.28)*exp(-6.4*t)*sin(pitch*2))+.46*sin(.998*a)+.36*sin(2.003*a)+.27*sin(3.001*a)*exp(-3*t)
  return flt(x,4900)*bump*.81
 if kind=='pad':
  wave=.55*sin(a)+.48*sin(a*1.003)+.26*sin(a*.997)+.17*sin(2.001*a)+.12*sin(3.991*a)
  return wave*env(t,.081,.24,.24)
 if kind=='stab':
  return flt(sum(sin(a*h)/h for h in range(1,8)),2800)*env(t,.002,.067,8)
def delay(x,b,amt=.32):
 out=x.copy()
 for k in range(1,7):place(out,b*.75*k,x*amt**k)
 for k in range(1,10):place(out,.02271*k+.0013*k*k,x*.113*.785**k)
 return out
def song(index,bpm,chords,patterns):
 global rng
 rng=np.random.default_rng(824+index)
 T=ts(39)
 beat=60/bpm
 bar=4*beat
 drums,keys,leads,base,air=[np.zeros_like(T) for _ in range(5)]
 for k in range(math.ceil(39/bar)):
  p=k*bar;ch=chords[k%len(chords)]
  root=ch[0]-24
  if root<27:root+=12
  drop=k%8
  full=drop in (0,1,2,3,6)
  breakdown=drop==4
  drumVol=[.92,.81,.84,.95,.13,.51,.72,.49][drop]
  swing=.018 if index in (3,4) else .003
  for n in range(16):
   t=p+n*beat/4+(swing if n%2 else 0)
   if n in ([0,3,7,10,12,15] if index==1 else [0,6,10] if index==3 else [0,4,8,12]):
    if not (drop==7 and n>=9):place(drums,t,drum('kick')*.84*drumVol)
   if n in ([8] if index==3 else [4,12]) and not breakdown:place(drums,t+.008,drum('clap')*.34*(.9 if full else .75))
   if n%4==2 and drop!=4:place(drums,t+.006,drum('open' if full else 'hat')*rng.uniform(.073,.108))
   elif n%2==0 or (full and k%2):place(drums,t+.009+float(rng.uniform(-.002,.002)),drum('hat')*rng.uniform(.019,.049))
   if n in ([1,5,10,13] if index==1 else [3,7,15]) and full:place(drums,t+.002,drum('rim')*.09)
   if k%4==3 and (n>=12 or n==11):place(drums,t,drum('clap')*(.082+(n-11)*.04))
  for note in ch[1:]:
   place(keys,p,tone(note,bar+.19,'pad')*(.084 if index!=1 else .04))
  for n in ([0,3,6,10,14] if index in (1,4) else [2,6,10,14]):
   for note in ch[1:4]:
    place(keys,p+n*beat/4,tone(note,beat*.71,'stab')*(.088 if full else .025))
  seq=[(0,0,3),(3,0,3),(6,12,1.7),(8,0,3.6),(11,0,2),(14,7,2)] if index==1 else [(0,0,3.8),(4,0,3.8),(8,0,3.6),(12,12 if k%2 else 0,2),(14,0,2)]
  for n,delta,d in seq:
   place(base,p+n*beat/4,tone(root+delta,beat*d/4,'bass',index)*(.41 if full else .21))
  arp=patterns[k%len(patterns)]
  for j,m in enumerate(arp):
   if m is None:continue
   if drop in [4,5] and j in [1,4,5]:continue
   tm=p+j*beat/2+(swing if j%2 else 0)
   gain=([.24,.13,.19,.26,.16,.18,.25,.15][j])*(.62 if drop==4 else 1)
   if index==1:gain*=.89
   place(leads,tm,tone(m,beat*1.37,'lead',index)*gain)
   if drop in (2,3) and j%2==0:place(leads,tm,tone(m+12,beat*.9,'lead',index)*gain*.27)
  if k%4==0:
   a=ts(1.33);place(air,p,noise(a,5150)*env(a,.005,.18,4)*.07)
  if drop==7:
   a=ts(bar);place(air,p,flt(rng.normal(size=a.shape),5500)*np.clip(a/bar,0,1)**4*.103)
 gate=.56+.44*(1-exp(-np.mod(T,beat)*14))
 mix=drums+delay(leads,beat,.34)*gate+(keys+base)*gate+air
 if index==3:mix=flt(mix,7400)
 return np.tanh(mix*1.33)*.89
waves={}
def export(k,mix):
 x=mix[:sr*36].copy()
 x*=np.minimum(1,np.arange(len(x))/300)*np.minimum(1,np.arange(len(x))[::-1]/6700)
 w=np.sqrt((x.reshape(576,-1)**2).mean(axis=1))
 waves[k]=list(map(int,np.clip(w/np.max(w)*100,3,100)))
 wavfile.write(folder/(k+'.wav'),sr,(x*32000).astype('int16'))
 subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(folder/(k+'.wav')),'-b:a','88k','-map_metadata','-1',str(folder/(k+'.mp3'))],check=True)
 print(k,round(np.std(x),3),flush=True)
s=song(0,120,[[57,57,60,64,71],[53,57,60,65,69],[48,55,60,64,67],[55,55,59,62,69]],[[76,None,79,81,None,76,72,74],[76,72,None,69,72,None,76,79],[79,None,76,72,None,67,72,76],[74,76,None,71,74,79,None,74]])
export('luz',s);export('lenta',signal.resample_poly(s,6,5))
export('noite',song(1,144,[[52,55,59,64],[52,55,59,64],[48,55,60,64],[47,54,59,63]],[[76,76,None,67,71,76,None,79],[76,None,71,74,None,67,71,None],[72,None,76,72,79,None,76,72],[71,None,78,75,None,66,71,75]]))
export('nuvem',song(3,94,[[50,53,57,60,64],[55,55,59,62,65],[48,52,55,59,62],[57,52,57,60,64]],[[69,None,72,None,76,77,None,72],[71,67,None,69,None,74,None,None],[67,None,71,72,74,None,71,67],[72,69,None,64,None,67,69,None]]))
export('orla',song(4,108,[[53,57,60,64,67],[52,55,59,62,67],[57,57,60,64,67],[50,53,57,60,65]],[[72,None,69,72,None,76,74,None],[71,67,None,71,74,76,None,67],[69,None,72,None,76,72,79,76],[77,None,76,74,None,69,72,None]]))
export('neon',song(2,132,[[54,54,57,61,68],[50,54,57,62,66],[52,56,59,64,71],[49,53,56,61,68]],[[66,73,69,73,66,73,76,73],[69,74,66,74,69,74,78,74],[68,71,76,71,68,71,76,78],[73,68,73,77,73,68,65,68]]))
export('sinal',song(5,126,[[57,57,60,64,69],[53,53,60,65,69],[60,55,59,62,67],[55,55,59,62,69]],[[81,None,76,72,69,None,76,None],[77,72,None,69,72,None,77,79],[79,None,74,71,79,None,74,72],[71,67,71,74,79,None,74,76]]))
export('vinil',song(3,86,[[53,57,60,64,67],[55,55,59,62,65],[52,55,59,62,64],[57,57,60,64,67]],[[65,None,None,69,None,67,64,None],[67,None,62,None,71,69,67,None],[64,67,71,None,74,None,71,67],[69,None,72,67,None,64,62,None]]))
export('vento',song(4,114,[[50,54,57,61,64],[54,54,57,61,66],[59,59,62,66,69],[55,55,59,62,66]],[[74,None,69,78,None,74,76,None],[73,69,None,66,73,None,76,None],[71,74,None,78,81,78,76,74],[74,None,71,67,None,71,69,66]]))
export('tarde',song(1,150,[[52,55,59,62,64],[50,54,57,62,64],[48,52,55,60,64],[47,51,54,59,63]],[[64,67,None,71,76,None,79,76],[66,69,74,69,None,66,74,None],[67,72,76,72,67,None,64,None],[71,None,75,78,75,71,None,66]]))
(folder/'waves.json').write_text(json.dumps(waves,separators=(',',':')))
