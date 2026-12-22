/* Separate section pills and native actions; filtered surfaces belong only to action clusters. */
(() => {
  window.createPortfolioInterface = () => {
    const ns='http://www.w3.org/2000/svg', body=document.body;
    const lifecycle=new AbortController(),signal=lifecycle.signal;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const mobile=matchMedia('(max-width:600px), (max-width:900px) and (hover:none) and (pointer:coarse)');
    const heading=document.querySelector('.study-heading'), nav=document.querySelector('.study-navigation'), footer=document.querySelector('.nav-controls');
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
    let frame=0,metricsDirty=true,actualSection=body.dataset.studyPage||'projects',disposed=false;
    const sectionKey=kind=>kind==='contact'?'about':!kind||kind==='project'?'projects':kind;
    const tabs=[...nav.querySelectorAll('.study-nav-trigger')].map(el=>{
      const label=document.createElement('span');
      label.className='gooey-tab-label';
      label.textContent=el.textContent.trim();
      el.replaceChildren(label);
      el.dataset.gooeyTrigger='';
      return {el,group:el.closest('.study-nav-group'),kind:el.dataset.view};
    });
    const clusters=new Map(),tabMotions=new Map();
    let selectedTab=null;
    function request(measure=false){metricsDirty||=measure;if(!frame&&!disposed&&!document.hidden)frame=requestAnimationFrame(render)}
    function stopTabMotions(){tabMotions.forEach(animation=>animation.cancel());tabMotions.clear()}
    function labelMotion(tab,frames,duration){
      tabMotions.get(tab)?.cancel();
      const animation=tab.el.querySelector('.gooey-tab-label').animate(frames,{duration,easing:'cubic-bezier(.22,.7,.2,1)'});
      tabMotions.set(tab,animation);
      animation.finished.then(()=>{if(tabMotions.get(tab)===animation)tabMotions.delete(tab)}).catch(()=>{});
    }
    function moveSelection(previous,next){
      if(!previous||!next||reduced.matches||nav.inert||document.hidden){stopTabMotions();return}
      const direction=Math.sign(tabs.indexOf(next)-tabs.indexOf(previous))||1;
      const outgoing=previous.el.querySelector('.gooey-tab-label'),incoming=next.el.querySelector('.gooey-tab-label');
      const oldStyle=getComputedStyle(outgoing),oldFrame={transform:oldStyle.transform,opacity:oldStyle.opacity};
      const continuing=tabMotions.has(next),newStyle=getComputedStyle(incoming),newFrame={transform:newStyle.transform,opacity:newStyle.opacity};
      tabMotions.get(previous)?.cancel();tabMotions.get(next)?.cancel();
      const outgoingRest=getComputedStyle(outgoing).transform,incomingRest=getComputedStyle(incoming).transform;
      labelMotion(previous,[oldFrame,{transform:`translateX(${-direction*8}px)`,opacity:.65,offset:.38},{transform:outgoingRest,opacity:1}],330);
      labelMotion(next,[continuing?newFrame:{transform:`translateX(${direction*14}px) scale(.97)`,opacity:.5},{transform:incomingRest,opacity:1}],410);
    }
    function updateTargets(){
      const selected=sectionKey(actualSection),next=tabs.find(tab=>tab.kind===selected);
      if(next!==selectedTab){const previous=selectedTab;selectedTab=next;moveSelection(previous,next)}
      for(const tab of tabs){
        const active=tab.kind===selected;
        tab.group.classList.toggle('is-page-active',active);
        tab.el.classList.toggle('is-selected',active);
        if(active)attr(tab.el,{'aria-current':'page'});else tab.el.removeAttribute('aria-current');
        tab.el.removeAttribute('aria-busy');
        tab.el.removeAttribute('data-gooey-solid');
      }
    }
    function measureHeader(){
      const brand=heading.getBoundingClientRect();
      body.style.setProperty('--section-nav-left',`${Math.round(brand.right+12)}px`);
      const bottom=Math.ceil(nav.inert?brand.bottom:Math.max(brand.bottom,nav.getBoundingClientRect().bottom));
      body.style.setProperty('--section-nav-bottom',`${bottom}px`);
      body.style.setProperty('--section-safe-top',`${bottom+24}px`);
      metricsDirty=false;
    }
    function rect(node,parent){const a=node.getBoundingClientRect();return {x:a.left-parent.left,y:a.top-parent.top,w:a.width,h:a.height}}
    function addCluster(root,targets,external=false){
      if(clusters.has(root))return;
      root.classList.add('gooey-cluster');const svg=surface(root),group=svgNode('g',svg,{fill:'var(--ui-black)'});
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
    const genericSelector='.study-submenu button,.focus-open,.study-page > .study-page-close,.study-transition-close,.study-case-end button,.case-end a,.case-end button,.study-lightbox > [data-lightbox-close],.study-lightbox-error .study-text-button,.archive-viewer__nav,.poster-tools__trigger,.poster-tools__category,.poster-tools__reset,.study-section-loader__actions button';
    const copies='.study-section-loader__snapshot,.archive-entry-snapshot,.archive-exit-snapshot';
    function discover(){
      document.querySelectorAll(genericSelector).forEach(node=>{if(!node.closest(copies)&&!node.classList.contains('gooey-button'))node.classList.add('gooey-button')});
      document.querySelectorAll('.study-submenu').forEach(root=>{
        if(root.closest(copies))return;
        addCluster(root,()=>[...root.querySelectorAll(':scope > li > button')]);
      });
      for(const [root,entry]of clusters)if(!root.isConnected){resize.unobserve(root);entry.observed.forEach(node=>resize.unobserve(node));entry.svg.remove();clusters.delete(root)}
    }
    function render(){
      frame=0;if(disposed||document.hidden)return;
      if(metricsDirty)measureHeader();
      let moving=false;for(const entry of clusters.values())moving=drawCluster(entry)||moving;
      if(moving)request();
    }
    const resize=new ResizeObserver(()=>request(true));
    resize.observe(heading);resize.observe(nav);
    body.classList.add('gooey-interface','flow-interface');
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
    window.addEventListener('resize',()=>request(true),{passive:true,signal});document.fonts.ready.then(()=>request(true));
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTabMotions();else request(true)},{signal});
    const preferenceChange=()=>{if(reduced.matches)stopTabMotions();request(true)};
    reduced.addEventListener('change',preferenceChange,{signal});mobile.addEventListener('change',preferenceChange,{signal});
    discover();updateTargets();request(true);
    return {
      // Routing starts immediately; the shared scene transition owns timing and interruption.
      prepare(){return Promise.resolve(true)},
      cancelPending(){return false},
      setSection(kind){actualSection=sectionKey(kind);updateTargets();request(true)},
      refresh(){discover();updateTargets();request(true)},
      destroy(){disposed=true;lifecycle.abort();cancelAnimationFrame(frame);stopTabMotions();observer.disconnect();resize.disconnect();clusters.forEach(entry=>entry.svg.remove());clusters.clear();defsRoot.remove()}
    };
  };
})();
