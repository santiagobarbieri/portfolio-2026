/* The existing About content follows a measured vertical sequence inspired by V4. */
(() => {
  window.createAboutJourney = ({scroller,root,makeImage,work,interests,bio,credentials,portrait=null,initial='opening',onChapter,close,openProject,openImage,onContact}) => {
    const controller=new AbortController(),{signal}=controller;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const touchReading=matchMedia('(max-width:700px), (max-width:900px) and (hover:none) and (pointer:coarse)');
    const keys=['testament','story','approach','disciplines','work','interests','credentials','ending'];
    const names=['Presentación','Recorrido','Mirada','Lo que hago','Mi trabajo','Exploraciones','Formación','Seguimos'];
    const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
    const ease=t=>{t=clamp(t);return t*t*(3-2*t)};
    const seg=(v,a,b)=>ease((v-a)/(b-a));
    const node=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el};
    const mark=cls=>{const el=document.createElementNS('http://www.w3.org/2000/svg','svg');el.setAttribute('viewBox','0 0 50 50');el.setAttribute('class',cls);el.setAttribute('aria-hidden','true');const path=document.createElementNS(el.namespaceURI,'path');path.setAttribute('d',document.querySelector('.study-home .study-mark path').getAttribute('d'));el.append(path);return el};
    const media=new WeakMap();
    // A reserved ratio keeps the natural mobile layout stable before a later
    // chapter is requested. Only nearby chapters fetch their actual artwork.
    const imageField=image=>{
      const field=node('div','about-model-image'),w=image.w||1,h=image.h||1;
      const placeholder='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"></svg>`);
      const element=makeImage({...image,src:placeholder},true);
      element.dataset.aboutSrc=image.src;media.set(element,{src:image.src,promise:null});field.append(element);return field;
    };
    const requestImage=(image,priority='auto')=>{
      const entry=media.get(image);if(disposed||!entry)return Promise.resolve();
      if(priority==='high')image.fetchPriority='high';
      if(entry.promise)return entry.promise;
      image.loading='eager';image.decoding='async';image.fetchPriority=priority;image.src=entry.src;
      entry.promise=image.decode().catch(()=>{});return entry.promise;
    };
    const aborted=new Promise(resolve=>signal.addEventListener('abort',()=>resolve(false),{once:true}));
    const withinBudget=(work,budget)=>{
      let timer;
      return Promise.race([Promise.resolve(work).then(()=>true,()=>false),aborted,new Promise(resolve=>{timer=setTimeout(()=>resolve(false),Math.max(0,budget))})]).finally(()=>clearTimeout(timer));
    };
    const interactiveImage=(image,label,action)=>{
      const field=imageField(image),button=node('button','about-model-image-action');button.type='button';
      button.setAttribute('aria-label',label);button.append(node('span','',label.startsWith('Ver ')?'Ver proyecto ↗':'Ampliar ↗'));
      button.addEventListener('click',action,{signal});field.append(button);return field;
    };
    const cut=(parent,tag,cls,text)=>{
      const wrap=node('div','about-model-cut'+(tag==='p'?' about-model-cut--body':'')),inner=node(tag,cls);
      if(text.includes('\n')){
        inner.setAttribute('aria-label',text.replace(/\n/g,' '));
        text.split('\n').forEach(text=>{const line=node('span','about-model-line'),content=node('span','about-model-line-inner',text);line.setAttribute('aria-hidden','true');line.append(content);inner.append(line)});
      }else inner.textContent=text;
      wrap.append(inner);parent.append(wrap);return inner;
    };
    const move=(el,y=0,scale=1)=>{el.style.transform=`translate3d(0,${y}px,0) scale(${scale})`};
    const textTargets=new WeakMap();
    const targets=el=>{if(!textTargets.has(el)){const lines=[...el.querySelectorAll('.about-model-line-inner')];textTargets.set(el,lines.length?lines:[el])}return textTargets.get(el)};
    const reveal=(el,value,from=110)=>{targets(el).forEach(line=>{const body=el.tagName==='P';line.style.transform=body?`translate3d(0,${(1-value)*24}px,0)`:`translate3d(0,${(1-value)*from}%,0)`;line.style.opacity=String(seg(value,0,body?.65:.25))});if(el.tagName==='BUTTON')setPaintedAccess(el,!linear&&value<1)};
    const leave=(el,value)=>targets(el).forEach(line=>{line.style.transform=el.tagName==='P'?`translate3d(0,${-24*value}px,0)`:`translate3d(0,${-110*value}%,0)`;line.style.opacity=String(1-seg(value,.12,.8))});
    const wipe=(el,value,top=false)=>{const rest=(1-value)*100;el.style.clipPath=top?`inset(${rest}% 0 0 0)`:`inset(0 0 ${rest}% 0)`};
    const steps=(q,count)=>{if(count<2)return 0;const value=clamp(q)*(count-1),i=Math.min(count-2,Math.floor(value));return i+seg(value-i,.22,.84)};
    let frame=0,resizeFrame=0,disposed=false,linear=false,active=-1,last=0,current=null,imageObserver=null;
    let H=1,W=1,total=1,timeline=[],disciplineHeight=1,workHeight=1,galleryHeight=1,topicIndex=-1,workIndex=-1,lastPercent=-1;
    let safeTop=90,safeBottom=84,linearAnchor=null,lastReadingLocation=null,portraitPose={top:0,height:0,endTop:0,endHeight:0};
    const mediaHeights=new WeakMap(),bridge=.62,prepared=[1,2,5,6,7];
    // Match zero velocity at both sides of a bridge, without changing the middle of a chapter.
    const reading=q=>{const b=.12,ramp=t=>b*(-t*t*t+2*t*t);return q<b?ramp(q/b):q>1-b?1-ramp((1-q)/b):q};
    const progressFor=(index,q)=>{const pre=prepared.includes(index)?.16:0;return pre+(1-pre)*reading(clamp(q))};
    const inverse=(fn,value)=>{let a=0,b=1;for(let i=0;i<30;i++){const m=(a+b)/2;if(fn(m)<value)a=m;else b=m}return(a+b)/2};
    const track=node('div','about-model-track'),stage=node('div','about-model-stage');track.append(stage);
    const scenes=keys.map((key,i)=>{const el=node('section',`about-model-scene about-model-scene--${key}`);el.dataset.aboutChapter=key;el.setAttribute('aria-label',names[i]);el.style.zIndex=String(i);stage.append(el);return el});
    const controls=node('div','about-model-controls'),toolbar=node('div','about-model-toolbar'),signature=node('div','about-model-signature');
    signature.append(mark('about-model-signature__mark'),node('span','','SANTIAGO BARBIERI'));
    const closeButton=node('button','about-model-close');closeButton.type='button';closeButton.setAttribute('aria-label','Cerrar Sobre mí');const icon=node('span','','×');icon.setAttribute('aria-hidden','true');closeButton.append(node('span','','CERRAR'),icon);closeButton.addEventListener('click',close,{signal});toolbar.append(signature,closeButton);
    const progress=node('div','about-model-progress nav-progress');progress.setAttribute('role','progressbar');progress.setAttribute('aria-label','Recorrido de Sobre mí');progress.setAttribute('aria-valuemin','0');progress.setAttribute('aria-valuemax','100');
    const ring=document.createElementNS('http://www.w3.org/2000/svg','svg');ring.setAttribute('viewBox','0 0 60 60');ring.setAttribute('aria-hidden','true');
    const circles=['ring-track','ring-value'].map(cls=>{const el=document.createElementNS(ring.namespaceURI,'circle');el.setAttribute('class',cls);el.setAttribute('cx','30');el.setAttribute('cy','30');el.setAttribute('r','27');el.setAttribute('pathLength','100');ring.append(el);return el});
    const percentage=node('span','about-model-progress__value','0');percentage.setAttribute('aria-hidden','true');progress.append(ring,percentage);
    const chapters=node('details','about-model-navigation'),chapterLabel=node('summary','about-model-chapter'),chapterList=node('nav','about-model-index');chapterList.setAttribute('aria-label','Capítulos de Sobre mí');
    const chapterButtons=keys.map((key,i)=>{
      const button=node('button','about-model-index-button');button.type='button';
      button.append(node('span','',String(i+1).padStart(2,'0')),node('span','',names[i]));
      button.addEventListener('click',()=>{chapters.open=false;goTo(key);scroller.focus({preventScroll:true})},{signal});chapterList.append(button);return button;
    });
    chapters.append(chapterLabel,chapterList);controls.append(toolbar,progress,chapters);root.append(controls,track);document.body.dataset.aboutJourney='true';
    chapters.addEventListener('keydown',event=>{if(event.key==='Escape'&&chapters.open){event.preventDefault();event.stopPropagation();chapters.open=false;chapterLabel.focus()}},{signal});
    document.addEventListener('pointerdown',event=>{if(chapters.open&&!chapters.contains(event.target))chapters.open=false},{signal});

    const intro=node('div','about-model-intro'),copy=node('div','about-model-copy');
    cut(copy,'p','about-model-kicker','Sobre mí · Buenos Aires');cut(copy,'h2','about-model-title','Hola, soy\nSantiago.');cut(copy,'p','about-model-lead',bio.lead);
    bio.paragraphs.slice(1).forEach(text=>cut(copy,'p','about-model-paragraph',text));
    const portraitField=portrait?imageField(portrait):node('div','about-model-image');portraitField.classList.add('about-model-portrait');intro.append(copy,portraitField);scenes[0].append(intro);
    const scrollHint=node('p','about-model-scroll-hint','Seguí scrolleando');scenes[0].append(scrollHint);
    const storyHeading=node('header','about-model-scene-heading about-model-story-heading');cut(storyHeading,'h2','about-model-heading','De dónde\nvengo.');cut(storyHeading,'p','about-model-paragraph',bio.paragraphs[0]);
    const storyImage=imageField(work[0].image);storyImage.classList.add('about-model-story-image');
    const storyLines=node('div','about-model-story-lines');
    const facts=[['Apolo Studios','Identidad, prendas y campañas'],['Wildfolk','Identidad y packaging · Proyecto personal'],['Zapallar','Fotografía personal']];
    const storyRows=facts.map(([title,detail])=>{const row=node('article','about-model-story-line'),body=node('div','about-model-story-line-body');body.append(node('h3','',title),node('p','',detail));row.append(body);storyLines.append(row);return row});const storyBody=node('div','about-model-story-body');storyBody.append(storyHeading,storyLines);scenes[1].append(storyBody,storyImage);
    const statement=node('div','about-model-statement'),statementInner=node('div','about-model-statement-inner');cut(statementInner,'h2','about-model-heading','Distintas\nformas.');cut(statementInner,'p','about-model-lead','Una misma manera de mirar.');statement.append(statementInner);scenes[2].append(statement);
    const disciplineHeading=node('header','about-model-scene-heading about-model-discipline-heading');cut(disciplineHeading,'h2','about-model-heading','Lo que hago.');
    const disciplineWindow=node('div','about-model-discipline-window'),disciplineRail=node('div','about-model-discipline-rail');disciplineWindow.append(disciplineRail);
    const disciplineData=[{title:'Identidad visual',item:work[1]},{title:'Dirección creativa',item:work[0]},{title:'Fotografía',item:work[2]}];
    const disciplineItems=disciplineData.map(({title,item})=>{const el=node('article','about-model-panel about-model-discipline-item'),media=imageField(item.image),caption=node('div','about-model-discipline-copy');caption.append(node('h3','',title),node('p','',item.detail));el.append(media,caption);disciplineRail.append(el);return el});scenes[3].append(disciplineHeading,disciplineWindow);
    const workWindow=node('div','about-model-work-window'),workRail=node('div','about-model-rail');workWindow.append(workRail);
    const projects=work.map(item=>{const figure=node('figure','about-model-project'),media=item.slug&&openProject?interactiveImage(item.image,'Ver '+item.name,()=>openProject(item.slug)):openImage?interactiveImage(item.image,'Ampliar '+item.name,()=>openImage(item.image)):imageField(item.image),caption=node('figcaption','about-model-caption');caption.append(node('h2','',item.name));if(item.year)caption.append(node('span','about-model-caption-year',item.year));caption.append(node('p','',item.detail));figure.append(media,caption);workRail.append(figure);return figure});scenes[4].append(workWindow);
    const tasteHeading=node('header','about-model-tastes-heading');cut(tasteHeading,'h2','about-model-heading','Fuera del encargo.');
    const gallery=node('div','about-model-gallery'),galleryRail=node('div','about-model-gallery-rail');gallery.append(galleryRail);
    const topics=[{key:'photography',name:'Fotografía',detail:'Paisajes y escenas de Zapallar, Chile.',items:interests.filter(i=>i.kind==='photography')},{key:'music',name:'Música',detail:'Afiches personales.',items:interests.filter(i=>i.kind==='music')},{key:'cinema',name:'Cine y libros',detail:'Afiches y tapas rediseñadas.',items:interests.filter(i=>i.kind==='cinema'||i.kind==='design')}];
    const groups=topics.map((topic,i)=>{const group=node('article','about-model-gallery-group'),heading=node('header','about-model-gallery-copy'),grid=node('div','about-model-gallery-grid');group.dataset.topic=topic.key;group.dataset.count=String(topic.items.length);group.setAttribute('aria-label',topic.name);heading.append(node('h3','',topic.name),node('p','',topic.detail),node('span','about-model-gallery-count',`${String(i+1).padStart(2,'0')} / 03`));topic.items.forEach(item=>{const figure=node('figure','about-model-piece');figure.dataset.kind=item.kind;figure.append(openImage?interactiveImage(item.image,'Ampliar '+item.label,()=>openImage(item.image)):imageField(item.image),node('figcaption','',item.label));grid.append(figure)});group.append(heading,grid);galleryRail.append(group);return group});scenes[5].append(tasteHeading,gallery);
    const credentialBody=node('div','about-model-credential-body'),credentialIntro=node('header','about-model-credential-intro');cut(credentialIntro,'h2','about-model-heading','En constante\nproceso.');cut(credentialIntro,'p','about-model-paragraph','Formación en desarrollo web e inglés.');const rows=node('div','about-model-rows');
    const credentialRows=credentials.map(item=>{const row=node('article','about-model-row'),body=node('div','about-model-row-body');body.append(node('h3','',item.title),node('p','',item.detail),node('p','about-model-issuer',item.issuer));row.append(body);rows.append(row);return row});credentialBody.append(credentialIntro,rows);scenes[6].append(credentialBody);
    const ending=node('div','about-model-ending'),endingCopy=node('div','about-model-ending-copy');const endMark=mark('about-model-ending-mark'),markCut=node('div','about-model-cut');markCut.append(endMark);endingCopy.append(markCut);cut(endingCopy,'h2','about-model-heading','Sigamos.');cut(endingCopy,'p','about-model-paragraph','Identidades, imágenes y exploraciones.');
    if(onContact){const contactCut=node('div','about-model-cut'),contactButton=node('button','about-model-contact','Hablemos de tu proyecto ↗');contactButton.type='button';contactButton.addEventListener('click',onContact,{signal});contactCut.append(contactButton);endingCopy.append(contactCut)}
    const returnCut=node('div','about-model-cut'),returnButton=node('button','about-model-return','Volver a proyectos');returnButton.type='button';returnButton.dataset.cursorLabel='Volver a proyectos';returnButton.addEventListener('click',close,{signal});returnCut.append(returnButton);endingCopy.append(returnCut);ending.append(endingCopy);scenes[7].append(ending);

    const introText=[...copy.querySelectorAll('.about-model-cut > *')];
    const sceneCuts=scenes.map(scene=>[...scene.querySelectorAll('.about-model-cut > *')]);
    const allImages=[...root.querySelectorAll('img')],allFields=[...root.querySelectorAll('.about-model-image')];
    const sceneImages=scenes.map(scene=>[...scene.querySelectorAll('img')]);
    function warmScene(index,priority='auto'){
      if(index<0||index>=scenes.length||disposed)return [];
      return sceneImages[index].map(image=>requestImage(image,priority));
    }
    function warmAround(index){warmScene(index,'high');warmScene(index+1,'low')}
    function observeNearbyImages(){
      imageObserver?.disconnect();
      if(!linear)return;
      imageObserver ||= new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){requestImage(target);imageObserver.unobserve(target)}}),{root:scroller,rootMargin:'150% 0px 150% 0px'});
      allImages.forEach(image=>{if(!media.get(image)?.promise)imageObserver.observe(image)});
    }
    function prepareVisible({budget=180}={}){
      if(disposed)return Promise.resolve(false);
      const viewport=scroller.getBoundingClientRect();
      const visible=allImages.filter(image=>{
        const scene=image.closest('.about-model-scene');
        if(!linear&&getComputedStyle(scene).visibility==='hidden')return false;
        const rect=image.getBoundingClientRect();return rect.width&&rect.height&&rect.bottom>viewport.top&&rect.top<viewport.bottom&&rect.right>viewport.left&&rect.left<viewport.right;
      });
      return withinBudget(Promise.all(visible.map(image=>requestImage(image,'high'))),budget);
    }
    function prepareLocation(location,{budget=180}={}){
      const index=keys.indexOf(location?.key==='opening'?'testament':location?.key);
      if(index<0||disposed)return Promise.resolve(false);
      warmAround(index);
      const nodes=railNodes[index]||[scenes[index]],section=nodes[Math.round(clamp(Number(location.item)||0,0,nodes.length-1))];
      return withinBudget(Promise.all([...section.querySelectorAll('img')].map(image=>requestImage(image,'high'))),budget);
    }
    const disciplineMedia=disciplineItems.map(item=>item.querySelector('.about-model-image')),projectMedia=projects.map(item=>item.querySelector('.about-model-image'));
    const groupPieces=groups.map(group=>[...group.querySelectorAll('.about-model-piece')].map(piece=>({piece,media:piece.querySelector('.about-model-image'),caption:piece.querySelector('figcaption')})));
    const railNodes={3:disciplineItems,4:projects,5:groups};
    const railPosition=(index,q)=>index===3?steps(clamp((q-.09)/.87),disciplineItems.length):index===4?steps(q,projects.length):steps(clamp((q-.22)/.78),groups.length);
    const parallax=(field,delta,scale)=>move(field.querySelector('img'),clamp(delta,-1,1)*(mediaHeights.get(field)||1)*(scale-1)*.46,scale);
    const fractionForRail=(index,p)=>{
      const count=railNodes[index].length,hold=p===0?.11:p===count-1?-.08:.03;
      const position=Number.isInteger(p)?(p+hold)/Math.max(1,count-1):inverse(q=>steps(q,count),p);
      const q=index===3?.09+.87*position:index===5?.22+.78*position:position;
      const pre=prepared.includes(index)?.16:0;return inverse(reading,clamp((q-pre)/(1-pre)));
    };
    const reset=()=>{[...root.querySelectorAll('.about-model-cut > *,.about-model-line-inner,.about-model-row-body,.about-model-story-line-body,.about-model-piece,.about-model-piece figcaption'),...allFields,scrollHint,...allImages,copy,portraitField,statementInner,disciplineWindow,disciplineRail,workRail,galleryRail,endMark,...storyRows,...credentialRows,...groups,...projects,...disciplineItems].forEach(el=>{el.style.removeProperty('transform');el.style.removeProperty('clip-path');el.style.removeProperty('opacity');el.style.removeProperty('height');el.style.removeProperty('top')});};
    function setPaintedAccess(item,inactive){
      // Native focus must not scroll a clipped rail or an unrevealed action.
      if(inactive&&item.contains(document.activeElement))scroller.focus({preventScroll:true});
      if(item.inert!==inactive)item.inert=inactive;
      const hidden=String(inactive);if(item.getAttribute('aria-hidden')!==hidden)item.setAttribute('aria-hidden',hidden);
    }
    function setRailAccess(items,selected){items.forEach((item,i)=>setPaintedAccess(item,!linear&&i!==selected))}
    function setChapter(index){
      if(active===index)return;active=index;warmAround(index);root.dataset.chapter=keys[index];chapterLabel.textContent=`${String(index+1).padStart(2,'0')} / 08 · ${names[index]}`;chapterLabel.setAttribute('aria-label',`Capítulos. ${names[index]}, ${index+1} de 8`);
      chapterButtons.forEach((button,i)=>{if(i===index)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current')});
      scenes.forEach((scene,i)=>{scene.inert=!linear&&i!==index;if(linear)scene.removeAttribute('aria-hidden');else scene.setAttribute('aria-hidden',String(i!==index));if(scene.inert&&scene.contains(document.activeElement))scroller.focus({preventScroll:true})});lastPercent=-1;onChapter(keys[index]);
    }
    function paintProgress(value){const percent=Math.round(value*100);circles[1].style.strokeDashoffset=String(100*(1-value));if(percent===lastPercent)return;lastPercent=percent;percentage.textContent=String(percent);progress.setAttribute('aria-valuenow',String(percent));progress.setAttribute('aria-valuetext',`${percent}% · ${names[Math.max(0,active)]}`)}
    function cutGroup(index,q,start=.02,spread=.07,end=.28){sceneCuts[index].forEach((el,i)=>reveal(el,seg(q,start+i*spread,end+i*spread)))}
    function animate(index,q){
      switch(index){
        case 0:{const grow=seg(q,.44,.96);introText.forEach((el,i)=>leave(el,seg(q,.22+i*.025,.54+i*.025)));portraitField.style.top=(portraitPose.top+(portraitPose.endTop-portraitPose.top)*grow)+'px';portraitField.style.height=(portraitPose.height+(portraitPose.endHeight-portraitPose.height)*grow)+'px';move(portraitField.querySelector('img'),0,1+.08*grow);scrollHint.style.opacity=String(1-seg(q,0,.16));break;}
        case 1:{cutGroup(index,q);const a=seg(q,0,.48);wipe(storyImage,a,true);move(storyImage.querySelector('img'),(1-a)*(mediaHeights.get(storyImage)||1)*.06,1.16-.16*a);storyRows.forEach((row,i)=>{const v=seg(q,.20+i*.12,.40+i*.12);wipe(row,v);reveal(row.firstElementChild,v)});break;}
        case 2:{cutGroup(index,q,0,.18,.35);const a=seg(q,.5,1);move(statementInner,-a*H*.10,1+.10*a);break;}
        case 3:{cutGroup(index,q,0,0,.12);wipe(disciplineWindow,seg(q,0,.10),true);const p=railPosition(3,q);move(disciplineRail,-p*disciplineHeight);disciplineMedia.forEach((field,i)=>parallax(field,i-p,1.15));root.dataset.discipline=String(Math.round(p));break;}
        case 4:{const p=railPosition(4,q);move(workRail,-p*workHeight);setRailAccess(projects,Math.round(p));projectMedia.forEach((field,i)=>parallax(field,i-p,1.18));if(workIndex!==Math.round(p)){workIndex=Math.round(p);root.dataset.workIndex=String(workIndex)}break;}
        case 5:{
          cutGroup(index,q,0,0,.26);const p=railPosition(5,q);move(galleryRail,-p*galleryHeight);
          groups.forEach((group,i)=>{
            const arrival=i?clamp(p-i+1):seg(q,0,.22);
            groupPieces[i].forEach(({piece,media,caption},j)=>{
              const a=seg(arrival,.04+j*.15,.65+j*.15);
              move(piece,(1-a)*Math.min(48,H*.07));piece.style.opacity=String(seg(a,0,.18));
              wipe(media,a,true);move(media.querySelector('img'),(1-a)*(mediaHeights.get(media)||1)*.04,1.10-.10*a);
              caption.style.opacity=String(seg(a,.4,.92));
            });
          });
          setRailAccess(groups,Math.round(p));
          if(topicIndex!==Math.round(p)){topicIndex=Math.round(p);root.dataset.topic=topics[topicIndex].key}break;
        }
        case 6:{cutGroup(index,q,0,.08,.30);credentialRows.forEach((row,i)=>{const a=seg(q,.12+i*.12,.31+i*.12);wipe(row,a);reveal(row.firstElementChild,a)});break;}
        case 7:{cutGroup(index,q,0,.10,.38);const a=seg(q,0,.55);endMark.style.transform=`translate3d(0,${(1-a)*110}%,0) scale(${.4+.6*a})`;break;}
      }
    }
    function paint(time=performance.now()){
      frame=0;if(disposed||document.hidden)return;
      if(linear&&(scroller.clientWidth!==W||scroller.clientHeight!==H)){measure();return;}
      if(linear){let chapter=0;scenes.forEach((scene,i)=>{if(scene.getBoundingClientRect().top<H*.45)chapter=i});setChapter(chapter);paintProgress(clamp(scroller.scrollTop/Math.max(1,scroller.scrollHeight-H)));lastReadingLocation=getLocation();return;}
      const target=clamp(scroller.scrollTop/H,0,total),dt=last?Math.min(64,time-last):16;last=time;if(current===null)current=target;current+=(target-current)*(1-Math.exp(-dt/85));if(Math.abs(target-current)*H<.2)current=target;
      let index=Math.max(0,timeline.findLastIndex(section=>section.start<=current));const section=timeline[index],local=current-section.start,bridging=index<scenes.length-1&&local>section.length,k=bridging?seg(local,section.length,section.length+bridge):0;
      scenes.forEach((scene,i)=>{const visible=i===index||bridging&&i===index+1;scene.style.visibility=visible?'visible':'hidden';if(!visible)return;scene.style.transform=`translate3d(0,${i===index?-k*H:(1-k)*H}px,0)`;const pre=prepared.includes(i)?.16:0;animate(i,i===index?progressFor(i,local/section.length):pre*k)});
      setChapter(bridging&&k>.7?index+1:index);paintProgress(clamp(current/total));if(current!==target)requestPaint();
    }
    function requestPaint(){if(!frame&&!disposed&&!document.hidden)frame=requestAnimationFrame(paint)}
    function goTo(key,instant=false){const name=key==='opening'?'testament':key,index=Math.max(0,keys.indexOf(name));warmAround(index);if(instant)current=null;scroller.scrollTo({top:linear?Math.max(0,scenes[index].offsetTop+(Number.parseFloat(getComputedStyle(scenes[index]).paddingTop)||0)-safeTop):timeline[index].destination*H,behavior:instant||reduced.matches?'instant':'smooth'});requestPaint()}
    function getLocation(){
      if(linear){
        if(linearAnchor&&Math.abs(scroller.scrollTop-linearAnchor.scrollTop)<1)return {...linearAnchor.location};
        const line=safeTop+(H-safeTop-safeBottom)*.35;
        let index=0;scenes.forEach((scene,i)=>{if(scene.getBoundingClientRect().top<=line)index=i});
        const nodes=railNodes[index]||[scenes[index]];
        let item=0;nodes.forEach((node,i)=>{if(node.getBoundingClientRect().top<=line)item=i});
        const rect=nodes[item].getBoundingClientRect(),flow=(safeTop-rect.top)/Math.max(1,rect.height);
        return {key:keys[index],phase:'reading',item,rail:item,fraction:railNodes[index]?fractionForRail(index,item):index===0&&scroller.scrollTop<1?0:clamp(flow),flow};
      }
      const position=current??scroller.scrollTop/H,index=Math.max(0,timeline.findLastIndex(section=>section.start<=position)),section=timeline[index],local=position-section.start;
      if(local>section.length&&index<keys.length-1)return {key:keys[index],phase:'bridge',fraction:clamp((local-section.length)/bridge),item:0};
      const fraction=clamp(local/section.length),rail=railNodes[index]?railPosition(index,progressFor(index,fraction)):0;
      return {key:keys[index],phase:'reading',fraction,item:Math.round(rail),rail};
    }
    function restoreLocation(location){
      if(!location||!keys.includes(location.key)||!Number.isFinite(location.fraction))return false;
      let index=keys.indexOf(location.key),fraction=clamp(location.fraction);warmAround(index);
      linearAnchor=null;
      if(linear){
        let item=location.item||0;
        if(location.phase==='bridge'){
          if(fraction>.5){index=Math.min(keys.length-1,index+1);item=0}else item=(railNodes[index]?.length||1)-1;
        }
        const nodes=railNodes[index]||[scenes[index]],element=nodes[clamp(item,0,nodes.length-1)],rect=element.getBoundingClientRect();
        const top=scroller.scrollTop+rect.top-safeTop+(Number.isFinite(location.flow)?location.flow*rect.height:0);
        scroller.scrollTop=top;linearAnchor={scrollTop:scroller.scrollTop,location:{...location}};
      }else{
        const section=timeline[index],position=section.start+(location.phase==='bridge'&&index<keys.length-1?section.length+fraction*bridge:fraction*section.length);
        scroller.scrollTop=position*H;current=scroller.scrollTop/H;last=0;
      }
      paint();return true;
    }
    function layout(){
      const mobile=W<=700,toolbarBottom=Math.max(...[...document.querySelectorAll(".study-heading,.study-navigation")].map(node=>node.getBoundingClientRect().bottom));
      safeTop=Math.ceil(toolbarBottom+22);safeBottom=Math.ceil(H-progress.getBoundingClientRect().top+20);
      root.style.setProperty('--about-content-top',safeTop+'px');root.style.setProperty('--about-bottom',safeBottom+'px');
      if(linear)return;
      const copyHeight=copy.offsetHeight,copyTop=mobile?Math.max(H*.11,safeTop):Math.max(safeTop,Math.min((H-copyHeight)/2,H-safeBottom-copyHeight));
      root.style.setProperty('--about-copy-top',copyTop+'px');
      const photoTop=mobile?Math.max(H*.53,copyTop+copyHeight+56):H*.15;
      portraitPose={top:photoTop,height:mobile?Math.min(H*.38,H-safeBottom-photoTop):H*.66,endTop:mobile?safeTop:H*.03,endHeight:mobile?Math.min(H*.70,H-safeBottom-safeTop):H*.90};
      root.style.setProperty('--about-hint-top',Math.max(copyTop+copyHeight+18,photoTop-34)+'px');
      const storyTop=Math.max(H*(mobile?.10:.13),safeTop),headingHeight=storyHeading.offsetHeight,rowsHeight=storyLines.offsetHeight;
      root.style.setProperty('--about-story-top',storyTop+'px');
      let imageTop=Math.max(H*(mobile?.36:.12),mobile?storyTop+headingHeight+20:safeTop),imageHeight=Math.min(H*(mobile?.30:.68),H-safeBottom-imageTop);
      if(mobile){const rowsTop=Math.min(H*.69,H-safeBottom-rowsHeight);root.style.setProperty('--about-story-rows-top',rowsTop+'px');imageHeight=Math.min(imageHeight,rowsTop-20-imageTop)}
      root.style.setProperty('--about-story-image-top',imageTop+'px');root.style.setProperty('--about-story-image-height',imageHeight+'px');
      root.style.setProperty('--about-discipline-top',Math.max(H*(mobile?.29:.30),disciplineHeading.offsetTop+disciplineHeading.offsetHeight+24)+'px');
      root.style.setProperty('--about-gallery-top',Math.max(H*(mobile?.32:.34),tasteHeading.offsetTop+tasteHeading.offsetHeight+32)+'px');
      root.style.setProperty('--about-credentials-top',Math.max(H*(mobile?.40:.18),mobile?credentialIntro.offsetTop+credentialIntro.offsetHeight+28:safeTop)+'px');
      disciplineHeight=disciplineWindow.clientHeight;workHeight=workWindow.clientHeight;galleryHeight=gallery.clientHeight;
      disciplineItems.forEach(item=>item.style.height=disciplineHeight+'px');projects.forEach(item=>item.style.height=workHeight+'px');groups.forEach(group=>group.style.height=galleryHeight+'px');
      allFields.forEach(field=>mediaHeights.set(field,field.clientHeight));
      return portraitPose.height>=150&&imageHeight>=135&&disciplineHeight>=220&&galleryHeight>=250&&(mobile||headingHeight+rowsHeight+Number.parseFloat(getComputedStyle(storyBody).rowGap)<=storyBody.clientHeight);
    }
    function measure(keep=true){
      if(disposed)return;cancelAnimationFrame(frame);frame=0;
      const location=keep&&timeline.length?(linear&&lastReadingLocation?{...lastReadingLocation}:getLocation()):null;
      disciplineWindow.scrollTop=workWindow.scrollTop=gallery.scrollTop=0;
      W=scroller.clientWidth;H=scroller.clientHeight;linear=reduced.matches||H<560||touchReading.matches;
      root.classList.toggle('about-journey--mobile',touchReading.matches);root.classList.toggle('about-journey--compact',H<740);root.classList.toggle('about-journey--linear',linear);root.style.setProperty('--about-screen',H+'px');reset();
      if(layout()===false){linear=true;root.classList.add('about-journey--linear');reset()}
      const lengths=[1.45,2.05,1.2,3.7,Math.max(2.9,work.length*1.1+.5),4.7,1.6,1.2],landing=[0,.72,.45,.12,.05,.05,.65,.76];let cursor=0;
      timeline=lengths.map((length,i)=>{const section={start:cursor,length,destination:cursor+length*landing[i]};cursor+=length+(i<keys.length-1?bridge:0);scenes[i].dataset.aboutStart=String(section.start);scenes[i].dataset.aboutLength=String(length);return section});total=cursor;root.dataset.aboutDistance=String(total);root.style.setProperty('--about-distance',(total+1)*H+'px');
      scenes.forEach(scene=>{scene.style.removeProperty('transform');scene.style.removeProperty('visibility')});[...groups,...projects,...sceneCuts.flat().filter(el=>el.tagName==='BUTTON')].forEach(item=>{item.inert=false;item.removeAttribute('aria-hidden')});active=-1;last=0;current=null;
      if(location)restoreLocation(location);else paint();observeNearbyImages();
    }
    const resize=()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>measure())};
    scroller.addEventListener('scroll',requestPaint,{passive:true,signal});window.addEventListener('resize',resize,{passive:true,signal});reduced.addEventListener('change',resize,{signal});touchReading.addEventListener('change',resize,{signal});document.addEventListener('visibilitychange',()=>{last=0;if(!document.hidden)requestPaint()},{signal});
    if(document.fonts.status==='loading')document.fonts.ready.then(()=>{if(!disposed)resize()});
    measure(false);goTo(initial,true);paint();
    // Entrance readiness belongs to the current frame, never to distant posters.
    const ready=prepareVisible();
    return {ready,prepareVisible,prepareLocation,goTo:key=>goTo(key),getLocation,restoreLocation,destroy(){disposed=true;controller.abort();imageObserver?.disconnect();cancelAnimationFrame(frame);cancelAnimationFrame(resizeFrame);delete document.body.dataset.aboutJourney}};
  };
})();
