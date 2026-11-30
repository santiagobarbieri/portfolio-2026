/* About content follows the supplied landing choreography and section palette. */
(() => {
  window.createAboutJourney = ({scroller,root,makeImage,work,interests,bio,credentials,portrait=null,initial='opening',onChapter,close}) => {
    const controller=new AbortController(),{signal}=controller;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const keys=['opening','testament','work','interests','credentials','ending'];
    const chapterNames=['Sobre mí','Presentación','Mi trabajo','Gustos','Credenciales','Fotografía'];
    let timeline=[];
    const NS='http://www.w3.org/2000/svg',D=document.querySelector('.study-home .study-mark path').getAttribute('d');
    const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
    const seg=(p,a,b)=>clamp((p-a)/(b-a));
    const out=t=>1-Math.pow(1-t,3),ease=t=>t*t*(3-2*t);
    const node=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el};
    const mark=cls=>{const el=document.createElementNS(NS,'svg');el.setAttribute('viewBox','0 0 50 50');el.setAttribute('class',cls);el.setAttribute('aria-hidden','true');const p=document.createElementNS(NS,'path');p.setAttribute('d',D);p.setAttribute('pathLength','1');el.append(p);return el};
    const imageField=image=>{const el=node('div','about-model-image');el.append(makeImage(image,false));return el};
    let frame=0,resizeFrame=0,disposed=false,linear=false,active=-1,max=1,current=null,last=0,railMax=0,displayedPercent=-1;
    let W=0,H=0,cx=0,cy=0,logoScale=1,scaleEnd=1;
    const defsSVG=document.createElementNS(NS,'svg');defsSVG.setAttribute('class','about-model-defs');defsSVG.setAttribute('aria-hidden','true');
    const defs=document.createElementNS(NS,'defs');defsSVG.append(defs);root.append(defsSVG);
    const paths=[],token='about-'+Math.random().toString(36).slice(2,9);
    const track=node('div','about-model-track'),stage=node('div','about-model-stage');track.append(stage);
    const scenes=keys.map((key,i)=>{
      const el=node('section',`about-model-scene about-model-scene--${key}`);el.dataset.aboutChapter=key;el.setAttribute('aria-label',['Inicio de Sobre mí','Presentación','Imágenes de trabajo','Gustos y exploraciones personales','Credenciales','Final del recorrido'][i]);
      stage.append(el);
      if(i){const cp=document.createElementNS(NS,'clipPath');cp.id=token+i;cp.setAttribute('clipPathUnits','userSpaceOnUse');const path=document.createElementNS(NS,'path');path.setAttribute('d',D);cp.append(path);defs.append(cp);paths[i]={path,id:cp.id};}
      return el;
    });
    const controls=node('div','about-model-controls'),toolbar=node('div','about-model-toolbar');
    const signature=node('div','about-model-signature');signature.append(mark('about-model-signature__mark'),node('span','','SANTIAGO BARBIERI'));
    const hero=node('div','about-model-hero'),heroLogo=mark('about-model-hero__mark');
    hero.append(heroLogo,node('h1','about-model-name','Santiago Barbieri'),node('p','about-model-welcome','Diseño, dirección creativa, web y fotografía.'));scenes[0].append(hero);
    const intro=node('div','about-model-intro'),copy=node('div','about-model-copy');
    const titleBars=[node('p','about-model-kicker','Sobre mí'),node('h2','about-model-title','Hola, soy Santiago.')];
    const textBars=[node('p','about-model-lead',bio.lead),...bio.paragraphs.map(text=>node('p','about-model-paragraph',text))];
    copy.append(...titleBars,...textBars);
    const portraitField=portrait?imageField(portrait):node('div','about-model-image');portraitField.classList.add('about-model-portrait');intro.append(copy,portraitField);scenes[1].append(intro);
    const workHeading=node('h2','about-model-scene-heading','Mi trabajo');
    const ghost=mark('about-model-ghost'),rail=node('div','about-model-rail');scenes[2].append(workHeading,ghost,rail);
    const panels=work.map(item=>{
      const panel=node('article','about-model-panel'),media=imageField(item.image),caption=node('div','about-model-caption'),head=node('div','about-model-caption__head');
      head.append(node('h3','',item.name),node('span','',item.year));caption.append(head,node('p','',item.detail));panel.append(media,caption);rail.append(panel);return panel;
    });
    const tasteHeading=node('header','about-model-tastes-heading');tasteHeading.append(node('h2','','Gustos'),node('p','','Música, cine, diseño y fotografía. Exploraciones personales.'));scenes[3].append(tasteHeading);
    const collage=node('div','about-model-collage');scenes[3].append(collage);
    const cfg=[[4,12,22,1.4,.4],[31,2,14,.7,.6],[53,8,13,.7,.4],[77,0,14,.7,.6],[6,62,13,.7,.5],[28,65,21,1.4,.4],[56,64,13,.7,.6],[77,66,20,1.4,.4]];
    const items=cfg.map((c,i)=>{
      const item=interests[i],el=node('figure','about-model-piece');el.dataset.kind=item.kind;
      el.append(imageField(item.image),node('figcaption','',item.label));collage.append(el);return{el,c};
    });
    const marquee=node('div','about-model-marquee');for(let i=0;i<8;i++)marquee.append(mark(''));scenes[4].append(marquee);
    const rows=node('div','about-model-rows');rows.append(node('h2','about-model-title','Credenciales.'));
    const rowNodes=credentials.map(item=>{const row=node('article','about-model-row');row.append(node('i','about-model-rule'),node('h3','',item.title),node('p','',item.detail),node('p','about-model-issuer',item.issuer));rows.append(row);return row});scenes[4].append(rows);
    const ending=node('figure','about-model-ending');ending.append(imageField(interests[0].image),node('figcaption','','Zapallar, Chile · Fotografía personal'));scenes[5].append(ending);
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
    progress.append(ring,percentage);toolbar.append(signature,closeButton);controls.append(toolbar,progress);
    root.append(controls,track);document.body.dataset.aboutJourney='true';
    const readyObserver=new MutationObserver(()=>{if(!document.body.hasAttribute('data-section-loading')&&!document.querySelector('.study-section-loader')){root.classList.add('is-ready');readyObserver.disconnect()}});
    readyObserver.observe(document.body,{attributes:true,attributeFilter:['data-section-loading'],childList:true});
    function setChapter(i){
      if(i===active)return;
      active=i;root.dataset.chapter=keys[i];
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
      current+=(target-current)*(1-Math.exp(-dt/220));
      if(Math.abs(target-current)<.0001)current=target;
      const position=current*max;
      scenes.forEach((el,i)=>{
        const t=i?seg(position,...timeline[i].enter):1;
        const covered=i<keys.length-1&&position>=timeline[i+1].enter[1];
        el.style.visibility=t>0&&!covered?'visible':'hidden';
        if(i&&t>0&&t<1){
          // Interpolate coverage rather than exponential zoom concentrated at the end.
          const s0=i===1?logoScale:.3,s=s0+(scaleEnd-s0)*ease(t);
          const rotation=(i%2?-1:1)*12*(1-ease(t));
          paths[i].path.setAttribute('transform',`translate(${i===1?cx:W/2} ${i===1?cy:H/2}) rotate(${rotation}) scale(${s}) translate(-25 -25)`);
          el.style.clipPath=`url(#${paths[i].id})`;
        }else el.style.clipPath='none';
      });
      // Keep the outgoing hero intact until the next surface covers it.
      const introQ=seg(position,timeline[1].enter[0]+H*.6,timeline[1].enter[1]+H*.55);
      titleBars.forEach((el,i)=>{
        const t=out(seg(introQ,i*.06,.42+i*.06));
        el.style.transform=`translateY(${(1-t)*16}px)`;el.style.opacity=String(t);
      });
      textBars.forEach((el,i)=>{
        const t=out(seg(introQ,.16+i*.06,.62+i*.06));
        el.style.transform=`translateY(${(1-t)*16}px)`;el.style.opacity=String(t);
      });
      const portraitQ=out(seg(introQ,.04,.66));
      portraitField.style.opacity=String(portraitQ);
      portraitField.style.transform=`translateY(${(1-portraitQ)*16}px)`;
      const workQ=seg(position,...timeline[2].motion),x=-workQ*railMax;
      rail.style.transform=`translateX(${x}px)`;
      panels.forEach(panel=>{
        const center=panel.offsetLeft+panel.offsetWidth/2+x,d=clamp(Math.abs(center-W/2)/W);
        panel.style.transform=`scale(${1-.025*d})`;
      });
      const tasteQ=seg(position,timeline[3].enter[0]+H*.65,timeline[3].enter[1]+H*1.1);
      items.forEach(({el},i)=>{
        const t=out(seg(tasteQ,i*.045,i*.045+.46));
        el.style.opacity=String(t);el.style.transform=`translateY(${(1-t)*20}px)`;
      });
      const credentialQ=seg(position,timeline[4].enter[0]+H*.7,timeline[4].enter[1]+H*.65);
      rowNodes.forEach((row,i)=>{
        const t=out(seg(credentialQ,i*.1,.6+i*.1));
        row.style.opacity=String(t);row.style.transform=`translateY(${(1-t)*16}px)`;
        row.firstElementChild.style.transform=`scaleX(${t})`;
      });
      let chapter=0;
      timeline.forEach((section,i)=>{if(position>=section.enter[1])chapter=i});
      setChapter(chapter);paintProgress(current);
      if(current!==target)requestPaint();
    }
    function requestPaint(){if(!frame&&!disposed)frame=requestAnimationFrame(paint)}
    function goTo(key,instant=false){
      const i=Math.max(0,keys.indexOf(key));if(instant)current=null;
      scroller.scrollTo({top:linear?scenes[i].offsetTop:timeline[i].destination,behavior:instant||reduced.matches?'instant':'smooth'});
      requestPaint();
    }
    function buildTimeline(){
      let cursor=H*.75;
      timeline=[{enter:[0,0],destination:0}];
      // Reading space is independent from transitions; work gets a pixel-for-pixel budget.
      const reading=[0,H*2.05,Math.max(H*2.4,railMax/.7)+H*.8,H*2.3,H*1.8,H*.8];
      for(let i=1;i<keys.length;i++){
        const enter=[cursor,cursor+H*1.4],start=enter[1],end=start+reading[i];
        const section={enter,start,end,destination:start+Math.min(H*.75,reading[i]*.5)};
        if(i===2)section.motion=[start+H*.4,end-H*.4];
        timeline.push(section);cursor=end;
      }
      root.style.setProperty('--about-distance',(H+cursor)+'px');
    }
    function measure(keep=true){
      if(disposed)return;
      const oldLinear=linear,selected=keys[Math.max(0,active)];
      let sectionIndex=0,sectionFraction=0;
      if(timeline.length&&!oldLinear){
        timeline.forEach((section,i)=>{if(scroller.scrollTop>=section.enter[0])sectionIndex=i});
        const a=timeline[sectionIndex].enter[0],b=timeline[sectionIndex+1]?.enter[0]??max;
        sectionFraction=seg(scroller.scrollTop,a,b);
      }
      W=scroller.clientWidth;H=scroller.clientHeight;
      linear=reduced.matches||H<600;root.classList.toggle('about-journey--linear',linear);
      root.style.setProperty('--about-screen',H+'px');
      const rect=heroLogo.getBoundingClientRect(),st=stage.getBoundingClientRect();
      cx=rect.left+rect.width/2-st.left;cy=rect.top+rect.height/2-st.top;logoScale=rect.width/50;
      scaleEnd=Math.max(H/4.8,W/24)*1.1;railMax=Math.max(0,rail.scrollWidth-W);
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
      [hero,rail,ghost,marquee,portraitField,...panels,...titleBars,...textBars,...items.map(i=>i.el),...rowNodes].forEach(el=>{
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
