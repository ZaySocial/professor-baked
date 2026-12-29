"""python3 build.py <episode dir> test t1 t2 ... | film      needs voice.wav words.json meta.json episode.js"""
import sys,json,subprocess,os,wave
from pathlib import Path
import numpy as np
from playwright.sync_api import sync_playwright
K=Path(__file__).resolve().parent;E=Path(sys.argv[1]).resolve();M=json.load(open(E/'meta.json'));mode=sys.argv[2]
def sh(*a): subprocess.run([str(x) for x in a],check=True)
sh('ffmpeg','-v','error','-y','-i',E/'voice.wav','-af','aresample=48000,apad=pad_dur=2','-ac','1',E/'v48.wav')
f=wave.open(str(E/'v48.wav'));x=np.frombuffer(f.readframes(f.getnframes()),'<i2')/32768
e=np.array([np.sqrt((x[i:i+1600]**2).mean()) for i in range(0,len(x)-1600,1600)]);e=np.clip(e/np.percentile(e,96),0,1);e=np.convolve(e,[.2,.6,.2],'same');e[e<.07]=0
def page(pw):
    p=pw.chromium.launch().new_page(viewport=dict(width=1080,height=1920));err=[];p.on('pageerror',lambda q:err.append(str(q)))
    p.goto((K/'page.html').as_uri());p.add_script_tag(path=str(E/'episode.js'))
    p.evaluate('([w,e])=>{setWords(w);ENV=e}',[json.load(open(E/'words.json')),[float(v) for v in e]]);assert not err,err;return p
N=int(M['dur']*30)
if mode=='test':
    with sync_playwright() as pw:
        p=page(pw);T=sys.argv[3:]
        for i,t in enumerate(T): p.evaluate('t=>draw(t)',float(t));p.screenshot(path=str(E/f'_t{i}.png'))
    from PIL import Image
    c=min(6,len(T));S=Image.new('RGB',(c*380,-(-len(T)//c)*676))
    for i in range(len(T)): S.paste(Image.open(E/f'_t{i}.png').convert('RGB').resize((380,676)),(i%c*380,i//c*676));os.remove(E/f'_t{i}.png')
    S.save(E/'sheet.png')
elif mode=='part':
    a,b,o=int(sys.argv[3]),int(sys.argv[4]),E/sys.argv[5]
    with sync_playwright() as pw:
        p=page(pw);q=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-r','30',str(E/('tmp_'+sys.argv[5]))],stdin=subprocess.PIPE)
        for n in range(a,b): p.evaluate('t=>draw(t)',n/30);q.stdin.write(p.screenshot(type='jpeg',quality=92))
        q.stdin.close();assert q.wait()==0;os.rename(E/('tmp_'+sys.argv[5]),o)
else:
    sh(sys.executable,K/'audio.py',E);h=N//2
    P=[subprocess.Popen([sys.executable,__file__,str(E),'part',str(a),str(b),n]) for a,b,n in((0,h,'a.mp4'),(h,N,'b.mp4'))]
    assert all(q.wait()==0 for q in P);(E/'l.txt').write_text('file a.mp4\nfile b.mp4\n');out=E/(M['slug']+'.mp4')
    sh('ffmpeg','-v','error','-y','-f','concat','-i',E/'l.txt','-i',E/'v48.wav','-i',E/'music.wav','-i',E/'sfx.wav','-filter_complex',f"[1]apad,atrim=0:{M['dur']},asplit[v][k];[2]volume=0.5[m0];[m0][k]sidechaincompress=threshold=0.03:ratio=4:attack=10:release=300[m];[v][m][3]amix=3:normalize=0,loudnorm=I=-14:TP=-1.5,aresample=48000[a]",'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',M['dur'],out)
    for n in('a.mp4','b.mp4','l.txt','v48.wav','music.wav','sfx.wav'): os.remove(E/n)
    print('DONE',out,out.stat().st_size)
