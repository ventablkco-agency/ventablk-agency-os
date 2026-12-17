"""Builds the ventablk.co end sting as HyperFrames projects: 16x9/ and 9x16/.
The bar (the underscore of V_ and the line under .co) blinks once like a cursor, travels right
revealing the name, and lands under .co.  Run: python3 build.py && cd 16x9 && npx hyperframes render"""
import re, os, shutil, json
HERE=os.path.dirname(os.path.abspath(__file__))
BRAND=os.path.join(HERE,'..','..','brand')  # the repo's brand kit
SFX=os.environ.get('VB_SFX', os.path.expanduser('~/video-studio/library/sfx'))  # Pixabay licence: not redistributed in this repo
svg=open(f'{BRAND}/logo/wordmark.svg').read()
vb=[float(v) for v in re.search(r'viewBox="([^"]+)"',svg).group(1).split()]
d=re.search(r'<path d="([^"]+)"',svg).group(1)
rx,ry,rw,rh=[float(v) for v in re.search(r'<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"',svg).groups()]
for name,(W,H,frac) in {'16x9':(1920,1080,0.50),'9x16':(1080,1920,0.64)}.items():
    s=W*frac/vb[2]; MW,MH=vb[2]*s,vb[3]*s
    bx,by,bw,bh=(rx-vb[0])*s,(ry-vb[1])*s,rw*s,rh*s
    out=os.path.join(HERE,name); os.makedirs(out+'/assets',exist_ok=True)
    click=os.path.join(SFX,'click-soft.mp3')
    if os.path.exists(click): shutil.copy(click,out+'/assets/click-soft.mp3')
    else: print('note: no click-soft.mp3 in',SFX,'- the sting renders silent')
    shutil.copy(os.path.join(HERE,'..','vendor','gsap.min.js'),out+'/assets/gsap.min.js')
    json.dump({"$schema":"https://hyperframes.heygen.com/schema/hyperframes.json","paths":{"assets":"assets"},"authoringSkill":"hyperframes"},open(out+'/hyperframes.json','w'),indent=2)
    open(out+'/index.html','w').write(f'''<!doctype html>
<html lang="en"><head><meta charset="UTF-8" />
<meta name="viewport" content="width={W}, height={H}" />
<script src="assets/gsap.min.js"></script>
<style>
  * {{ margin:0; padding:0; box-sizing:border-box; }}
  html, body {{ width:{W}px; height:{H}px; overflow:hidden; background:#060606; }}
  #root {{ position:relative; width:{W}px; height:{H}px; overflow:hidden; background:#060606; }}
  #mark {{ position:absolute; left:{(W-MW)/2:.1f}px; top:{(H-MH)/2:.1f}px; width:{MW:.1f}px; height:{MH:.1f}px; }}
  #letters {{ position:absolute; inset:0; clip-path: inset(0px {MW:.1f}px 0px 0px); }}
  #letters svg {{ width:100%; height:100%; display:block; }}
  #bar {{ position:absolute; left:{-bw:.1f}px; top:{by:.1f}px; width:{bw:.1f}px; height:{bh:.1f}px; background:#FAF9F5; }}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="2.4" data-width="{W}" data-height="{H}">
  <div id="mark">
    <div id="letters"><svg viewBox="{vb[0]} {vb[1]} {vb[2]} {vb[3]}" fill="#FAF9F5"><path d="{d}"/></svg></div>
    <div id="bar"></div>
  </div>
  <audio id="land" class="clip" data-start="1.24" data-duration="0.37" data-track-index="2" src="assets/click-soft.mp3"></audio>
</div>
<script>
  const tl = gsap.timeline({{ paused:true }});
  // cursor blink: on, off, on (stepped, like a caret)
  tl.set('#bar', {{ opacity:1 }}, 0).set('#bar', {{ opacity:0 }}, 0.22).set('#bar', {{ opacity:1 }}, 0.40);
  // travel: the bar carries the reveal edge with it, lands under .co
  tl.to('#bar', {{ x:{bx+bw:.1f}, duration:0.86, ease:'expo.inOut' }}, 0.42);
  tl.to('#letters', {{ clipPath:'inset(0px 0px 0px 0px)', duration:0.86, ease:'expo.inOut' }}, 0.42);
  // settle: a small press on landing, then one slow breath to the end
  tl.to('#bar', {{ scaleY:0.7, transformOrigin:'50% 100%', duration:0.07, ease:'power2.out' }}, 1.28)
    .to('#bar', {{ scaleY:1, duration:0.22, ease:'power3.out' }}, 1.35);
  tl.fromTo('#mark', {{ scale:1 }}, {{ scale:0.985, duration:1.0, ease:'sine.inOut' }}, 1.40);
  window.__timelines = window.__timelines || {{}};
  window.__timelines['main'] = tl;
</script>
</body></html>''')
    print(name, round(MW), round(MH))
