"""Generate the three ambient tracks in work/audio."""
from pathlib import Path

folder=Path(__file__).resolve().parents[1]/'work'/'audio'
folder.mkdir(exist_ok=True,parents=True)
import numpy as np,scipy.signal as si
from scipy.io import wavfile
sr=44100
rng=np.random.default_rng(1938)
def band(n,lo,hi):
 x=si.sosfilt(si.butter(2,[lo,hi],'bandpass',fs=sr,output='sos'),rng.normal(size=len(n)))
 return x/np.std(x)
def out(name,x):
 y=x*np.clip(np.minimum(t,t[-1]-t)/.2,0,1)
 wavfile.write(folder/(name+'.wav'),sr,np.int16(np.tanh(y)*29000))
def add(o,x,y):
 s=round(o*sr)
 if not 0<=s<len(y):return
 y[s:s+len(x)]+=x[:len(y)-s]
t=np.arange(12*sr)/sr
air=.010*band(t,120,950)+.004*band(t,700,2800)
wind=.018*band(t,70,260)*(.9+.28*np.sin(t*5))
q=.15*np.sin(2*np.pi*t*.7)+.14*np.sin(2*np.pi*t*6)+.61
roll=.044*band(t,55,365)+.026*band(t,480,1550)+.01*band(t,2500,5100)+.011*np.sin(2*np.pi*(148*t-1.3*np.sin(t*3)))
roll*=q*np.interp(t,[0,1.62,2.1,3.33,3.57,6.49,6.86,7.5,12],[1.4,.74,1,.93,.03,.01,1.6,.85,.48])
skate=roll+air+wind
def clack(time,level,freq):
 g=np.arange(int(sr*.36))/sr
 c=.45*band(g,90,760)*np.exp(-g*19)+.23*band(g,2200,7500)*np.exp(-g*58)
 for i,v in [(1,.58),(1.74,.34),(3.28,.24)]:c+=v*np.sin(6.283*freq*i*g)*np.exp(-g*29)
 add(time,c*level,skate);add(time+.037,c*level*.18,skate);add(time+.09,c*level*.08,skate)
for a,l,f in [(0.46,.24,122),(1.77,.2,195),(3.28,.49,352),(3.48,.64,205),(4.25,.12,428),(5.90,.2,185),(6.61,.92,116),(6.68,.78,193),(6.97,.3,256),(8.47,.22,199),(9.6,.18,142)]:clack(a,l,f)
skate+=np.exp(-((t-4.92)/1.25)**2)*(.044*band(t,79,260)+.023*band(t,900,2800))
out('skate',skate*1.44)
t=np.arange(10*sr)/sr
sea=.049*band(t,48,240)+.031*band(t,250,880)+.016*band(t,1000,8000)
sea*=1+.41*np.sin(1.19*t)+.16*np.sin(3*t)
out('rio',sea)
t=np.arange(10*sr)/sr
wave=.027*band(t,74,206)+.009*band(t,530,7500)
p=np.cumsum(53+9*np.sin(t*1.7)+18*np.exp(-((t-6)/1.1)**2))*6.283/sr
motor=(.051*np.sin(p)+.049*np.sin(2*p)+.027*np.sin(4*p)+.015*np.sin(6*p))*(1+.29*np.sin(t*4)+.3*np.sin(t*7))
out('road',(motor+wave)*.86)
