import wave,sys,numpy as np
# loudness through time + loudest spikes
for f in sys.argv[1:]:
    w=wave.open(f); a=np.frombuffer(w.readframes(-1),np.int16).reshape(-1,w.getnchannels()).mean(1)/32768; sr=w.getframerate(); n=sr//2
    r=[20*np.log10(np.sqrt((a[i:i+n]**2).mean())+1e-9) for i in range(0,len(a)-n,n)]
    print(f,'median %.1f p10 %.1f p90 %.1f max %.1f peak %.2f'%(*np.percentile(r,[50,10,90,100]),np.abs(a).max())); print(' '.join('%.0f'%x for x in r))
