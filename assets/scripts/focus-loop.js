window.createPortfolioFocusLoop=function(bridge){
const $=id=>document.getElementById(id), {stage,cam,idx}=bridge, meta=$('focusMeta'); const P=bridge.items.map(p=>({...p,t:p.title,k:p.type,y:p.year,d:p.description,bg:p.surface}));
const N=P.length, CW=544, CH=408, COUNT=41, HALF=20;
const pager=$('closeFocus').closest('.nav-controls');pager.classList.add('project-pager');
const pagerLabel=document.createElement('span');pagerLabel.className='project-nav-label';pagerLabel.setAttribute('aria-hidden','true');
const closeIcon=$('closeFocus').querySelector('.close-icon');closeIcon.classList.add('ui-close');$('closeFocus').append(pagerLabel,closeIcon);
const tags=document.createElement('div');tags.className='focus-tags';meta.append(tags);
let tagProject=-1;
function updateTags(index){
 if(tagProject===index)return;tagProject=index;const p=P[index], presentation=p.presentation||{};
 tags.replaceChildren(...(presentation.tags||[p.k,p.y]).map((value,i)=>{const tag=document.createElement('span');tag.textContent=value;tag.className='focus-tags__item';return tag}));
}

const mod=(n,m)=>((n%m)+m)%m, clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), mix=(a,b,t)=>a+(b-a)*t;
// Quintic easing: first and second derivatives are zero at both endpoints.
const smooth=t=>{t=clamp(t);return t*t*t*(10+t*(-15+6*t))};
const rm=matchMedia('(prefers-reduced-motion: reduce)');
// One continuous coordinate; focus accepts one settled step per wheel gesture.
const SETTINGS={hold:0,autoSpeed:.12,autoRamp:1000,maxSpeed:2.2,response:.10,quiet:160,settle:90,repeat:700,impulseMin:2,browsePixels:420,browseMaxLead:.85,browseSpeed:1.6,browseResponse:.22,browseRest:900};
let pos=0,target=0,last=0,drag=null,active=-1,metaSeq=null,geo;
let mode='idle',engagement=0,lastInput=-Infinity,idleStart=performance.now();
let wheelGesture=null, pending=[], pointerGesture=null, focusReadyAt=0;
let manuallyPaused=false,engagementMotion=null,focusClock=0;
const captionCache=new Map();
let hovered=null, entrance=null, geometryDirty=false, wasBlocked=false, keyboardReading=false;
let poseCache=new Map();
const ENTRY={cards:1.35,chrome:.20,controls:.20};
function releaseEntrance(){if(!entrance)return;const done=entrance?.onReady;entrance=null;idleStart=performance.now();target=pos;wheelGesture=null;pending.length=0;done?.()}
function inputBlocked(){return Boolean(entrance)||bridge.blocked()}
function cancelEntrance(){if(!entrance)return;entrance=null;wheelGesture=null;pending.length=0;idleStart=performance.now()}

const hoverOK=matchMedia('(hover:hover) and (pointer:fine)');
function setHover(seq){
 if(hovered===seq)return;
 if(hovered!==null&&seq===null&&mode==='idle')idleStart=performance.now();
 hovered=seq;bridge.hover?.(seq);
}
function hoverAllowed(){return !entrance&&(mode==='idle'||(mode==='active'&&engagement>.99&&Math.abs(target-pos)<.003&&!pending.length))}
function cardAt(x,y){const el=document.elementFromPoint(x,y)?.closest('.study-plane');return el?Number(el.dataset.s):null}

