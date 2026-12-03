/* One scroll clock drives the logo portals, image entrances and reading holds. */
(() => {
  window.createAboutJourney = ({scroller,root,makeImage,work,interests,bio,credentials,portrait=null,initial='opening',onChapter,close}) => {
    const controller=new AbortController(),{signal}=controller;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const keys=['testament','work','interests','credentials','ending'];
    const chapterNames=['Presentación','Mi trabajo','Gustos','Credenciales','Fotografía'];
    let timeline=[];
    const entered=[];
    const NS='http://www.w3.org/2000/svg',D=document.querySelector('.study-home .study-mark path').getAttribute('d');
    const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
    const seg=(p,a,b)=>clamp((p-a)/(b-a));
    const ease=t=>t*t*(3-2*t);
    const node=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el};
    const mark=cls=>{const el=document.createElementNS(NS,'svg');el.setAttribute('viewBox','0 0 50 50');el.setAttribute('class',cls);el.setAttribute('aria-hidden','true');const p=document.createElementNS(NS,'path');p.setAttribute('d',D);p.setAttribute('pathLength','1');el.append(p);return el};
    const imageField=image=>{const el=node('div','about-model-image');el.append(makeImage(image,false));return el};
    let frame=0,resizeFrame=0,disposed=false,linear=false,active=-1,max=1,current=null,last=0,railMax=0,displayedPercent=-1;
    let W=0,H=0,scaleEnd=1,panelCenters=[],workIndex=-1;
    const defsSVG=document.createElementNS(NS,'svg');defsSVG.setAttribute('class','about-model-defs');defsSVG.setAttribute('aria-hidden','true');
    const defs=document.createElementNS(NS,'defs');defsSVG.append(defs);root.append(defsSVG);
    const paths=[],token='about-'+Math.random().toString(36).slice(2,9);
    const track=node('div','about-model-track'),stage=node('div','about-model-stage');track.append(stage);
    const scenes=keys.map((key,i)=>{
      const el=node('section',`about-model-scene about-model-scene--${key}`);
      // Keep descendants inside their own sheet even after its clip is removed.
      el.style.zIndex=String(i);el.dataset.aboutChapter=key;el.setAttribute('aria-label',['Presentación','Imágenes de trabajo','Gustos y exploraciones personales','Credenciales','Final del recorrido'][i]);
      stage.append(el);
      if(i){const cp=document.createElementNS(NS,'clipPath');cp.id=token+i;cp.setAttribute('clipPathUnits','userSpaceOnUse');const path=document.createElementNS(NS,'path');path.setAttribute('d',D);cp.append(path);defs.append(cp);paths[i]={path,id:cp.id};}
      return el;
    });
    const controls=node('div','about-model-controls'),toolbar=node('div','about-model-toolbar');
    const signature=node('div','about-model-signature');signature.append(mark('about-model-signature__mark'),node('span','','SANTIAGO BARBIERI'));
    const intro=node('div','about-model-intro'),copy=node('div','about-model-copy');
    const titleBars=[node('p','about-model-kicker','01 / 05 · Sobre mí'),node('h1','about-model-title','Hola, soy Santiago.')];
    const textBars=[node('p','about-model-lead',bio.lead),...bio.paragraphs.map(text=>node('p','about-model-paragraph',text))];
    copy.append(...titleBars,...textBars);
    const portraitField=portrait?imageField(portrait):node('div','about-model-image');portraitField.classList.add('about-model-portrait');intro.append(copy,portraitField);scenes[0].append(intro);
    const scrollHint=node('p','about-model-scroll-hint','Seguí scrolleando');scenes[0].append(scrollHint);
    const workHeading=node('h2','about-model-scene-heading','Mi trabajo');
    const workCount=node('p','about-model-work-count','01 / '+String(work.length).padStart(2,'0'));
    workCount.setAttribute('aria-hidden','true');
    const rail=node('div','about-model-rail');scenes[1].append(workHeading,workCount,rail);
    const panels=work.map(item=>{
      const panel=node('article','about-model-panel'),media=imageField(item.image),caption=node('div','about-model-caption'),head=node('div','about-model-caption__head');
      head.append(node('h3','',item.name),node('span','',item.year));caption.append(head,node('p','',item.detail));panel.append(media,caption);rail.append(panel);return panel;
    });
    const tasteHeading=node('header','about-model-tastes-heading');tasteHeading.append(node('h2','','Gustos'),node('p','','Música, cine, diseño y fotografía. Exploraciones personales.'));scenes[2].append(tasteHeading);
    const collage=node('div','about-model-collage');scenes[2].append(collage);
    const cfg=[[4,12,22,1.4,.4],[31,2,14,.7,.6],[53,8,13,.7,.4],[77,0,14,.7,.6],[6,62,13,.7,.5],[28,65,21,1.4,.4],[56,64,13,.7,.6],[77,66,20,1.4,.4]];
    const items=cfg.map((c,i)=>{
      const item=interests[i],el=node('figure','about-model-piece');el.dataset.kind=item.kind;
      el.append(imageField(item.image),node('figcaption','',item.label));collage.append(el);return{el,c};
    });
    // A single complete mark anchors this scene; no repeating logo wallpaper.
    const credentialMark=mark('about-model-credential-mark');scenes[3].append(credentialMark);
    const rows=node('div','about-model-rows'),credentialHeading=node('h2','about-model-title','Credenciales.');rows.append(credentialHeading);
    const rowNodes=credentials.map(item=>{const row=node('article','about-model-row');row.append(node('i','about-model-rule'),node('h3','',item.title),node('p','',item.detail),node('p','about-model-issuer',item.issuer));rows.append(row);return row});scenes[3].append(rows);
    const ending=node('figure','about-model-ending');ending.append(imageField(interests[0].image),node('figcaption','','Zapallar, Chile · Fotografía personal'));scenes[4].append(ending);
    const closeButton=node('button','about-model-close');closeButton.type='button';closeButton.setAttribute('aria-label','Cerrar Sobre mí');
    const closeIcon=node('span','','×');closeIcon.setAttribute('aria-hidden','true');closeButton.append(node('span','','CERRAR'),closeIcon);closeButton.addEventListener('click',close,{signal});
    const progress=node('div','about-model-progress nav-progress');
    progress.setAttribute('role','progressbar');
    progress.setAttribute('aria-label','Recorrido de Sobre mí');
    progress.setAttribute('aria-valuemin','0');progress.setAttribute('aria-valuemax','100');
    const ring=document.createElementNS(NS,'svg');
    ring.setAttribute('viewBox','0 0 60 60');ring.setAttribute('aria-hidden','true');
    const circles=['ring-track','ring-value'].map(cls=>{
      const circle=document.createElementNS(NS,'circle');
      circle.setAttribute('class',cls);circle.setAttribute('cx','30');circle.setAttribute('cy','30');
      circle.setAttribute('r','27');circle.setAttribute('pathLength','100');ring.append(circle);return circle;
    });
    const percentage=node('span','about-model-progress__value','0');percentage.setAttribute('aria-hidden','true');
    const chapterLabel=node('span','about-model-chapter','01 / 05 · Presentación');
    chapterLabel.setAttribute('aria-hidden','true');
    progress.append(ring,percentage);toolbar.append(signature,closeButton);controls.append(toolbar,progress,chapterLabel);
    root.append(controls,track);document.body.dataset.aboutJourney='true';
    const revealIntro=()=>{
      const loader=document.querySelector('.study-section-loader');
      if(loader&&loader.dataset.phase!=='leaving')return;
      root.classList.add('is-ready');readyObserver.disconnect();
    };
    const readyObserver=new MutationObserver(revealIntro);
    readyObserver.observe(document.body,{subtree:true,attributes:true,attributeFilter:['data-section-loading','data-phase'],childList:true});
    revealIntro();
    function setChapter(i){
      if(i===active)return;
      active=i;root.dataset.chapter=keys[i];
      chapterLabel.textContent=`${String(i+1).padStart(2,'0')} / 05 · ${chapterNames[i]}`;
      controls.dataset.tone=i===1?'dark':'light';
      scenes.forEach((el,n)=>{
        el.inert=!linear&&n!==i;
        if(!linear)el.setAttribute('aria-hidden',String(n!==i));else el.removeAttribute('aria-hidden');
      });
      // Chapters are discrete; the ring follows the continuously painted position.
      displayedPercent=-1;onChapter(keys[i]);
    }
    function paintProgress(p){
      root.style.setProperty('--about-progress',String(p));
      circles[1].style.strokeDashoffset=String(100*(1-p));
      const percent=Math.round(p*100);
      if(percent===displayedPercent)return;
      displayedPercent=percent;percentage.textContent=String(percent);
      progress.setAttribute('aria-valuenow',String(percent));
      progress.setAttribute('aria-valuetext',`${percent}% · ${chapterNames[Math.max(0,active)]}`);
    }
    function paint(time=performance.now()){
      frame=0;if(disposed||document.body.hasAttribute('data-about-returning'))return;
      if(linear){
        let chapter=0;
        scenes.forEach((el,i)=>{if(el.getBoundingClientRect().top<scroller.clientHeight*.45)chapter=i});
        setChapter(chapter);
        paintProgress(clamp(scroller.scrollTop/Math.max(1,scroller.scrollHeight-scroller.clientHeight)));
        return;
      }
      const target=clamp(scroller.scrollTop/max),dt=last?Math.min(40,time-last):16;
      last=time;if(current===null)current=target;
      current+=(target-current)*(1-Math.exp(-dt/190));
      if(Math.abs(target-current)*max<.2)current=target;
      const position=current*max;
      scenes.forEach((el,i)=>{
        const t=i?seg(position,...timeline[i].enter):1;
        const covered=i<keys.length-1&&position>=timeline[i+1].enter[1];
        el.style.visibility=t>0&&!covered?'visible':'hidden';
        if(i&&t>0&&t<1){
          // Interpolate coverage rather than exponential zoom concentrated at the end.
          const s0=.3,s=s0+(scaleEnd-s0)*ease(t);
          const rotation=(i%2?-1:1)*5*(1-ease(t));
          paths[i].path.setAttribute('transform',`translate(${W/2} ${H/2}) rotate(${rotation}) scale(${s}) translate(-25 -25)`);
          el.style.clipPath=`url(#${paths[i].id})`;
        }else el.style.clipPath='none';
      });
      // Incoming content is already present inside the mask. It finishes entering
      // before the surface is fully open, leaving an independent reading interval.
      const entry=(i,a=.12,b=.78)=>{
        const [start,end]=timeline[i].enter,distance=end-start;
        if(position<=start)entered[i]=false;
        else if(position>=end)entered[i]=true;
        // On the return journey the shrinking mask conceals fully read content.
        // Never fade it away while a part of the surface is still exposed.
        return entered[i]?1:ease(seg(position,start+distance*a,start+distance*b));
      };
      const reveal=(el,t,y=14,x=0)=>{
        el.style.opacity=String(t);
        el.style.transform=`translate3d(${(1-t)*x}px,${(1-t)*y}px,0)`;
      };
      scrollHint.style.opacity=String(1-seg(position,H*.35,H*1.05));
      const introExit=seg(position,...timeline[1].enter);
      copy.style.transform=`translateY(${-introExit*10}px)`;
      portraitField.style.transform=`translateY(${-seg(position,0,timeline[1].enter[0])*10-introExit*18}px)`;
      const workEntry=entry(1),workQ=seg(position,...timeline[1].motion),x=-workQ*railMax;
      reveal(workHeading,workEntry,10);reveal(workCount,workEntry,10);
      rail.style.transform=`translateX(${x}px)`;
      panels.forEach((panel,i)=>{
        const t=entry(1,.12+i*.025,.68+i*.025);
        const distance=clamp(Math.abs(panelCenters[i]+x-W/2)/W);
        panel.style.opacity=String(t);
        panel.style.transform=`translateY(${(1-t)*24+distance*5}px) scale(${1-distance*.012})`;
      });
      let nearest=0;
      panelCenters.forEach((center,i)=>{if(Math.abs(center+x-W/2)<Math.abs(panelCenters[nearest]+x-W/2))nearest=i});
      if(nearest!==workIndex){workIndex=nearest;workCount.textContent=`${String(nearest+1).padStart(2,'0')} / ${String(work.length).padStart(2,'0')}`}
      reveal(tasteHeading,entry(2,.08,.54),10);
      items.forEach(({el},i)=>{
        const t=entry(2,.12+i*.035,.58+i*.035);
        reveal(el,t,18,i%2?-8:8);
      });
      reveal(credentialHeading,entry(3,.08,.52),12);
      reveal(credentialMark,entry(3,.12,.72),16);
      rowNodes.forEach((row,i)=>{
        const t=entry(3,.2+i*.12,.65+i*.12);
        reveal(row,t,12);row.firstElementChild.style.transform=`scaleX(${t})`;
      });
      reveal(ending,entry(4,.08,.72),18);
      let chapter=0;
      timeline.forEach((section,i)=>{if(position>=section.enter[1])chapter=i});
      setChapter(chapter);paintProgress(current);
      if(current!==target)requestPaint();
    }
    function requestPaint(){if(!frame&&!disposed)frame=requestAnimationFrame(paint)}
    function goTo(key,instant=false){
      const destination=key==='opening'?'testament':key;
      const i=Math.max(0,keys.indexOf(destination));if(instant)current=null;
      scroller.scrollTo({top:linear?scenes[i].offsetTop:timeline[i].destination,behavior:instant||reduced.matches?'instant':'smooth'});
      requestPaint();
    }
    function buildTimeline(){
      // The portrait and bio are the first scene, already readable after the green opening.
      const reading=[H*1.65,Math.max(H*2.8,railMax/.6)+H*1.4,H*2.5,H*2,H*.9];
      let cursor=reading[0];
      timeline=[{enter:[0,0],start:0,end:cursor,destination:0}];
      for(let i=1;i<keys.length;i++){
        const enter=[cursor,cursor+H*1.65],start=enter[1],end=start+reading[i];
        const section={enter,start,end,destination:start+Math.min(H*.75,reading[i]*.5)};
        if(i===1)section.motion=[start+H*.6,end-H*.8];
        timeline.push(section);cursor=end;
      }
      root.style.setProperty('--about-distance',(H+cursor)+'px');
    }
    function measure(keep=true){
      if(disposed)return;
      cancelAnimationFrame(frame);frame=0;
      const oldLinear=linear,selected=keys[Math.max(0,active)];
      let sectionIndex=0,sectionFraction=0;
      if(timeline.length&&!oldLinear){
        timeline.forEach((section,i)=>{if(scroller.scrollTop>=section.enter[0])sectionIndex=i});
        const a=timeline[sectionIndex].enter[0],b=timeline[sectionIndex+1]?.enter[0]??max;
        sectionFraction=seg(scroller.scrollTop,a,b);
      }
      W=scroller.clientWidth;H=scroller.clientHeight;
      linear=reduced.matches||H<600||(W<700&&H<760);root.classList.toggle('about-journey--linear',linear);
      root.style.setProperty('--about-screen',H+'px');
      scaleEnd=Math.max(H/4.8,W/24)*1.1;railMax=Math.max(0,rail.scrollWidth-W);
      panelCenters=panels.map(panel=>panel.offsetLeft+panel.offsetWidth/2);
      buildTimeline();max=Math.max(1,track.offsetHeight-H);
      collage.classList.toggle('about-model-collage--grid',!linear&&(W<700||collage.clientHeight<W*.41+40));
      items.forEach(({el,c},i)=>{
        const mobile=W<700,width=mobile?28:c[2];el.style.width=width+'vw';el.style.aspectRatio=mobile?'0.78':c[3];
        el.style.left=(mobile?4+(i%3)*32:c[0])+'vw';
        const room=Math.max(0,collage.clientHeight-el.offsetHeight-28);
        const y=mobile?Math.floor(i/3)*(collage.clientHeight/3):c[1]/100*collage.clientHeight;
        el.style.top=Math.min(room,y)+'px';
      });
      scenes.forEach(el=>{el.style.removeProperty('visibility');el.style.removeProperty('clip-path')});
      [scrollHint,copy,rail,workHeading,workCount,tasteHeading,credentialHeading,credentialMark,ending,portraitField,...panels,...titleBars,...textBars,...items.map(i=>i.el),...rowNodes].forEach(el=>{
        el.style.removeProperty('transform');el.style.removeProperty('opacity');el.style.removeProperty('clip-path');
      });
      rowNodes.forEach(row=>row.firstElementChild.style.removeProperty('transform'));
      active=-1;current=null;last=0;
      if(keep&&oldLinear!==linear)goTo(selected,true);
      else if(keep&&!linear){
        const a=timeline[sectionIndex].enter[0],b=timeline[sectionIndex+1]?.enter[0]??max;
        scroller.scrollTop=a+(b-a)*sectionFraction;
      }
      paint();
    }
    scroller.addEventListener('scroll',requestPaint,{passive:true,signal});
    const resize=()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>measure())};
    window.addEventListener('resize',resize,{passive:true,signal});reduced.addEventListener('change',resize,{signal});
    document.fonts.ready.then(()=>{if(!disposed)resize()});
    measure(false);goTo(initial,true);paint();
    return{
      ready:Promise.all([...root.querySelectorAll('img')].map(img=>img.decode().catch(()=>{}))),
      goTo:key=>goTo(key),
      destroy(){
        disposed=true;controller.abort();readyObserver.disconnect();cancelAnimationFrame(frame);cancelAnimationFrame(resizeFrame);
        delete document.body.dataset.aboutJourney;
      }
    };
  };
})();
