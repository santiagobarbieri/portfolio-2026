/* The existing About content follows a measured vertical sequence inspired by V4. */
(() => {
  window.createAboutJourney = ({scroller,root,makeImage,work,interests,bio,credentials,portrait=null,initial='opening',onChapter,close}) => {
    const controller=new AbortController(),{signal}=controller;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const keys=['testament','story','approach','disciplines','work','interests','credentials','ending'];
    const names=['Presentación','Recorrido','Mirada','Lo que hago','Mi trabajo','Exploraciones','Formación','Seguimos'];
    const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
    const ease=t=>{t=clamp(t);return t*t*(3-2*t)};
    const seg=(v,a,b)=>ease((v-a)/(b-a));
    const node=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el};
    const mark=cls=>{const el=document.createElementNS('http://www.w3.org/2000/svg','svg');el.setAttribute('viewBox','0 0 50 50');el.setAttribute('class',cls);el.setAttribute('aria-hidden','true');const path=document.createElementNS(el.namespaceURI,'path');path.setAttribute('d',document.querySelector('.study-home .study-mark path').getAttribute('d'));el.append(path);return el};
    const imageField=image=>{const field=node('div','about-model-image');field.append(makeImage(image,false));return field};
    const cut=(parent,tag,cls,text)=>{const wrap=node('div','about-model-cut'),inner=node(tag,cls,text);wrap.append(inner);parent.append(wrap);return inner};
    const move=(el,y=0,scale=1)=>{el.style.transform=`translate3d(0,${y}px,0) scale(${scale})`};
    const reveal=(el,value,from=110)=>{el.style.transform=`translate3d(0,${(1-value)*from}%,0)`};
    const wipe=(el,value,top=false)=>{const rest=(1-value)*100;el.style.clipPath=top?`inset(${rest}% 0 0 0)`:`inset(0 0 ${rest}% 0)`};
    const steps=(q,count)=>{if(count<2)return 0;const value=clamp(q)*(count-1),i=Math.min(count-2,Math.floor(value));return i+seg(value-i,.22,.84)};
    let frame=0,resizeFrame=0,disposed=false,linear=false,active=-1,last=0,current=null;
    let H=1,W=1,total=1,timeline=[],disciplineHeight=1,galleryHeight=1,topicIndex=-1,workIndex=-1,lastPercent=-1;
    const track=node('div','about-model-track'),stage=node('div','about-model-stage');track.append(stage);
    const scenes=keys.map((key,i)=>{const el=node('section',`about-model-scene about-model-scene--${key}`);el.dataset.aboutChapter=key;el.setAttribute('aria-label',names[i]);el.style.zIndex=String(i);stage.append(el);return el});
    const controls=node('div','about-model-controls'),toolbar=node('div','about-model-toolbar'),signature=node('div','about-model-signature');
    signature.append(mark('about-model-signature__mark'),node('span','','SANTIAGO BARBIERI'));
    const closeButton=node('button','about-model-close');closeButton.type='button';closeButton.setAttribute('aria-label','Cerrar Sobre mí');const icon=node('span','','×');icon.setAttribute('aria-hidden','true');closeButton.append(node('span','','CERRAR'),icon);closeButton.addEventListener('click',close,{signal});toolbar.append(signature,closeButton);
    const progress=node('div','about-model-progress nav-progress');progress.setAttribute('role','progressbar');progress.setAttribute('aria-label','Recorrido de Sobre mí');progress.setAttribute('aria-valuemin','0');progress.setAttribute('aria-valuemax','100');
    const ring=document.createElementNS('http://www.w3.org/2000/svg','svg');ring.setAttribute('viewBox','0 0 60 60');ring.setAttribute('aria-hidden','true');
    const circles=['ring-track','ring-value'].map(cls=>{const el=document.createElementNS(ring.namespaceURI,'circle');el.setAttribute('class',cls);el.setAttribute('cx','30');el.setAttribute('cy','30');el.setAttribute('r','27');el.setAttribute('pathLength','100');ring.append(el);return el});
    const percentage=node('span','about-model-progress__value','0');percentage.setAttribute('aria-hidden','true');progress.append(ring,percentage);
    const chapterLabel=node('span','about-model-chapter');chapterLabel.setAttribute('aria-hidden','true');controls.append(toolbar,progress,chapterLabel);root.append(controls,track);document.body.dataset.aboutJourney='true';

    const intro=node('div','about-model-intro'),copy=node('div','about-model-copy');
    cut(copy,'p','about-model-kicker','Sobre mí · Buenos Aires');cut(copy,'h1','about-model-title','Hola, soy\nSantiago.');cut(copy,'p','about-model-lead',bio.lead);
    bio.paragraphs.slice(1).forEach(text=>cut(copy,'p','about-model-paragraph',text));
    const portraitField=portrait?imageField(portrait):node('div','about-model-image');portraitField.classList.add('about-model-portrait');intro.append(copy,portraitField);scenes[0].append(intro);
    const scrollHint=node('p','about-model-scroll-hint','Seguí scrolleando');scenes[0].append(scrollHint);
    const storyHeading=node('header','about-model-scene-heading about-model-story-heading');cut(storyHeading,'h2','about-model-heading','De dónde\nvengo.');cut(storyHeading,'p','about-model-paragraph',bio.paragraphs[0]);
    const storyImage=imageField(work[0].image);storyImage.classList.add('about-model-story-image');
    const storyLines=node('div','about-model-story-lines');
    const facts=[['Apolo Studios','Identidad, prendas y campañas'],['Wildfolk','Identidad y packaging · Proyecto personal'],['Zapallar','Fotografía personal']];
    const storyRows=facts.map(([title,detail])=>{const row=node('article','about-model-story-line'),body=node('div','about-model-story-line-body');body.append(node('h3','',title),node('p','',detail));row.append(body);storyLines.append(row);return row});scenes[1].append(storyHeading,storyImage,storyLines);
    const statement=node('div','about-model-statement'),statementInner=node('div','about-model-statement-inner');cut(statementInner,'h2','about-model-heading','Distintas\nformas.');cut(statementInner,'p','about-model-lead','Una misma manera de mirar.');statement.append(statementInner);scenes[2].append(statement);
    const disciplineHeading=node('header','about-model-scene-heading about-model-discipline-heading');cut(disciplineHeading,'h2','about-model-heading','Lo que hago.');
    const disciplineWindow=node('div','about-model-discipline-window'),disciplineRail=node('div','about-model-discipline-rail');disciplineWindow.append(disciplineRail);
    const disciplineData=[{title:'Identidad visual',item:work[1]},{title:'Dirección creativa',item:work[0]},{title:'Fotografía',item:work[2]}];
    const disciplineItems=disciplineData.map(({title,item})=>{const el=node('article','about-model-panel about-model-discipline-item'),media=imageField(item.image),caption=node('div','about-model-discipline-copy');caption.append(node('h3','',title),node('p','',item.detail));el.append(media,caption);disciplineRail.append(el);return el});scenes[3].append(disciplineHeading,disciplineWindow);
    const workWindow=node('div','about-model-work-window'),workRail=node('div','about-model-rail');workWindow.append(workRail);
    const projects=work.map(item=>{const figure=node('figure','about-model-project'),media=imageField(item.image),caption=node('figcaption','about-model-caption');caption.append(node('h2','',item.name));if(item.year)caption.append(node('span','about-model-caption-year',item.year));caption.append(node('p','',item.detail));figure.append(media,caption);workRail.append(figure);return figure});scenes[4].append(workWindow);
    const tasteHeading=node('header','about-model-tastes-heading');cut(tasteHeading,'h2','about-model-heading','Fuera del encargo.');
    const gallery=node('div','about-model-gallery'),galleryRail=node('div','about-model-gallery-rail');gallery.append(galleryRail);
    const topics=[{key:'photography',name:'Fotografía',detail:'Paisajes y escenas de Zapallar, Chile.',items:interests.filter(i=>i.kind==='photography')},{key:'music',name:'Música',detail:'Afiches personales.',items:interests.filter(i=>i.kind==='music')},{key:'cinema',name:'Cine y libros',detail:'Afiches y tapas rediseñadas.',items:interests.filter(i=>i.kind==='cinema'||i.kind==='design')}];
    const groups=topics.map((topic,i)=>{const group=node('article','about-model-gallery-group'),heading=node('header','about-model-gallery-copy'),grid=node('div','about-model-gallery-grid');group.dataset.topic=topic.key;group.dataset.count=String(topic.items.length);group.setAttribute('aria-label',topic.name);heading.append(node('h3','',topic.name),node('p','',topic.detail),node('span','about-model-gallery-count',`${String(i+1).padStart(2,'0')} / 03`));topic.items.forEach(item=>{const figure=node('figure','about-model-piece');figure.dataset.kind=item.kind;figure.append(imageField(item.image),node('figcaption','',item.label));grid.append(figure)});group.append(heading,grid);galleryRail.append(group);return group});scenes[5].append(tasteHeading,gallery);
    const credentialBody=node('div','about-model-credential-body'),credentialIntro=node('header','about-model-credential-intro');cut(credentialIntro,'h2','about-model-heading','En constante\nproceso.');cut(credentialIntro,'p','about-model-paragraph','Formación en desarrollo web e inglés.');const rows=node('div','about-model-rows');
    const credentialRows=credentials.map(item=>{const row=node('article','about-model-row'),body=node('div','about-model-row-body');body.append(node('h3','',item.title),node('p','',item.detail),node('p','about-model-issuer',item.issuer));row.append(body);rows.append(row);return row});credentialBody.append(credentialIntro,rows);scenes[6].append(credentialBody);
    const ending=node('div','about-model-ending'),endingCopy=node('div','about-model-ending-copy');const endMark=mark('about-model-ending-mark'),markCut=node('div','about-model-cut');markCut.append(endMark);endingCopy.append(markCut);cut(endingCopy,'h2','about-model-heading','Sigamos.');cut(endingCopy,'p','about-model-paragraph','Identidades, imágenes y exploraciones.');
    const returnCut=node('div','about-model-cut'),returnButton=node('button','about-model-return','Volver a proyectos');returnButton.type='button';returnButton.dataset.cursorLabel='Volver a proyectos';returnButton.addEventListener('click',close,{signal});returnCut.append(returnButton);endingCopy.append(returnCut);ending.append(endingCopy);scenes[7].append(ending);

    const introText=[...copy.querySelectorAll('.about-model-cut > *')];
    const sceneCuts=scenes.map(scene=>[...scene.querySelectorAll('.about-model-cut > *')]);
    const allImages=[...root.querySelectorAll('img')];
    const reset=()=>{[...root.querySelectorAll('.about-model-cut > *'),...root.querySelectorAll('.about-model-image'),...allImages,copy,portraitField,statementInner,disciplineWindow,disciplineRail,workRail,galleryRail,endMark,...storyRows,...credentialRows,...groups,...projects,...disciplineItems].forEach(el=>{el.style.removeProperty('transform');el.style.removeProperty('clip-path');el.style.removeProperty('opacity');el.style.removeProperty('height');el.style.removeProperty('top')});};
    function setChapter(index){
      if(active===index)return;active=index;root.dataset.chapter=keys[index];chapterLabel.textContent=`${String(index+1).padStart(2,'0')} / 08 · ${names[index]}`;
      scenes.forEach((scene,i)=>{scene.inert=!linear&&i!==index;if(linear)scene.removeAttribute('aria-hidden');else scene.setAttribute('aria-hidden',String(i!==index));if(scene.inert&&scene.contains(document.activeElement))scroller.focus({preventScroll:true})});lastPercent=-1;onChapter(keys[index]);
    }
    function paintProgress(value){const percent=Math.round(value*100);circles[1].style.strokeDashoffset=String(100*(1-value));if(percent===lastPercent)return;lastPercent=percent;percentage.textContent=String(percent);progress.setAttribute('aria-valuenow',String(percent));progress.setAttribute('aria-valuetext',`${percent}% · ${names[Math.max(0,active)]}`)}
    function cutGroup(index,q,start=.02,spread=.07,end=.28){sceneCuts[index].forEach((el,i)=>reveal(el,seg(q,start+i*spread,end+i*spread)))}
    function animate(index,q){
      switch(index){
        case 0:{const grow=seg(q,.35,.94);introText.forEach((el,i)=>{el.style.transform=`translate3d(0,${-110*seg(q,.30+i*.055,.64+i*.055)}%,0)`});const mobile=W<=700;portraitField.style.top=((mobile?.53:.15)+((mobile?.06:.03)-(mobile?.53:.15))*grow)*H+'px';portraitField.style.height=((mobile?.38:.66)+((mobile?.70:.90)-(mobile?.38:.66))*grow)*H+'px';move(portraitField.querySelector('img'),0,1+.08*grow);scrollHint.style.opacity=String(1-seg(q,0,.12));break;}
        case 1:{cutGroup(index,q);const a=seg(q,0,.48);wipe(storyImage,a,true);move(storyImage.querySelector('img'),(1-a)*H*.12,1.16-.16*a);storyRows.forEach((row,i)=>{const v=seg(q,.20+i*.12,.40+i*.12);wipe(row,v);reveal(row.firstElementChild,v)});break;}
        case 2:{cutGroup(index,q,0,.18,.35);const a=seg(q,.5,1);move(statementInner,-a*H*.10,1+.10*a);break;}
        case 3:{cutGroup(index,q,0,0,.12);wipe(disciplineWindow,seg(q,0,.10),true);const p=steps(clamp((q-.09)/.87),disciplineItems.length);move(disciplineRail,-p*disciplineHeight);disciplineItems.forEach((item,i)=>move(item.querySelector('img'),clamp(i-p,-1,1)*disciplineHeight*.09,1.15));root.dataset.discipline=String(Math.round(p));break;}
        case 4:{const p=steps(q,projects.length);move(workRail,-p*H);projects.forEach((item,i)=>move(item.querySelector('img'),clamp(i-p,-1,1)*H*.12,1.18));if(workIndex!==Math.round(p)){workIndex=Math.round(p);root.dataset.workIndex=String(workIndex)}break;}
        case 5:{cutGroup(index,q,0,0,.26);const p=steps(clamp((q-.22)/.78),groups.length);move(galleryRail,-p*galleryHeight);groups.forEach((group,i)=>{const arrival=i?clamp(p-i+1):seg(q,0,.22);[...group.querySelectorAll('.about-model-piece')].forEach((piece,j)=>{const a=seg(arrival,.04+j*.15,.65+j*.15);const media=piece.querySelector('.about-model-image');wipe(media,a,true);move(media,(1-a)*H*.12);move(media.querySelector('img'),(1-a)*H*.05,1.10-.10*a)});group.inert=i!==Math.round(p);group.setAttribute('aria-hidden',String(i!==Math.round(p)))});if(topicIndex!==Math.round(p)){topicIndex=Math.round(p);root.dataset.topic=topics[topicIndex].key}break;}
        case 6:{cutGroup(index,q,0,.08,.30);credentialRows.forEach((row,i)=>{const a=seg(q,.12+i*.12,.31+i*.12);wipe(row,a);reveal(row.firstElementChild,a)});break;}
        case 7:{cutGroup(index,q,0,.10,.38);const a=seg(q,0,.55);endMark.style.transform=`translate3d(0,${(1-a)*110}%,0) scale(${.4+.6*a})`;break;}
      }
    }
    function paint(time=performance.now()){
      frame=0;if(disposed||document.hidden)return;
      if(linear){let chapter=0;scenes.forEach((scene,i)=>{if(scene.getBoundingClientRect().top<H*.45)chapter=i});setChapter(chapter);paintProgress(clamp(scroller.scrollTop/Math.max(1,scroller.scrollHeight-H)));return;}
      const target=clamp(scroller.scrollTop/H,0,total),dt=last?Math.min(64,time-last):16;last=time;if(current===null)current=target;current+=(target-current)*(1-Math.exp(-dt/85));if(Math.abs(target-current)*H<.2)current=target;
      let index=Math.max(0,timeline.findLastIndex(section=>section.start<=current));const section=timeline[index],local=current-section.start,bridging=index<scenes.length-1&&local>section.length,k=bridging?seg(local,section.length,section.length+.62):0;
      scenes.forEach((scene,i)=>{const visible=i===index||bridging&&i===index+1;scene.style.visibility=visible?'visible':'hidden';if(!visible)return;scene.style.transform=`translate3d(0,${i===index?-k*H:(1-k)*H}px,0)`;const pre=[1,2,5,6,7].includes(i)?.16:0;animate(i,i===index?pre+(1-pre)*clamp(local/section.length):pre*k)});
      setChapter(bridging&&k>.7?index+1:index);paintProgress(clamp(current/total));if(current!==target)requestPaint();
    }
    function requestPaint(){if(!frame&&!disposed&&!document.hidden)frame=requestAnimationFrame(paint)}
    function goTo(key,instant=false){const name=key==='opening'?'testament':key,index=Math.max(0,keys.indexOf(name));if(instant)current=null;scroller.scrollTo({top:linear?scenes[index].offsetTop:timeline[index].destination*H,behavior:instant||reduced.matches?'instant':'smooth'});requestPaint()}
    function measure(keep=true){
      if(disposed)return;cancelAnimationFrame(frame);frame=0;const previousLinear=linear;let anchor=Math.max(0,active),fraction=0;
      if(keep&&timeline.length&&!linear){const position=scroller.scrollTop/H;anchor=Math.max(0,timeline.findLastIndex(section=>section.start<=position));fraction=clamp((position-timeline[anchor].start)/(timeline[anchor].length+(anchor<keys.length-1?.62:0)))}
      W=scroller.clientWidth;H=scroller.clientHeight;linear=reduced.matches||H<600||(W<700&&H<760);root.classList.toggle('about-journey--linear',linear);root.style.setProperty('--about-screen',H+'px');reset();
      const lengths=[1.45,2.05,1.2,3.7,Math.max(2.9,work.length*1.1+.5),4.7,1.6,1.2],landing=[0,.72,.45,.12,.05,.05,.65,.7];let cursor=0;
      timeline=lengths.map((length,i)=>{const section={start:cursor,length,destination:cursor+length*landing[i]};cursor+=length+(i<keys.length-1?.62:0);scenes[i].dataset.aboutStart=String(section.start);scenes[i].dataset.aboutLength=String(length);return section});total=cursor;root.dataset.aboutDistance=String(total);root.style.setProperty('--about-distance',(total+1)*H+'px');
      if(!linear){disciplineHeight=disciplineWindow.clientHeight;galleryHeight=gallery.clientHeight;disciplineItems.forEach(item=>item.style.height=disciplineHeight+'px');projects.forEach(item=>item.style.height=H+'px');groups.forEach(group=>group.style.height=galleryHeight+'px');}
      scenes.forEach(scene=>{scene.style.removeProperty('transform');scene.style.removeProperty('visibility')});groups.forEach(group=>{group.inert=false;group.removeAttribute('aria-hidden')});active=-1;last=0;current=null;
      if(keep){if(previousLinear!==linear)scroller.scrollTop=linear?scenes[anchor].offsetTop:timeline[anchor].destination*H;else if(!linear)scroller.scrollTop=(timeline[anchor].start+fraction*(timeline[anchor].length+(anchor<keys.length-1?.62:0)))*H;}
      paint();
    }
    const resize=()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>measure())};
    scroller.addEventListener('scroll',requestPaint,{passive:true,signal});window.addEventListener('resize',resize,{passive:true,signal});reduced.addEventListener('change',resize,{signal});document.addEventListener('visibilitychange',()=>{last=0;if(!document.hidden)requestPaint()},{signal});
    document.fonts.ready.then(()=>{if(!disposed)resize()});measure(false);goTo(initial,true);paint();
    return {ready:Promise.all(allImages.map(image=>image.decode().catch(()=>{}))).then(()=>{if(!disposed)measure()}),goTo:key=>goTo(key),destroy(){disposed=true;controller.abort();cancelAnimationFrame(frame);cancelAnimationFrame(resizeFrame);delete document.body.dataset.aboutJourney}};
  };
})();