const planes=bridge.planes;
for(let i=0;i<COUNT;i++){const r=bridge.createPlane();r.el=r.element;r.seq=null;r.hover=0;r.label=document.createElement('span');r.label.className='project-hover';r.label.setAttribute('aria-hidden','true');r.el.append(r.label);planes.push(r)}
idx.querySelectorAll('[data-project]').forEach((b,i)=>b.addEventListener('click',()=>{if(inputBlocked())return;bridge.seek();goTo(Math.round((pos-i)/N)*N+i)}));
// Reserve the tallest real caption before placing the focused image. This
// prevents long disciplines and short viewports from pushing text into controls.
function captionHeight(width,landscape=false){
 const key=width.toFixed(2)+':'+innerWidth+':'+landscape+':'+matchMedia('(max-width:600px), (max-width:900px) and (hover:none) and (pointer:coarse)').matches;
 if(captionCache.has(key))return captionCache.get(key);
 const sample=meta.cloneNode(true);sample.removeAttribute('id');
 sample.querySelectorAll('[id]').forEach(node=>node.removeAttribute('id'));
 sample.inert=true;sample.setAttribute('aria-hidden','true');
 sample.dataset.compact=String(width<580);sample.dataset.layout=landscape?'landscape':'stacked';
 sample.querySelector('.focus-tags').removeAttribute('style');
 Object.assign(sample.style,{width:width+'px',left:'-10000px',top:'0',opacity:'0',visibility:'hidden',transform:'none'});
 document.body.append(sample);let height=0;
 for(const p of P){
  sample.querySelector('h2').textContent=p.t;sample.querySelector('p').textContent=p.d;sample.querySelector('.focus-kind').textContent=p.k+' / '+p.y;
  sample.querySelector('.focus-tags').replaceChildren(...(p.presentation?.tags||[p.k,p.y]).map(value=>{const tag=document.createElement('span');tag.className='focus-tags__item';tag.textContent=value;return tag}));
  height=Math.max(height,sample.offsetHeight);
 }
 sample.remove();captionCache.set(key,height);return height;
}
function measure(){
 // Section CSS hides the shell; its zero-sized controls cannot define the home geometry.
 if(!stage.getClientRects().length){geometryDirty=true;return;}
 geometryDirty=false;
 const w=innerWidth,h=innerHeight;
 const m=matchMedia('(max-width:600px), (max-width:900px) and (hover:none) and (pointer:coarse)').matches;
 const landscape=h<520&&w>h*1.4;
 const heading=document.querySelector('.study-heading').getBoundingClientRect();
 const nav=document.querySelector('.study-navigation');
 // Dropdowns overlay the scene; their animated height must never reframe it.
 // Measure the fixed trigger row without hover transforms or mobile menu content.
 const navBottom=nav.getClientRects().length
  ?nav.getBoundingClientRect().top+Math.max(0,...[...nav.querySelectorAll('.study-nav-trigger')].map(button=>button.offsetHeight)):0;
 const top=Math.max(heading.bottom,navBottom)+20;
 const bottom=document.querySelector('.nav-controls').getBoundingClientRect().top-16;
 const available=Math.max(80,bottom-top),captionGap=18;
 let metaW=landscape?Math.min(380,w*.43):m?w-32:Math.min(660,w*.42);
 let metaH=captionHeight(metaW,landscape),focusW,imageH;
 if(m&&!landscape){
  // A tall phone gets a portrait crop; compact screens keep the full useful width.
  focusW=metaW;imageH=Math.min(focusW*1.25,Math.max(80,available-metaH-captionGap));
 }else{
  focusW=Math.max(64,Math.min(landscape?w*.42:metaW,Math.max(64,available-(landscape?0:metaH+captionGap))*CW/CH));
  imageH=focusW*CH/CW;
  if(!landscape){metaW=focusW;metaH=captionHeight(metaW)}
 }
 const focusHeight=CW*imageH/focusW;
 const groupW=focusW+24+metaW;
 const focusX=landscape?-(groupW-focusW)/2:0;
 const focusY=landscape?(top+bottom)/2-h/2:top+Math.max(0,available-imageH-metaH-captionGap)*(m?.2:.45)+imageH/2-h/2;
 const deckW=Math.min(w*(m?.82:.32),h*(m?.48:.44)*CW/CH,focusW*(m?.98:.79));
 const guideTop=document.querySelector('.study-home-guide')?.getBoundingClientRect().top||bottom;
 const deckY=m&&!landscape?(top+guideTop-12)/2-h/2:0;
 geo={w,h,m,landscape,captionGap,metaW,metaH,focusW,focusHeight,deckW,deckY,focusX,focusY,gap:m?(landscape?12:32):Math.max(56,w*.075),stack:Math.max(40,deckW*(m?.62:.56)),persp:Math.max(1800,w*3.9)};
 meta.dataset.compact=String(metaW<580);meta.dataset.layout=landscape?'landscape':'stacked';
 if(geo.landscape)tags.removeAttribute('style');else Object.assign(tags.style,{right:'12px',left:'auto',bottom:`calc(100% + ${geo.captionGap+12}px)`,top:'auto',transform:'none',width:'auto',maxWidth:'calc(100% - 24px)'});
 for(const r of planes)Object.assign(r.el.style,{width:CW+'px',marginLeft:-CW/2+'px'});
}
function fill(r,seq){const p=P[mod(seq,N)];r.seq=r.sequence=seq;r.hover=0;r.motion=null;r.rendered=null;r.el.dataset.s=r.el.dataset.sequence=seq;r.label.textContent=p.t;r.face.style.background='transparent';r.image.src=p.cover;r.image.alt=p.alt;r.face.classList.remove('has-preview')}
// Single physical card per sequence; shared transforms in every phase.
function pose(d,f=0){
 const key=f+':'+engagement,cached=poseCache.get(key);if(cached)return {...cached};
 const peripheral=geo.deckW*mix(1,geo.landscape?.66:.80,engagement);
 const w=mix(peripheral,geo.focusW,f),s=w/CW,height=mix(CH,geo.focusHeight,f);
 const m=new DOMMatrix();m.m34=-1/geo.persp;
 // Raise only the browsing camera; every focused pose keeps its approved angle.
 const pitch=mix(-19,-11,engagement);
 m.rotateAxisAngleSelf(1,0,0,pitch*(1-f));m.rotateAxisAngleSelf(0,1,0,-31*(1-f));m.scaleSelf(s,s,s);
 let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
 for(const x of [-CW/2,CW/2])for(const y of [-height/2,height/2]){const v=m.transformPoint(new DOMPoint(x,y,0,1));l=Math.min(l,v.x/v.w);r=Math.max(r,v.x/v.w);t=Math.min(t,v.y/v.w);b=Math.max(b,v.y/v.w)}
 const result={m,f,height,l,r,t,b,x:0,y:0};poseCache.set(key,result);return {...result};
}
// Direct hand-off: the central opening is shared by two consecutive cards.
// No intermediate closed deck. At each integer the next interval starts
// at exactly the same pose, with zero derivative at the ends of the easing.
function focusedLayout(position){
 const floor=Math.floor(position), fraction=position-floor;
 const u=smooth((fraction-SETTINGS.hold)/(1-2*SETTINGS.hold));
 const center= u<.5?floor:floor+1, map=new Map();
 for(let i=floor-HALF;i<=floor+HALF;i++)map.set(i,pose(i-position,i===floor?1-u:i===floor+1?u:0));
 const A=map.get(floor), B=map.get(floor+1);
 // Fixed endpoint anchors: each card and both outer stacks move in one direction.
 // Their positions are interpolated, not pushed out and pulled back by scale changes.
 const deck=pose(0,0), full=pose(0,1);
 const dl=deck.r-full.l+geo.gap, dr=full.r-deck.l+geo.gap;
 A.x=-u*dl; B.x=(1-u)*dr;
 for(const [seq,p] of map){
  if(seq<floor)p.x=-dl-(floor-1-seq+u)*geo.stack;
  else if(seq>floor+1)p.x=dr+(seq-floor-1-u)*geo.stack;
  p.y=-p.x*(geo.m?.20:.27)+geo.focusY*p.f;
  p.x+=geo.focusX;
 }
 return {floor,center,map};
}
function reserveCaptionSpace(state){
 if(geo.landscape){
  // Apply to the painted layout after the opening blend, including reversals.
  // Reserve space before text arrives and release it after the caption retires.
  const primary=state.map.get(state.center),clearance=smooth((primary.f-.50)/.16);
  const captionTop=primary.y-geo.metaH/2-16;
  for(const [seq,p]of state.map)if(seq>state.center)p.y-=Math.max(0,p.y+p.b-captionTop)*clearance;
 }
 return state;
}
// The resting stack never enters focus, regardless of its scroll coordinate.
function deckLayout(position){
 const floor=Math.floor(position),center=Math.round(position),map=new Map();
 for(let seq=floor-HALF;seq<=floor+HALF;seq++){
  const p=pose(0,0);p.x=(seq-position)*geo.stack;p.y=-p.x*(geo.m?.20:.27)+geo.deckY;map.set(seq,p);
 }
 return {floor,center,map};
}
// Blend the two layouts at the SAME coordinate. No frozen anchor or reset
// when a new wheel event arrives while opening or closing.
function layout(){
 poseCache.clear();
 if(engagement<=0)return deckLayout(pos);
 const focused=focusedLayout(pos);
 if(engagement>=1)return reserveCaptionSpace(focused);
 const {floor,center,map}=focused;
 for(const [seq,g] of map){
  const p=pose(0,g.f*engagement),x=(seq-pos)*geo.stack;
  p.x=mix(x,g.x,engagement);p.y=mix(-x*(geo.m?.20:.27)+geo.deckY,g.y,engagement);map.set(seq,p);
 }
 return reserveCaptionSpace({floor,center,map});
}
// The absolute sequence never resets at the end of a lap. Each new lap
// paints the previous color with the other color, following the same direction.
let ringPosition=1;
function updateProjectRing(seq,dt){
 const goal=seq+1;
 ringPosition=goal;
 const lap=Math.floor(ringPosition/N), fraction=mod(ringPosition,N)/N;
 const odd=mod(lap,2)===1;
 $('projectTrack').style.stroke=odd?'var(--ring-a)':'var(--ring-b)';
 $('projectRing').style.stroke=odd?'var(--ring-b)':'var(--ring-a)';
 $('projectRing').style.strokeDashoffset=100*(1-fraction);
}
function draw(dt=0,snap=false){
 if(geometryDirty&&stage.getClientRects().length){measure();snap=true;}
 const {floor,center,map}=layout();
 for(const [seq,goal] of map){
  const r=planes[mod(seq,COUNT)],margin=Math.max(geo.deckW*1.5,geo.w*.12);
  if(r.seq!==seq)fill(r,seq);
  const previous=r.rendered,visible=g=>g&&g.x+g.r>-geo.w/2-margin&&g.x+g.l<geo.w/2+margin;
  if(!visible(goal)&&!visible(previous)){
   r.motion={x:goal.x,y:goal.y,f:goal.f};r.rendered=null;
   if(r.el.style.visibility!=='hidden'){r.el.style.visibility='hidden';r.el.style.opacity='0'}
   continue;
  }
  // Each physical card follows independently; nearby cards respond before the outer stack.
  const tau=.045+Math.min(6,Math.abs(seq-center))*.019;
  if(!r.motion||snap||rm.matches||entrance)r.motion={x:goal.x,y:goal.y,f:goal.f};
  else if(dt)for(const key of ['x','y','f'])r.motion[key]=approach(r.motion[key],goal[key],dt,tau);
  const g=Object.assign(pose(0,r.motion.f),{x:r.motion.x,y:r.motion.y});r.rendered=g;
  if(!previous||Math.abs(previous.height-g.height)>.01){r.el.style.height=g.height+'px';r.el.style.marginTop=(-g.height/2)+'px'}
  const delay=clamp((seq-floor+4)*.032,0,.24);
  const arrival=entrance?smooth((entrance.elapsed-delay)/1.10):1;
  // Every projected left edge starts beyond the right edge of the viewport.
  // Keep the approved camera and diagonal while the cards spread into the deck.
  const travel=(1-arrival)*Math.max(0,geo.w/2+80-g.x-g.l);
  const matrix=new DOMMatrix().translate(g.x+travel,g.y-travel*(geo.m?.20:.27),0).multiply(g.m);
  const hoverGoal=mode==='idle'&&hovered===seq&&hoverAllowed()&&!drag&&g.f<.05?1:0;
  r.hover=rm.matches?hoverGoal:approach(r.hover,hoverGoal,dt,hoverGoal?.085:.115);
  const localShift=52*r.hover;
  r.face.style.transform=`translateX(${localShift}px)`;
  r.label.style.transform=`translate(${localShift}px,${6*(1-r.hover)}px)`;
  r.label.style.opacity=smooth(r.hover);

  r.el.style.transform=matrix.toString();
  r.el.style.zIndex=String(60-(seq-floor));
  // The pool recycles only offscreen; fade far edges rather than snapping at a clip boundary.
  const distance=Math.abs(seq-pos),edge=1-smooth((distance-17)/2);
  const isolation=1-smooth((engagement-.35)/.65)*smooth((distance-1)/1.2),opacity=edge*isolation;
  r.el.style.opacity=opacity;r.el.style.visibility=opacity<.04?'hidden':'visible';r.element.hidden=false;
 }
 const g=planes[mod(center,COUNT)].rendered, f=g.f;
 // While seeking, only an already visible outgoing fiche may fade out.
 const reveal=mode==='seeking' && metaSeq!==center ? 0 : smooth((f-.66)/.34);
 if(reveal>0&&metaSeq!==center){const p=P[mod(center,N)];metaSeq=center;$('focusTitle').textContent=p.t;$('focusDesc').textContent=p.d;$('focusKind').textContent=p.k+' / '+p.y;$('focusOpen').dataset.sequence=center;$('focusOpen').setAttribute('aria-label','Abrir proyecto: '+p.t);$('focusOpen').title='Abrir proyecto: '+p.t;updateTags(mod(center,N))}
 const mw=geo.metaW;
 const metaLeft=geo.landscape?geo.w/2+g.x+geo.focusW/2+24:(geo.w-mw)/2+g.x;
 const metaTop=geo.landscape?geo.h/2+g.y-geo.metaH/2:geo.h/2+g.y+g.b+geo.captionGap;
 Object.assign(meta.style,{left:metaLeft+'px',width:mw+'px',top:metaTop+'px',opacity:reveal,transform:`translateY(${10*(1-reveal)}px)`,visibility:reveal>0?'visible':'hidden'});
 meta.setAttribute('aria-hidden',String(reveal<.99));

 const indexHidden=engagement>.45;
 idx.style.opacity=1-smooth((engagement-.1)/.6);idx.style.pointerEvents=indexHidden?'none':'';
 // A faded desktop index must also leave the keyboard route; opening the
 // mobile menu restores its controls through syncMobileShell.
 if(indexHidden&&idx.contains(document.activeElement))stage.focus({preventScroll:true});
 idx.inert=inputBlocked()||indexHidden;
 updateProjectRing(pos,dt);const a=mod(center,N);if(a!==active){active=a;idx.querySelectorAll('button').forEach((b,i)=>i===a?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));$('projectProgress').setAttribute('aria-valuemax',N);$('projectProgress').setAttribute('aria-valuenow',a+1);$('projectProgress').setAttribute('aria-valuetext',`${P[a].t}, ${a+1} de ${N}`)}
}
// Monotone first-order filter: no spring or overshoot.
function approach(value,goal,dt,tau,maxSpeed=Infinity){
 const e=goal-value;if(Math.abs(e)<.0001)return goal;
 return value+Math.sign(e)*Math.min(Math.abs(e),Math.abs(e)*(1-Math.exp(-dt/tau)),maxSpeed*dt);
}
// WheelEvent has no native gesture phases. Focus combines quiet gaps,
// direction and meaningful held input, while browsing remains continuous.
function browseBy(amount,now=performance.now()){
 if(inputBlocked())return;
 if(!amount)return;
 setHover(null);
 if(mode!=='browsing'){pending.length=0;target=pos;mode='browsing'}
 const lead=target-pos;
 // Discard old momentum on direction changes; never store a long backlog.
 if(lead&&Math.sign(lead)!==Math.sign(amount))target=pos;
 target=pos+clamp(target-pos+amount,-SETTINGS.browseMaxLead,SETTINGS.browseMaxLead);
 lastInput=now;
}
function step(dir,now=performance.now(),explicit=false){
 if(inputBlocked()||!dir)return false;
 setHover(null);
 if(mode==='seeking'){if(explicit){goTo(Math.round(pos)+dir);return true;}return false;}
 // Explicit commands can reverse the current destination, but never build a queue.
 if(mode!=='active'){
  if(mode==='stepping'){
   if(!explicit||dir===Math.sign(target-pos))return false;
   target=dir>0?Math.ceil(pos):Math.floor(pos);lastInput=now;return true;
  }
  pending.length=0;target=Math.round(pos)+dir;mode='stepping';lastInput=now;return true;
 }
 lastInput=now;
 if(explicit){
  const remaining=target-pos;
  if(Math.abs(remaining)>.012){
   if(Math.sign(remaining)===dir)return false;
   target=dir>0?Math.ceil(pos):Math.floor(pos);
  }else target=Math.round(target)+dir;
  pending.length=0;focusReadyAt=0;return true;
 }
 if(Math.abs(target-pos)>.003||engagement<.99||!focusCardReady()||now<focusReadyAt)return false;
 pending.length=0;target=Math.round(pos)+dir;return true;
}
// Consume momentum, but let sustained deliberate input advance again after
// a complete stop. Never queue a wheel step or leave a burst locked forever.
function wheelInput(delta,now=performance.now()){
 if(!Number.isFinite(delta)||!delta)return;
 if(mode!=='active'&&mode!=='seeking'){
  wheelGesture=null;
  browseBy(clamp(delta/SETTINGS.browsePixels,-.55,.55),now);return;
 }
 const dir=Math.sign(delta),mag=Math.abs(delta),g=wheelGesture;
 const quiet=!g||now-g.at>=SETTINGS.quiet;
 const reversed=g&&dir!==g.dir;
 const settled=mode==='active'&&Math.abs(target-pos)<.003&&engagement>=.99&&now>=focusReadyAt;
 // A dying trackpad tail cannot repeat. A held wheel / a fresh strong swipe
 // can repeat at a controlled cadence, even if no 160ms silence occurs.
 const sustained=g?.fired&&settled&&now-g.started>=SETTINGS.repeat&&mag>=Math.max(4,Math.min(40,g.peak*.55));
 if(quiet||reversed||sustained)wheelGesture={at:now,started:now,dir,peak:mag,pixels:0,fired:false};
 else if(g.fired&&mag<Math.max(.15,Math.min(.6,g.peak*.01))){lastInput=now;return;}
 wheelGesture.at=now;wheelGesture.peak=Math.max(wheelGesture.peak,mag);
 if(!wheelGesture.fired){
  wheelGesture.pixels+=mag;
  if(wheelGesture.pixels>=SETTINGS.impulseMin){
   const reverseIntent=reversed&&mag>=Math.max(8,Math.min(35,(g?.peak||mag)*.3));
   step(dir,now,reverseIntent);
   // A burst that began while settling is consumed too; its tail cannot fire later.
   wheelGesture.fired=true;
  }
 }
 lastInput=now;
}
function goTo(next){
 if(inputBlocked())return;
 setHover(null);
 // Keep the same continuous focused layout when the destination changes.
 // Opening, alignment and travel now happen together instead of closing first.
 pending.length=0;target=next;lastInput=performance.now();
 if(mode==='active'&&Math.abs(pos-next)<.003){pos=next;return}
 mode='active';draw();updateControls();
 // Keep the existing wheel detector so residual trackpad momentum is not
 // interpreted as a new gesture simply because a menu item was clicked.
}
function closeFocus(){
 if(inputBlocked())return;
 setHover(null);
 if(mode==='idle'||mode==='closing'||mode==='browsing')return;
 pending.length=0;target=pos;mode='closing';
 // Preserve gesture recognition so residual momentum cannot reopen focus.
}
function focusCardReady(){const g=planes[mod(Math.round(pos),COUNT)].rendered;return g&&g.f>.999&&Math.abs(g.x-geo.focusX)<.5&&Math.abs(g.y-geo.focusY)<.5}
function isFocused(seq){return mode==='active'&&Math.round(pos)===seq&&engagement>.99&&Math.abs(target-pos)<.003&&!pending.length&&focusCardReady()}
function activate(seq){if(inputBlocked())return;if(isFocused(seq))bridge.open(seq);else goTo(seq)}
const writeText=(node,value)=>{if(node.textContent!==value)node.textContent=value};
const writeAttribute=(node,name,value)=>{value=String(value);if(node.getAttribute(name)!==value)node.setAttribute(name,value)};
const setDisabled=(node,value)=>{value=Boolean(value);if(node.disabled!==value)node.disabled=value};
function updateControls(){
 const canClose=mode==='active'||mode==='seeking',remaining=target-pos;
 setDisabled($('focusOpen'),!isFocused(Math.round(pos)));
 stage.dataset.focusMode=mode;stage.dataset.focusTarget=target;stage.dataset.focusEngagement=engagement;
 const moving=(mode==='stepping'||mode==='active')&&(Math.abs(remaining)>.003||mode==='active'&&!focusCardReady());
 writeAttribute($('projectProgress'),'aria-busy',moving||mode==='seeking');
 writeAttribute(pager,'aria-busy',Boolean(entrance)||moving||mode==='seeking'||mode==='closing');
 writeText(pagerLabel,canClose?'Volver al stack':String(mod(Math.round(pos),N)+1).padStart(2,'0'));
 setDisabled($('closeFocus'),entrance);
 const travelling=(mode==='stepping'||mode==='active')&&Math.abs(remaining)>.012;
 setDisabled($('prev'),entrance||travelling&&remaining<0);setDisabled($('next'),entrance||travelling&&remaining>0);
 writeAttribute($('closeFocus'),'aria-label',canClose?'Volver al stack de proyectos':'Enfocar proyecto');
 const title=canClose?'Volver al stack (Esc)':'Enfocar proyecto';if($('closeFocus').title!==title)$('closeFocus').title=title;
 const focused=String(canClose);if($('closeFocus').dataset.focus!==focused)$('closeFocus').dataset.focus=focused;
 writeText($('focusCounter'),String(mod(Math.round(pos),N)+1).padStart(2,'0')+' / '+String(N).padStart(2,'0'));
}
// A finite clock gives entry and exit the same duration at low frame rates.
// Reversing restarts from the currently painted engagement, never from an endpoint.
function animateEngagement(goal,now){
 if(rm.matches){engagement=goal;engagementMotion=null;return;}
 if(Math.abs(engagement-goal)<.00001){engagement=goal;engagementMotion=null;return;}
 if(!engagementMotion||engagementMotion.goal!==goal){
  const distance=Math.abs(goal-engagement);
  engagementMotion={from:engagement,goal,start:now,duration:Math.max(140,(goal?520:420)*Math.sqrt(distance))};
 }
 const u=clamp((now-engagementMotion.start)/engagementMotion.duration);
 engagement=mix(engagementMotion.from,goal,smooth(u));
 if(u===1){engagement=goal;engagementMotion=null;}
}
$('closeFocus').addEventListener('click',()=>mode==='active'||mode==='seeking'?closeFocus():goTo(Math.round(pos)));$('focusOpen').addEventListener('click',()=>{const seq=Number($('focusOpen').dataset.sequence);if(isFocused(seq))bridge.open(seq)});
function frame(t){
 const blocked=bridge.blocked();
 if(blocked){last=t;wasBlocked=true;return;}
 if(wasBlocked){idleStart=t;wasBlocked=false;drag=null;pointerGesture=null;wheelGesture=null;setHover(null);}
 const elapsed=last?Math.max(0,(t-last)/1000):1/60;
 const dt=Math.min(.12,elapsed);last=t;focusClock+=elapsed*1000;
 if(entrance){
  entrance.elapsed+=elapsed;
  if(rm.matches)entrance.elapsed=ENTRY.cards+ENTRY.chrome+ENTRY.controls;
  if(entrance.elapsed>=ENTRY.cards&&entrance.onChrome){entrance.onChrome();entrance.onChrome=null}
  if(entrance.elapsed>=ENTRY.cards+ENTRY.chrome&&entrance.onControls){entrance.onControls();entrance.onControls=null}
  if(entrance.elapsed>=ENTRY.cards+ENTRY.chrome+ENTRY.controls)releaseEntrance();
  draw(dt);updateControls();bridge.paint(pos,null,planes);return;
 }
 if(mode==='active'){
  const wasMoving=Math.abs(target-pos)>.003;
  pos=rm.matches?target:approach(pos,target,dt,SETTINGS.response,SETTINGS.maxSpeed);
  animateEngagement(1,focusClock);
  if(Math.abs(target-pos)<.003){
   pos=target;
   if(wasMoving)focusReadyAt=t+SETTINGS.settle;
   pending.length=0;
  }
 }else if(mode==='browsing'||mode==='stepping'){
  animateEngagement(0,focusClock);
  pos=rm.matches?target:approach(pos,target,dt,SETTINGS.browseResponse,SETTINGS.browseSpeed);
  if(Math.abs(target-pos)<.003&&engagement<.002){
   pos=target;engagement=0;mode='idle';idleStart=t;
  }
 }else if(mode==='seeking'){
  animateEngagement(0,focusClock);
  pos=rm.matches?target:approach(pos,target,dt,.14,3.2);
  if(engagement<.002)engagement=0;
  if(Math.abs(target-pos)<.003&&engagement===0){pos=target;mode='active';lastInput=t}
 }else if(mode==='closing'){
  animateEngagement(0,focusClock);
  if(engagement<.002){engagement=0;engagementMotion=null;mode='idle';idleStart=t;target=pos}
 }else if(!rm.matches&&!drag&&hovered===null&&!autoReading()){
  pos+=SETTINGS.autoSpeed*dt*smooth((t-idleStart-SETTINGS.browseRest)/SETTINGS.autoRamp);target=pos;
 }
 if(autoReading())idleStart=t;
 draw(dt);updateControls();bridge.paint(pos,hovered,planes);
}
function autoReading(){
 const focus=document.activeElement;
 return Boolean(manuallyPaused||document.querySelector('.study-navigation details[open]')||keyboardReading&&focus?.matches(':focus-visible')&&focus.closest('.study-stage,.study-heading,.study-navigation,.study-projects,.nav-controls,.focus-meta,.study-home-guide'));
}
document.addEventListener('keydown',()=>{keyboardReading=true});
document.addEventListener('pointerdown',()=>{keyboardReading=false},{passive:true});
window.addEventListener('wheel',e=>{
 if(entrance){if(!e.ctrlKey&&!e.metaKey)e.preventDefault();return;}
 if(bridge.blocked())return;
 if(e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,.study-submenu'))return;e.preventDefault();
 const raw=Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX;
 const d=raw*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
 wheelInput(d);
},{passive:false});
stage.addEventListener('pointerdown',e=>{
 if(inputBlocked()||!e.isPrimary||e.button!==0||drag)return;
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,seq:cardAt(e.clientX,e.clientY)};
 pointerGesture={fired:false};stage.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointermove',e=>{
 bridge.pointer?.(e);
 if(drag&&drag.id===e.pointerId){
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!pointerGesture.axis&&Math.hypot(dx,dy)>=10)pointerGesture.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
  const d=pointerGesture.axis==='x'?-dx:-dy;
  if(Math.hypot(dx,dy)>=10){
   pointerGesture.moved=true;
   if(mode!=='active'&&mode!=='seeking'){
    const previous=pointerGesture.distance||0;
    browseBy((d-previous)/Math.max(180,geo.deckW*.9));pointerGesture.distance=d;pointerGesture.fired=true;
   }else if(!pointerGesture.fired)pointerGesture.fired=step(Math.sign(d));
   lastInput=performance.now();
  }
  return;
 }
 if(inputBlocked()||e.pointerType!=='mouse'||!hoverOK.matches||!hoverAllowed()){setHover(null);return}
 const seq=cardAt(e.clientX,e.clientY);
 setHover(seq!==null&&(mode==='idle'||seq!==Math.round(pos))?seq:null);
});
stage.addEventListener('pointerleave',()=>{if(!drag)setHover(null)});
function release(e){
 if(drag?.id!==e.pointerId)return;
 const d=drag, fired=pointerGesture?.fired||pointerGesture?.moved;
 drag=null;pointerGesture=null;
 if(mode==='active')lastInput=performance.now();
 if(e.type==='pointerup'&&!fired&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<10&&d.seq!==null){
  // Use the exact visible instance, not a rounded scroll coordinate.
  activate(d.seq);
 }else if(e.type!=='pointerup'||fired)setHover(null);
}
for(const k of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(k,release);
$('prev').addEventListener('click',()=>step(-1,performance.now(),true));
$('next').addEventListener('click',()=>step(1,performance.now(),true));
window.addEventListener('keydown',e=>{if(entrance){if(['ArrowDown','ArrowRight','ArrowUp','ArrowLeft','PageDown','PageUp',' ','Enter'].includes(e.key))e.preventDefault();return}if(bridge.blocked()||e.target.closest('input,textarea,select,summary'))return;if(e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='Escape'){e.preventDefault();closeFocus();return}const dir=['ArrowDown','ArrowRight','PageDown',' '].includes(e.key)?1:['ArrowUp','ArrowLeft','PageUp'].includes(e.key)?-1:0;if(!dir)return;if(e.key===' '&&e.target.closest('button'))return;e.preventDefault();if(!e.repeat)step(dir,performance.now(),true)});
rm.addEventListener('change',()=>{last=0;idleStart=performance.now();wheelGesture=null;drag=null;pointerGesture=null;if(rm.matches)engagementMotion=null;if(rm.matches&&entrance){entrance.onChrome?.();entrance.onControls?.();releaseEntrance()}draw(0,true);updateControls()});
window.addEventListener('blur',()=>{drag=null;pointerGesture=null;wheelGesture=null;setHover(null);idleStart=performance.now()});
document.addEventListener('visibilitychange',()=>{last=0;idleStart=performance.now();drag=null;pointerGesture=null;wheelGesture=null;setHover(null)});
document.fonts.ready.then(()=>{captionCache.clear();measure()});
measure();draw();return {tick:frame,measure,draw,step,goTo,closeFocus,activate,isFocused,
 setPaused(value){manuallyPaused=Boolean(value);idleStart=performance.now()},get paused(){return manuallyPaused},
 enter({onChrome,onControls,onReady}={}){setHover(null);drag=null;pointerGesture=null;pending.length=0;wheelGesture=null;target=pos;entrance={elapsed:0,onChrome,onControls,onReady};if(rm.matches){onChrome?.();onControls?.();releaseEntrance()}draw(0,true);updateControls()},cancelEntrance,
 focus(value){releaseEntrance();pos=target=value;pending.length=0;wheelGesture=null;focusReadyAt=performance.now()+SETTINGS.settle;mode='active';engagement=1;engagementMotion=null;lastInput=performance.now();draw(0,true);updateControls()},
 bounds(sequence){
  const record=planes[mod(sequence,COUNT)],g=record.seq===sequence?record.rendered:null;if(!g)return null;
  const points=[];
  for(const [x,y] of [[-CW/2,-g.height/2],[CW/2,-g.height/2],[CW/2,g.height/2],[-CW/2,g.height/2]]){
   const v=g.m.transformPoint(new DOMPoint(x,y,0,1));points.push([geo.w/2+g.x+v.x/v.w,geo.h/2+g.y+v.y/v.w]);
  }
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
  return {left,right,top,bottom,width:right-left,height:bottom-top};
 },move(value){pos=target=value;pending.length=0;draw(0,true)},get position(){return pos}};

};
