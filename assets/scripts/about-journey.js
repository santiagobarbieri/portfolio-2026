/* A single scroll clock drives the five chapters and their shared photograph. */
(() => {
  window.createAboutJourney = ({scroller,root,makeImage,work,interests,bio,credentials,portrait=null,initial='opening',onChapter,close}) => {
    const controller=new AbortController(),{signal}=controller;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const keys=['testament','work','interests','credentials','ending'];
    const chapterNames=['Presentación','Mi trabajo','Gustos','Credenciales','Seguimos'];
    const NS='http://www.w3.org/2000/svg',D=document.querySelector('.study-home .study-mark path').getAttribute('d');
    const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
    const seg=(p,a,b)=>clamp((p-a)/(b-a));
    const ease=t=>t*t*(3-2*t);
    const node=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el};
    const mark=cls=>{const el=document.createElementNS(NS,'svg');el.setAttribute('viewBox','0 0 50 50');el.setAttribute('class',cls);el.setAttribute('aria-hidden','true');const p=document.createElementNS(NS,'path');p.setAttribute('d',D);el.append(p);return el};
    const imageField=image=>{const el=node('div','about-model-image');el.append(makeImage(image,false));return el};
    let timeline=[],frame=0,resizeFrame=0,disposed=false,linear=false,active=-1,max=1,current=null,last=0;
    let W=0,H=0,scaleEnd=1,railMax=0,panelCenters=[],workIndex=-1,displayedPercent=-1,galleryIndex=-1,galleryWidth=0,bridge=null;
    const entered=[],chapterAnimations=[];
    const defsSVG=document.createElementNS(NS,'svg');defsSVG.setAttribute('class','about-model-defs');defsSVG.setAttribute('aria-hidden','true');
    const defs=document.createElementNS(NS,'defs');defsSVG.append(defs);root.append(defsSVG);
    const paths=[],token='about-'+Math.random().toString(36).slice(2,9);
    const track=node('div','about-model-track'),stage=node('div','about-model-stage');track.append(stage);
    const scenes=keys.map((key,i)=>{
      const el=node('section',`about-model-scene about-model-scene--${key}`);
      // Removing the portal must never release a title above a later chapter.
      el.style.zIndex=String(i);el.dataset.aboutChapter=key;
      el.setAttribute('aria-label',['Presentación','Una selección de mi trabajo','Gustos y exploraciones personales','Credenciales','Final del recorrido'][i]);stage.append(el);
      if(i){const cp=document.createElementNS(NS,'clipPath');cp.id=token+i;cp.setAttribute('clipPathUnits','userSpaceOnUse');const path=document.createElementNS(NS,'path');path.setAttribute('d',D);cp.append(path);defs.append(cp);paths[i]={path,id:cp.id};}
      return el;
    });
    const controls=node('div','about-model-controls'),toolbar=node('div','about-model-toolbar');
    const signature=node('div','about-model-signature');signature.append(mark('about-model-signature__mark'),node('span','','SANTIAGO BARBIERI'));
    const intro=node('div','about-model-intro'),copy=node('div','about-model-copy');
    copy.append(node('p','about-model-kicker','Sobre mí · Buenos Aires'),node('h1','about-model-title','Hola, soy Santiago.'),node('p','about-model-lead',bio.lead),...bio.paragraphs.map(text=>node('p','about-model-paragraph',text)));
    const portraitField=portrait?imageField(portrait):node('div','about-model-image');portraitField.classList.add('about-model-portrait');intro.append(copy,portraitField);scenes[0].append(intro);
    const scrollHint=node('p','about-model-scroll-hint','Seguí scrolleando');scenes[0].append(scrollHint);
    const workHeading=node('header','about-model-scene-heading');workHeading.append(node('h2','','Mi trabajo'),node('p','','Dirección creativa, identidad y fotografía.'));
    const workCount=node('p','about-model-work-count','01 / '+String(work.length).padStart(2,'0'));workCount.setAttribute('aria-hidden','true');
    const rail=node('div','about-model-rail');scenes[1].append(workHeading,workCount,rail);
    const mediaNodes=[];
    const panels=work.map(item=>{
      const panel=node('article','about-model-panel'),media=imageField(item.image),caption=node('div','about-model-caption'),head=node('div','about-model-caption__head');mediaNodes.push(media);
      head.append(node('h3','',item.name));if(item.year)head.append(node('span','',item.year));
      caption.append(head,node('p','',item.detail));panel.append(media,caption);rail.append(panel);return panel;
    });
    const tasteHeading=node('header','about-model-tastes-heading');tasteHeading.append(node('h2','','Gustos y exploraciones'),node('p','','Fotografía, afiches y tapas rediseñadas.'));scenes[2].append(tasteHeading);
    const deck=node('div','about-model-gallery');scenes[2].append(deck);
    const topics=[
      {key:'photography',name:'Fotografía',detail:'Paisajes y escenas de Zapallar, Chile.',items:interests.filter(i=>i.kind==='photography')},
      {key:'music',name:'Música',detail:'Afiches personales.',items:interests.filter(i=>i.kind==='music')},
      {key:'cinema',name:'Cine y libros',detail:'Afiches y tapas rediseñadas.',items:interests.filter(i=>i.kind==='cinema'||i.kind==='design')}
    ];
    let targetMedia;
    const groups=topics.map((topic,i)=>{
      const group=node('article','about-model-gallery-group'),text=node('div','about-model-gallery-copy'),grid=node('div','about-model-gallery-grid');
      group.dataset.topic=topic.key;group.style.zIndex=String(i);group.setAttribute('aria-label',topic.name);
      text.append(node('span','about-model-gallery-count',`${String(i+1).padStart(2,'0')} / 03`),node('h3','',topic.name),node('p','',topic.detail));
      topic.items.forEach((item,j)=>{
        const figure=node('figure','about-model-piece'),media=imageField(item.image);figure.dataset.kind=item.kind;
        figure.append(media,node('figcaption','',item.label));grid.append(figure);
        if(i===0&&j===0){targetMedia=media;figure.classList.add('about-model-piece--bridge')}
      });
      group.append(text,grid);deck.append(group);return group;
    });
    const credentialBody=node('div','about-model-credential-body'),credentialIntro=node('header','about-model-credential-intro');
    const credentialMark=mark('about-model-credential-mark');credentialIntro.append(node('p','about-model-kicker','Formación'),node('h2','about-model-title','Credenciales.'),credentialMark);
    const rows=node('div','about-model-rows');
    credentials.forEach(item=>{const row=node('article','about-model-row');row.append(node('h3','',item.title),node('p','',item.detail),node('p','about-model-issuer',item.issuer));rows.append(row)});
    credentialBody.append(credentialIntro,rows);scenes[3].append(credentialBody);
    const ending=node('div','about-model-ending'),endingCopy=node('div','about-model-ending-copy'),endingFigure=node('figure','about-model-ending-figure');
    endingFigure.append(imageField(interests.find(i=>i.image.src.includes('DSC01575'))?.image||interests[0].image),node('figcaption','','Zapallar, Chile · Fotografía personal'));
    const returnButton=node('button','about-model-return','Volver a proyectos');returnButton.type='button';returnButton.dataset.cursorLabel='Volver a proyectos';returnButton.addEventListener('click',close,{signal});
    endingCopy.append(node('p','about-model-kicker','Santiago Barbieri'),node('h2','about-model-title','Identidades, imágenes y exploraciones.'),returnButton);ending.append(endingCopy,endingFigure);scenes[4].append(ending);
    const closeButton=node('button','about-model-close');closeButton.type='button';closeButton.setAttribute('aria-label','Cerrar Sobre mí');
    const closeIcon=node('span','','×');closeIcon.setAttribute('aria-hidden','true');closeButton.append(node('span','','CERRAR'),closeIcon);closeButton.addEventListener('click',close,{signal});
    const progress=node('div','about-model-progress nav-progress');progress.setAttribute('role','progressbar');progress.setAttribute('aria-label','Recorrido de Sobre mí');progress.setAttribute('aria-valuemin','0');progress.setAttribute('aria-valuemax','100');
    const ring=document.createElementNS(NS,'svg');ring.setAttribute('viewBox','0 0 60 60');ring.setAttribute('aria-hidden','true');
    const circles=['ring-track','ring-value'].map(cls=>{const c=document.createElementNS(NS,'circle');c.setAttribute('class',cls);c.setAttribute('cx','30');c.setAttribute('cy','30');c.setAttribute('r','27');c.setAttribute('pathLength','100');ring.append(c);return c});
    const percentage=node('span','about-model-progress__value','0');percentage.setAttribute('aria-hidden','true');
    const chapterLabel=node('span','about-model-chapter','01 / 05 · Presentación');chapterLabel.setAttribute('aria-hidden','true');
    progress.append(ring,percentage);toolbar.append(signature,closeButton);controls.append(toolbar,progress,chapterLabel);root.append(controls,track);document.body.dataset.aboutJourney='true';
    const revealIntro=()=>{const loader=document.querySelector('.study-section-loader');if(loader&&loader.dataset.phase!=='leaving')return;root.classList.add('is-ready');readyObserver.disconnect()};
    const readyObserver=new MutationObserver(revealIntro);readyObserver.observe(document.body,{subtree:true,attributes:true,attributeFilter:['data-section-loading','data-phase'],childList:true});revealIntro();
    function setChapter(i){
      if(i===active)return;
      const previous=active;active=i;root.dataset.chapter=keys[i];chapterLabel.textContent=`${String(i+1).padStart(2,'0')} / 05 · ${chapterNames[i]}`;controls.dataset.tone=i===1?'dark':'light';
      scenes.forEach((el,n)=>{el.inert=!linear&&n!==i;if(!linear)el.setAttribute('aria-hidden',String(n!==i));else el.removeAttribute('aria-hidden')});
      chapterAnimations.splice(0).forEach(a=>a.cancel());
      if(previous!==-1&&!reduced.matches){
        chapterAnimations.push(chapterLabel.animate([{opacity:.65,translate:'0 3px'},{opacity:1,translate:'0 0'}],{duration:300,easing:'ease-out'}));
        chapterAnimations.push(progress.animate([{scale:.96},{scale:1}],{duration:300,easing:'ease-out'}));
      }
      displayedPercent=-1;onChapter(keys[i]);
    }
    function paintProgress(p){
      root.style.setProperty('--about-progress',String(p));circles[1].style.strokeDashoffset=String(100*(1-p));const percent=Math.round(p*100);
      if(percent===displayedPercent)return;displayedPercent=percent;percentage.textContent=String(percent);progress.setAttribute('aria-valuenow',String(percent));progress.setAttribute('aria-valuetext',`${percent}% · ${chapterNames[Math.max(0,active)]}`);
    }
    function setGallery(i){
      if(i===galleryIndex)return;galleryIndex=i;root.dataset.topic=topics[i].key;
      groups.forEach((group,n)=>{group.inert=!linear&&n!==i;if(!linear)group.setAttribute('aria-hidden',String(n!==i));else group.removeAttribute('aria-hidden')});
    }
    function paint(time=performance.now()){
      frame=0;if(disposed||document.body.hasAttribute('data-about-returning'))return;
      if(linear){
        let chapter=0;scenes.forEach((el,i)=>{if(el.getBoundingClientRect().top<scroller.clientHeight*.45)chapter=i});setChapter(chapter);setGallery(0);
        paintProgress(clamp(scroller.scrollTop/Math.max(1,scroller.scrollHeight-scroller.clientHeight)));return;
      }
      const target=clamp(scroller.scrollTop/max),dt=last?Math.min(40,time-last):16;last=time;if(current===null)current=target;
      current+=(target-current)*(1-Math.exp(-dt/190));if(Math.abs(target-current)*max<.2)current=target;
      const position=current*max;
      scenes.forEach((el,i)=>{
        const t=i?seg(position,...timeline[i].enter):1,covered=i<keys.length-1&&position>=timeline[i+1].enter[1];el.style.visibility=t>0&&!covered?'visible':'hidden';
        if(i&&t>0&&t<1){const s=.3+(scaleEnd-.3)*ease(t);paths[i].path.setAttribute('transform',`translate(${W/2} ${H/2}) rotate(${(i%2?-1:1)*3*(1-ease(t))}) scale(${s}) translate(-25 -25)`);el.style.clipPath=`url(#${paths[i].id})`}else el.style.clipPath='none';
      });
      const entry=(i,a=.08,b=.65)=>{const [start,end]=timeline[i].enter;if(position<=start)entered[i]=false;else if(position>=end)entered[i]=true;return entered[i]?1:ease(seg(position,start+(end-start)*a,start+(end-start)*b))};
      // Content stays opaque: the physical sheet controls what can be seen in both directions.
      const lift=(el,t,y=12)=>{el.style.transform=`translate3d(0,${(1-t)*y}px,0)`};
      scrollHint.style.opacity=String(1-seg(position,H*.35,H*.95));
      const introExit=seg(position,...timeline[1].enter);copy.style.transform=`translateY(${-introExit*8}px)`;portraitField.style.transform=`translateY(${-introExit*18}px)`;
      const x=-ease(seg(position,...timeline[1].motion))*railMax;
      lift(workHeading,entry(1),10);lift(workCount,entry(1),10);rail.style.transform=`translateX(${x}px)`;
      panels.forEach((panel,i)=>lift(panel,entry(1,.1+i*.03,.6+i*.03),18));
      let nearest=0;panelCenters.forEach((center,i)=>{if(Math.abs(center+x-W/2)<Math.abs(panelCenters[nearest]+x-W/2))nearest=i});
      if(nearest!==workIndex){workIndex=nearest;workCount.textContent=`${String(nearest+1).padStart(2,'0')} / ${String(work.length).padStart(2,'0')}`}
      lift(tasteHeading,entry(2),8);
      let selectedGroup=0;
      groups.forEach((group,i)=>{
        const t=i?ease(seg(position,...timeline[2].groups[i])):1;
        const covered=i<groups.length-1&&position>=timeline[2].groups[i+1][1];
        group.style.visibility=t>0&&!covered?'inherit':'hidden';group.style.transform=`translateX(${(1-t)*galleryWidth}px)`;
        if(t>=.7)selectedGroup=i;
      });setGallery(selectedGroup);
      if(bridge){
        const q=ease(seg(position,...timeline[2].enter)),a=bridge.from,b=bridge.to;
        // The shared photograph can cross the deck boundary only during the portal.
        deck.style.overflow=q<1?'visible':'';
        const box={x:a.x+(b.x-a.x)*q,y:a.y+(b.y-a.y)*q,w:a.w+(b.w-a.w)*q};
        mediaNodes.at(-1).style.transform=q?`translate(${box.x-a.x}px,${box.y-a.y}px) scale(${box.w/a.w})`:'';
        targetMedia.style.transform=q<1?`translate(${box.x-b.x}px,${box.y-b.y}px) scale(${box.w/b.w})`:'';
      }
      lift(credentialBody,entry(3),14);lift(ending,entry(4),14);
      let chapter=0;timeline.forEach((section,i)=>{if(position>=section.enter[0]+(section.enter[1]-section.enter[0])*.7)chapter=i});setChapter(chapter);paintProgress(current);
      if(current!==target)requestPaint();
    }
    function requestPaint(){if(!frame&&!disposed)frame=requestAnimationFrame(paint)}
    function goTo(key,instant=false){
      const destination=key==='opening'?'testament':key,i=Math.max(0,keys.indexOf(destination));if(instant)current=null;
      scroller.scrollTo({top:linear?scenes[i].offsetTop:timeline[i].destination,behavior:instant||reduced.matches?'instant':'smooth'});requestPaint();
    }
    function buildTimeline(){
      const reading=[H*1.45,Math.max(H*2.7,railMax/.65)+H*1.15,H*4.7,H*1.5,H*1.25];
      let cursor=reading[0];timeline=[{enter:[0,0],start:0,end:cursor,destination:0}];
      for(let i=1;i<keys.length;i++){
        const enter=[cursor,cursor+H*(i===2?1.65:1.45)],start=enter[1],end=start+reading[i],section={enter,start,end,destination:start+Math.min(H*.6,reading[i]*.5)};
        if(i===1)section.motion=[start+H*.5,end-H*.65];
        if(i===2)section.groups=[[0,0],[start+H,start+H*1.75],[start+H*2.8,start+H*3.55]];
        timeline.push(section);cursor=end;
      }
      root.style.setProperty('--about-distance',(H+cursor)+'px');
    }
    function measure(keep=true){
      if(disposed)return;cancelAnimationFrame(frame);frame=0;
      const oldLinear=linear,selected=keys[Math.max(0,active)];let sectionIndex=0,sectionFraction=0;
      if(timeline.length&&!oldLinear){timeline.forEach((s,i)=>{if(scroller.scrollTop>=s.enter[0])sectionIndex=i});sectionFraction=seg(scroller.scrollTop,timeline[sectionIndex].enter[0],timeline[sectionIndex+1]?.enter[0]??max)}
      W=scroller.clientWidth;H=scroller.clientHeight;linear=reduced.matches||H<600||(W<700&&H<760);root.classList.toggle('about-journey--linear',linear);root.style.setProperty('--about-screen',H+'px');
      // Reset transforms before caching geometry; all per-frame motion uses these measurements.
      deck.style.removeProperty('overflow');
      [copy,portraitField,rail,workHeading,workCount,tasteHeading,credentialBody,ending,...panels,...groups,...mediaNodes,targetMedia].forEach(el=>{el.style.removeProperty('transform');el.style.removeProperty('visibility')});
      scenes.forEach(el=>{el.style.removeProperty('visibility');el.style.removeProperty('clip-path')});
      galleryWidth=deck.clientWidth;railMax=Math.max(0,rail.scrollWidth-W);panelCenters=panels.map(p=>p.offsetLeft+p.offsetWidth/2);scaleEnd=Math.max(H/4.8,W/24)*1.1;
      buildTimeline();max=Math.max(1,track.offsetHeight-H);
      bridge=null;
      if(!linear&&targetMedia){
        const a=mediaNodes.at(-1).getBoundingClientRect(),b=targetMedia.getBoundingClientRect();
        bridge={from:{x:a.x-railMax,y:a.y,w:a.width},to:{x:b.x,y:b.y,w:b.width}};
      }
      active=-1;galleryIndex=-1;current=null;last=0;
      if(keep&&oldLinear!==linear)goTo(selected,true);
      else if(keep&&!linear){const a=timeline[sectionIndex].enter[0],b=timeline[sectionIndex+1]?.enter[0]??max;scroller.scrollTop=a+(b-a)*sectionFraction}
      paint();
    }
    scroller.addEventListener('scroll',requestPaint,{passive:true,signal});
    const resize=()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>measure())};window.addEventListener('resize',resize,{passive:true,signal});reduced.addEventListener('change',resize,{signal});
    document.fonts.ready.then(()=>{if(!disposed)resize()});measure(false);goTo(initial,true);paint();
    return{
      ready:Promise.all([...root.querySelectorAll('img')].map(img=>img.decode().catch(()=>{}))).then(()=>{if(!disposed)measure()}),
      goTo:key=>goTo(key),
      destroy(){disposed=true;controller.abort();readyObserver.disconnect();cancelAnimationFrame(frame);cancelAnimationFrame(resizeFrame);chapterAnimations.forEach(a=>a.cancel());delete document.body.dataset.aboutJourney}
    };
  };
})();
