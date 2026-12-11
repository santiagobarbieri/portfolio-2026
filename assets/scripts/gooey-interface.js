/* GOOEY.14 surfaces. Native controls and the portfolio's navigation own every action. */
(() => {
  window.createPortfolioInterface = () => {
    const ns='http://www.w3.org/2000/svg', body=document.body;
    const lifecycle=new AbortController(),signal=lifecycle.signal;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const mobile=matchMedia('(max-width:600px), (max-width:900px) and (hover:none) and (pointer:coarse)');
    const heading=document.querySelector('.study-heading'), nav=document.querySelector('.study-navigation'), footer=document.querySelector('.nav-controls');
    const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), mix=(a,b,t)=>a+(b-a)*t, ease=t=>t*t*(3-2*t), out=t=>1-(1-t)**3, part=(p,a,b)=>ease(clamp((p-a)/(b-a)));
    const attr=(node,values)=>{for(const [key,value]of Object.entries(values)){const next=String(value);if(node.getAttribute(key)!==next)node.setAttribute(key,next)}};
    const style=(node,key,value)=>{if(node.style[key]!==value)node.style[key]=value};
    const svgNode=(tag,parent,values={})=>{const node=document.createElementNS(ns,tag);attr(node,values);parent.append(node);return node};
    const defsRoot=svgNode('svg',body,{class:'gooey-defs','aria-hidden':'true',focusable:'false'}),defs=svgNode('defs',defsRoot),filters=new Map();
    function filter(height){
      const size=Math.max(24,Math.min(64,Math.round(height)));
      if(!filters.has(size)){
        const id=`portfolio-gooey-${size}`,f=svgNode('filter',defs,{id,x:'-50%',y:'-100%',width:'200%',height:'300%','color-interpolation-filters':'sRGB'});
        svgNode('feGaussianBlur',f,{in:'SourceGraphic',stdDeviation:size*6.2/44,result:'blur'});
        svgNode('feColorMatrix',f,{in:'blur',type:'matrix',values:'1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11',result:'gooey'});
        svgNode('feComposite',f,{in:'SourceGraphic',in2:'gooey',operator:'atop'});filters.set(size,id);
      }
      return `url(#${filters.get(size)})`;
    }
    const surface=parent=>svgNode('svg',parent,{class:'gooey-surface','aria-hidden':'true',focusable:'false'});
    const header=document.createElement('div');header.className='gooey-header';header.setAttribute('aria-hidden','true');header.inert=true;body.append(header);
    const desktopSurface=surface(header),mobileSurface=surface(nav);
    const canvas=document.createElement('canvas').getContext('2d');
    let frame=0,last=0,metricsDirty=true,actualSection=body.dataset.studyPage||'',pending=null,generation=0,disposed=false;
    const sets=[desktopSurface,mobileSurface].map(svg=>({svg,black:svgNode('g',svg,{fill:'#000'}),colored:svgNode('g',svg)}));
    sets.forEach(set=>set.brand=svgNode('rect',set.black));
    const icon=path=>{const svg=document.createElementNS(ns,'svg');attr(svg,{viewBox:'0 0 24 24','aria-hidden':'true'});svgNode('path',svg,{d:path});return svg};
    const colors={about:'#7ccf64',contact:'#FE5926',posters:'#4C76FE',shop:'#ededed',social:'#ededed'};
    const tabs=[...nav.querySelectorAll('.study-nav-group')].map(group=>{
      const el=group.querySelector('.study-nav-trigger'),name=el.textContent.trim(),kind=el.dataset.view||(group.classList.contains('study-nav-group--shop')?'shop':'social');
      const label=document.createElement('span');label.className='gooey-tab-label';label.textContent=name;
      const arrow=document.createElement('span');arrow.className='gooey-glyph gooey-arrow'+(group.tagName==='DETAILS'?' gooey-arrow--menu':'');arrow.append(icon('m9 5 7 7-7 7'));
      const close=document.createElement('span');close.className='gooey-glyph gooey-close';close.append(icon('m6 6 12 12M18 6 6 18'));
      el.replaceChildren(label,arrow,close);el.dataset.gooeyTrigger='';
      const shapes=sets.map(set=>{const cg=svgNode('g',set.colored,{fill:colors[kind]||'#ededed'});return {body:svgNode('rect',set.black),cg,cb:svgNode('rect',cg),co:svgNode('ellipse',cg),seam:svgNode('ellipse',set.black)}});
      return {group,el,label,arrow,close,kind,shapes,p:0,from:0,to:0,start:0,duration:1,hv:0,hover:false,pose:null,closing:false,metrics:{h:44,label:80,rest:116,split:100,final:129,scale:44/58}};
    });
    const clusters=new Map();
    function request(measure=false){metricsDirty||=measure;if(!frame&&!disposed&&!document.hidden)frame=requestAnimationFrame(render)}
    function animate(tab,to,instant=false){
      if(tab.to===to&&!instant)return;
      tab.from=tab.p;tab.to=to;tab.start=performance.now();tab.closing=to===0;tab.closePose=tab.pose?{...tab.pose}:pose(tab,tab.p);
      tab.duration=instant||reduced.matches?0:to===0?280:850;
      if(!tab.duration)tab.p=to;
    }
    function pose(tab,p){
      const d=tab.metrics,r=d.h/2;let b,ox,rx=r,ry=r;
      if(p===0)return {b:d.rest,ox:d.rest-r,rx,ry,w:d.rest,orb:0};
      if(p<=.34){const q=part(p,0,.34);b=mix(d.rest,d.split,q);ox=mix(d.rest-r,d.split+13*d.scale+r,q);rx*=1-.06*Math.sin(q*Math.PI);ry*=1-.09*Math.sin(q*Math.PI)}
      else{const q=part(p,.34,1);b=mix(d.split,d.final,q);ox=mix(d.split+13*d.scale+r,d.final-r,q);rx*=1+.08*Math.sin(q*Math.PI);ry*=1-.04*Math.sin(q*Math.PI)}
      return {b,ox,rx,ry,w:Math.max(b,ox+rx),orb:1};
    }
    function targetState(tab){
      if(pending)return tab.kind===pending.kind;
      return tab.group.tagName==='DETAILS'?tab.group.open&&tab.group.dataset.menuState!=='closing':tab.kind===actualSection;
    }
    function updateTargets(instant=false){tabs.forEach(tab=>animate(tab,targetState(tab)?1:0,instant));request()}
    function measureHeader(){
      const isMobile=mobile.matches;
      tabs.forEach(tab=>{
        const font=getComputedStyle(tab.label),h=tab.el.offsetHeight||44;
        canvas.font=font.font;const letter=Number.parseFloat(font.letterSpacing)||0;
        const label=tab.label.getBoundingClientRect().width||canvas.measureText(tab.label.textContent).width+letter*Math.max(0,tab.label.textContent.length-1);
        const compact=!isMobile&&innerWidth<900,rest=isMobile?Math.max(label+36,nav.clientWidth-48):label+(compact?30:36);
        tab.metrics={h,label,rest,split:rest-16,final:rest+13,scale:h/58,iconOffset:compact?12:14};
      });
      style(nav,'left',isMobile?'0px':(heading.getBoundingClientRect().right+2)+'px');
      metricsDirty=false;
    }
    function rect(node,parent){const a=node.getBoundingClientRect();return {x:a.left-parent.left,y:a.top-parent.top,w:a.width,h:a.height}}
    function drawHeader(now,dt){
      let moving=false;
      for(const tab of tabs){
        const q=tab.duration?clamp((now-tab.start)/tab.duration):1;tab.p=mix(tab.from,tab.to,tab.closing?out(q):q);if(q<1)moving=true;else tab.p=tab.to;
        let p=pose(tab,tab.p);
        if(tab.closing&&q<1&&tab.closePose){const k=out(q),from=tab.closePose,end=pose(tab,0);p={};for(const key of Object.keys(end))p[key]=mix(from[key],end[key],k);p.rx*=1-.1*Math.sin(Math.PI*q);p.ry*=1-.1*Math.sin(Math.PI*q)}
        tab.pose=p;style(tab.el,'width',p.w+'px');
        const goal=(tab.hover||tab.el.matches(':focus-visible'))&&tab.p===0?1:0;
        tab.hv=reduced.matches?goal:mix(tab.hv,goal,1-Math.exp(-dt/65));if(Math.abs(tab.hv-goal)>.004)moving=true;else tab.hv=goal;
      }
      tabs.forEach((tab,i)=>{
        const left=tabs[i-1],gap=Math.max(tab.p>0?4*tab.p+(innerWidth<900?8:11)*Math.sin(Math.PI*tab.p):0,left?.p>0?4*left.p+(innerWidth<900?8:11)*Math.sin(Math.PI*left.p):0);
        style(tab.group,mobile.matches?'marginTop':'marginLeft',gap+'px');style(tab.group,mobile.matches?'marginLeft':'marginTop','0px');
      });
      const set=sets[mobile.matches?1:0],host=mobile.matches?nav:header,nr=host.getBoundingClientRect();
      if(!nr.width||!nr.height)return moving;
      attr(set.svg,{viewBox:`0 0 ${nr.width} ${nr.height}`});attr(set.black,{filter:filter(tabs[0].metrics.h)});
      const br=rect(heading,nr),rs=tabs.map(tab=>rect(tab.el,nr));
      attr(set.brand,{x:br.x-br.h/2,y:br.y,width:br.w+br.h/2,height:br.h,rx:br.h/2,visibility:mobile.matches?'hidden':'visible'});
      tabs.forEach((tab,i)=>{
        const p=tab.pose,r=rs[i],d=tab.metrics,s=tab.shapes[mobile.matches?1:0],extra=tab.hv*2.6,solid=tab.p>.005;
        const box={x:r.x-extra/2,y:r.y-extra/2,width:p.b+extra,height:d.h+extra,rx:(d.h+extra)/2};
        attr(s.body,{...box,visibility:solid?'hidden':'visible'});attr(s.cg,{filter:filter(d.h),visibility:solid?'visible':'hidden'});attr(s.cb,box);attr(s.co,{cx:r.x+p.ox,cy:r.y+d.h/2,rx:p.rx,ry:p.ry,visibility:p.orb>.005?'visible':'hidden'});
        if(tab.el.dataset.gooeySolid!==String(solid))tab.el.dataset.gooeySolid=String(solid);
        style(tab.arrow,'left',(d.rest-(d.iconOffset||14))+'px');style(tab.close,'left',p.ox+'px');
        const a=i?rs[i-1]:br,gap=r.x-a.x-a.w,connected=!solid&&(!i||tabs[i-1].p<=.005)&&Math.abs(a.y-r.y)<2;
        attr(s.seam,{cx:(a.x+a.w+r.x)/2,cy:r.y+r.h/2,rx:Math.max(.1,gap/2+3),ry:Math.min(a.h,r.h)*(.10+.14*Math.max(tab.hv,i?tabs[i-1].hv:0)),visibility:connected&&gap<7&&!mobile.matches?'visible':'hidden'});
      });
      return moving;
    }
    function addCluster(root,targets,external=false){
      if(clusters.has(root))return;
      root.classList.add('gooey-cluster');const svg=surface(root),group=svgNode('g',svg,{fill:'#000'});
      const entry={root,targets,svg,group,external,shapes:[],seams:[],observed:new Set()};clusters.set(root,entry);resize.observe(root);
    }
    function drawCluster(entry){
      const {root,svg,group}=entry,box=root.getBoundingClientRect(),rootStyle=getComputedStyle(root);
      if(!box.width||!box.height||rootStyle.display==='none'||rootStyle.visibility==='hidden'){style(svg,'display','none');return false}
      style(svg,'display','block');
      const nodes=entry.targets().filter(node=>node&&node.isConnected&&node.getClientRects().length&&getComputedStyle(node).display!=='none');
      while(entry.shapes.length<nodes.length)entry.shapes.push(svgNode('rect',group));
      while(entry.seams.length<Math.max(0,nodes.length-1))entry.seams.push(svgNode('ellipse',group));
      entry.shapes.forEach((shape,i)=>attr(shape,{visibility:i<nodes.length?'visible':'hidden'}));entry.seams.forEach(seam=>attr(seam,{visibility:'hidden'}));
      if(!nodes.length)return false;
      for(const node of entry.observed)if(!nodes.includes(node)){resize.unobserve(node);entry.observed.delete(node)}
      const rs=nodes.map(node=>rect(node,box));attr(svg,{viewBox:`0 0 ${box.width} ${box.height}`});attr(group,{filter:filter(rs[0].h)});
      let moving=false;
      nodes.forEach((node,i)=>{
        if(!node.classList.contains('gooey-surface-target'))node.classList.add('gooey-surface-target');
        if(!entry.observed.has(node)){entry.observed.add(node);resize.observe(node)}
        const r=rs[i],s=getComputedStyle(node),hover=!node.matches(':disabled')&&(node.matches(':focus-visible')||matchMedia('(hover:hover) and (pointer:fine)').matches&&node.matches(':hover')),extra=hover?2.6:0;
        // The alpha threshold needs opaque input; busy controls must not cut holes in the shared surface.
        attr(entry.shapes[i],{x:r.x-extra/2,y:r.y-extra/2,width:r.w+extra,height:r.h+extra,rx:(r.h+extra)/2,opacity:s.visibility==='hidden'?0:1});
        if(node.getAnimations().some(a=>a.playState==='running'))moving=true;
        if(i){const a=rs[i-1],gap=r.x-a.x-a.w;if(Math.abs(a.y-r.y)<2&&gap>=-1&&gap<8)attr(entry.seams[i-1],{cx:(a.x+a.w+r.x)/2,cy:r.y+r.h/2,rx:Math.max(3,gap/2+3),ry:Math.min(a.h,r.h)*(hover?.24:.12),visibility:'visible'})}
      });
      return moving;
    }
    const genericSelector='.study-submenu button,.focus-open,.study-form-actions button,.study-contact-submit,.study-about-contact,.about-model-close,.about-model-return,.about-model-contact,.study-page > .study-page-close,.study-transition-close,.study-case-navigation button,.study-case-end button,.case-end a,.case-end button,.study-lightbox > [data-lightbox-close],.study-lightbox-error .study-text-button,.archive-viewer__nav,.poster-tools__trigger,.poster-tools__category,.poster-tools__reset,.study-section-loader__actions button';
    const copies='.study-section-loader__snapshot,.archive-entry-snapshot,.archive-exit-snapshot';
    function discover(){
      document.querySelectorAll(genericSelector).forEach(node=>{if(!node.closest(copies)&&!node.classList.contains('gooey-button'))node.classList.add('gooey-button')});
      document.querySelectorAll('.about-model-toolbar,.study-form-actions,.study-submenu').forEach(root=>{
        if(root.closest(copies))return;
        addCluster(root,()=>root.classList.contains('study-submenu')?[...root.querySelectorAll(':scope > li > button')]:[...root.children].filter(node=>node.matches('.about-model-signature,button')));
      });
      for(const [root,entry]of clusters)if(!root.isConnected){resize.unobserve(root);entry.observed.forEach(node=>resize.unobserve(node));entry.svg.remove();clusters.delete(root)}
    }
    function render(now){
      frame=0;if(disposed||document.hidden)return;
      const dt=last?Math.min(50,now-last):16;last=now;
      if(metricsDirty)measureHeader();
      let moving=drawHeader(now,dt);for(const entry of clusters.values())moving=drawCluster(entry)||moving;
      if(pending&&!pending.resolved&&now-pending.start>=pending.duration){pending.resolved=true;pending.resolve(true)}
      if(moving||pending&&!pending.resolved)request();else last=0;
    }
    const resize=new ResizeObserver(()=>request());
    resize.observe(heading);resize.observe(nav);
    tabs.forEach(tab=>{
      tab.el.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch'){tab.hover=true;request()}},{signal});
      tab.el.addEventListener('pointerleave',()=>{tab.hover=false;request()},{signal});
      tab.el.addEventListener('focus',()=>request(),{signal});tab.el.addEventListener('blur',()=>request(),{signal});
    });
    body.classList.add('gooey-interface');
    addCluster(footer,()=>[...footer.children].filter(node=>node.matches('button,.nav-progress')));
    const attributeValues=new WeakMap();
    const observer=new MutationObserver(records=>{
      if(records.every(record=>{
        const target=record.target;
        if(target.closest?.('.gooey-surface,.gooey-defs,.study-stage,.study-cursor,.focus-meta'))return true;
        if(record.type==='childList')return [...record.addedNodes,...record.removedNodes].every(node=>node.nodeType===1&&node.matches('.gooey-surface,.gooey-defs'));
        if(record.attributeName==='class'&&target!==body&&!target.matches('.study-nav-group,.study-heading,.study-navigation,.study-menu-panel'))return true;
        const values=attributeValues.get(target)||{},value=target.getAttribute(record.attributeName),same=values[record.attributeName]===value;
        values[record.attributeName]=value;attributeValues.set(target,values);return same;
      }))return;
      discover();updateTargets();request(true);
    });
    observer.observe(body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','data-study-page','data-project-transition','data-archive-entering','data-mobile-menu','data-case-ready','open','data-menu-state','disabled','aria-current','aria-pressed']});
    document.addEventListener('pointerover',event=>{if(event.target.closest?.('.gooey-cluster,.gooey-button'))request()},{passive:true,signal});
    document.addEventListener('pointerout',event=>{if(event.target.closest?.('.gooey-cluster,.gooey-button'))request()},{passive:true,signal});
    document.addEventListener('focusin',()=>request(),{signal});document.addEventListener('focusout',()=>request(),{signal});
    document.addEventListener('pointerdown',event=>{if(pending&&!event.target.closest('.study-navigation,.study-heading'))cancelPending()},{passive:true,signal});
    window.addEventListener('resize',()=>request(true),{passive:true,signal});document.fonts.ready.then(()=>request(true));
    document.addEventListener('visibilitychange',()=>{last=0;if(!document.hidden)request(true)},{signal});
    const preferenceChange=()=>{cancelPending();updateTargets(true);request(true)};reduced.addEventListener('change',preferenceChange,{signal});mobile.addEventListener('change',preferenceChange,{signal});
    function clearPendingUI(){delete body.dataset.gooeyPending;tabs.forEach(tab=>tab.el.removeAttribute('aria-busy'))}
    function cancelPending(){if(!pending||pending.resolved)return false;pending.resolve(false);pending=null;clearPendingUI();generation++;updateTargets();return true}
    window.addEventListener('popstate',cancelPending,{signal});heading.querySelector('.study-home').addEventListener('click',cancelPending,{signal});
    discover();updateTargets(true);request(true);
    return {
      prepare(trigger){
        const tab=tabs.find(tab=>tab.el===trigger);if(!tab)return Promise.resolve(true);
        if(pending?.kind===tab.kind){cancelPending();return Promise.resolve(false)}
        cancelPending();const to=actualSection===tab.kind?'':tab.kind,token=++generation;
        body.dataset.gooeyPending=to||'home';trigger.setAttribute('aria-busy','true');
        return new Promise(resolve=>{pending={kind:to,start:performance.now(),duration:reduced.matches?0:to?850:280,resolve,value:token,resolved:false};updateTargets();request()}).then(value=>value&&token===generation);
      },
      cancelPending,
      setSection(kind){if(pending){pending.resolve(false);pending=null}clearPendingUI();actualSection=kind||'';updateTargets(true);request(true)},
      refresh(){discover();updateTargets();request(true)},
      destroy(){disposed=true;generation++;if(pending){pending.resolve(false);pending=null}clearPendingUI();lifecycle.abort();cancelAnimationFrame(frame);observer.disconnect();resize.disconnect();clusters.forEach(entry=>entry.svg.remove());clusters.clear();mobileSurface.remove();header.remove();defsRoot.remove()}
    };
  };
})();
