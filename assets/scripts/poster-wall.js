/* Mixed archive — native scrolling with independent, damped column lag.
   Artworks keep their proportions. Three bounded bands make a seamless loop. */
(() => {
  window.createPosterWall = ({scroller, root, items, makeImage, openImage, onResults, isActive, initialDensity=4, initialQuery='', initialCategory='all', beforeRender=()=>{}}) => {
    const controller = new AbortController(), {signal} = controller;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const compact = matchMedia('(max-width: 600px)');
    const narrow = matchMedia('(max-width: 1023px)');
    let density=initialDensity, query=initialQuery, category=initialCategory, columns=[], period=0, frame=0, last=0, lastScroll=0, rebuilding=false, disposed=false;
    let resizeFrame=0, width=0, idleTimer=0, lastInput=performance.now();
    let selection=[], ownScroll=NaN, autoPosition=0, autoplaying=false, touchHeld=false, readingLocation=null;
    const heldPointers=new Set(), idleDelay=2500, autoSpeed=18;
    const keyboardReading=()=>root.contains(document.activeElement)&&document.activeElement.matches(':focus-visible');
    const canAdvance=now=>period>0&&!document.hidden&&!motion.matches&&isActive()&&!heldPointers.size&&!touchHeld&&!keyboardReading()&&now-lastInput>=idleDelay;
    function wake() { if(!disposed&&!rebuilding&&!motion.matches&&!document.hidden&&!frame)frame=requestAnimationFrame(tick); }
    function armIdle(delay=Math.max(0,idleDelay-(performance.now()-lastInput))) {
      clearTimeout(idleTimer);idleTimer=0;
      if(disposed||motion.matches||document.hidden||!period)return;
      idleTimer=setTimeout(()=>{idleTimer=0;if(canAdvance(performance.now()))wake();else armIdle(250);},delay);
    }
    function interact() {
      lastInput=performance.now();autoplaying=false;autoPosition=scroller.scrollTop;armIdle(idleDelay);
    }
    function writeScroll(value) { scroller.scrollTop=value;ownScroll=scroller.scrollTop;return ownScroll; }
    const normalize=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es');
    const reference=item=>`#${String(item.posterNumber).padStart(3,'0')}`;
    const visible = new IntersectionObserver(entries => entries.forEach(({target,isIntersecting}) => {
      target.querySelector('button').tabIndex=isIntersecting?0:-1;
    }), {root:scroller,rootMargin:'0px',threshold:.05});
    function captureLocation() {
      const reader=scroller.getBoundingClientRect(),top=reader.top+(parseFloat(getComputedStyle(scroller).paddingTop)||0);
      const figures=[...root.querySelectorAll('.poster-piece')].map(node=>({node,rect:node.querySelector('img').getBoundingClientRect()})).filter(({rect})=>rect.bottom>top&&rect.top<reader.bottom);
      const anchor=figures.find(({rect})=>rect.top<=top&&rect.bottom>top)||figures.sort((a,b)=>a.rect.top-b.rect.top)[0];
      return anchor?{id:anchor.node.dataset.posterId,fraction:Math.max(0,Math.min(1,(top-anchor.rect.top)/Math.max(1,anchor.rect.height)))}:null;
    }
    function rememberLocation() {
      if(Math.abs(root.clientWidth-width)<1)readingLocation=captureLocation();
    }
    function restoreLocation(location) {
      if(!location)return;
      const reader=scroller.getBoundingClientRect(),top=reader.top+(parseFloat(getComputedStyle(scroller).paddingTop)||0);
      const matches=[...root.querySelectorAll('.poster-piece')].filter(node=>node.dataset.posterId===location.id);
      const image=matches.map(node=>node.querySelector('img').getBoundingClientRect()).sort((a,b)=>Math.abs(a.top-top)-Math.abs(b.top-top))[0];
      if(image)writeScroll(scroller.scrollTop+image.top-top+image.height*location.fraction);
    }
    function render(preserveLocation=false) {
      if(disposed)return;
      const location=preserveLocation===true?(readingLocation||captureLocation()):null;
      const focusedPiece=preserveLocation===true&&root.contains(document.activeElement)?document.activeElement.closest('.poster-piece'):null;
      const focusedId=focusedPiece?.dataset.posterId;
      width=root.clientWidth;
      rebuilding=true; cancelAnimationFrame(frame);clearTimeout(idleTimer);frame=idleTimer=0;autoplaying=false;lastInput=performance.now();visible.disconnect();beforeRender();root.replaceChildren();columns=[];
      const needle=normalize(query.trim()), number=needle.match(/^#?0*(\d{1,3})$/);
      selection=items.filter(item=>
        (category==='all'||(category==='posters'?item.kind==='poster':item.posterCategory===category))&&
        (number?item.posterNumber===Number(number[1]):normalize(`${item.name||''} ${item.alt||''}`).includes(needle))
      );
      const count=Math.min(compact.matches?1:narrow.matches?2:density,Math.max(1,selection.length));
      onResults({total:selection.length,available:items.length,columns:count,density,category,query,selection:[...selection]});
      root.dataset.columns=String(count);root.classList.toggle('is-empty',!selection.length);
      if(!selection.length){
        period=0;last=0;lastScroll=0;readingLocation=null;root.style.height='auto';
        const empty=document.createElement('p');empty.className='poster-wall__empty';empty.textContent='No hay piezas con esos filtros.';
        root.append(empty);writeScroll(0);autoPosition=0;rebuilding=false;return;
      }
      const pools=Array.from({length:count},()=>[]), heights=Array(count).fill(0);
      // Assign to the shortest column; staggered starts prevent a row-like rhythm.
      const gap=parseFloat(getComputedStyle(root).columnGap)||0;
      const colWidth=(root.clientWidth-(count-1)*gap)/count;
      selection.forEach(item=>{const col=heights.indexOf(Math.min(...heights));pools[col].push(item);heights[col]+=colWidth*item.h/item.w+62;});
      pools.forEach((pool,col)=>{
        if(!pool.length)pool.push(selection[col%selection.length]);
        let height=pool.reduce((sum,item)=>sum+colWidth*item.h/item.w+62,0);
        const seed=[...pool];let i=0;
        while(!motion.matches&&height<scroller.clientHeight*2.2){const item=seed[i++%seed.length];pool.push(item);height+=colWidth*item.h/item.w+62;}
        const column=document.createElement('div');column.className='poster-column';
        const band=document.createElement('div');band.className='poster-band';
        pool.forEach(item=>band.append(piece(item)));
        column.append(band);root.append(column);columns.push({node:column,pool,band,lag:0,base:0,edge:count===1?0:Math.abs(col-(count-1)/2)/((count-1)/2)});
      });
      // Measure captions once, after layout; image ratios are already reserved.
      period=Math.ceil(Math.max(...columns.map(({band})=>band.getBoundingClientRect().height)))+100;
      columns.forEach((col,i)=>{
        col.base=-[0,90,30,140,60,110][i];
        if(motion.matches)col.node.style.paddingTop=[0,90,30,140,60,110][i]+'px';
        if(!motion.matches){
          col.band.style.height=period+'px';
          col.node.append(col.band.cloneNode(true),col.band.cloneNode(true));
          // Cloned nodes need listeners, not duplicated IDs or serialized handlers.
          [...col.node.querySelectorAll('.poster-piece')].forEach((figure,index)=>{
            const button=figure.querySelector('button');
            if(index>=col.pool.length)button.addEventListener('click',()=>openImage(col.pool[index%col.pool.length]));
            visible.observe(figure);
          });
        }else col.band.querySelectorAll('.poster-piece').forEach(figure=>visible.observe(figure));
        col.node.style.transform=`translateY(${motion.matches?0:col.base}px)`;
      });
      root.style.height=motion.matches?'auto':(period*3)+'px';
      writeScroll(motion.matches?0:period);restoreLocation(location);
      if(focusedId){
        const reader=scroller.getBoundingClientRect(),center=(reader.top+reader.bottom)/2;
        const matches=[...root.querySelectorAll('.poster-piece')].filter(node=>node.dataset.posterId===focusedId).map(node=>({button:node.querySelector('button'),rect:node.querySelector('button').getBoundingClientRect()}));
        const distance=rect=>Math.max(reader.top-rect.bottom,rect.top-reader.bottom,0);
        matches.sort((a,b)=>distance(a.rect)-distance(b.rect)||Math.abs((a.rect.top+a.rect.bottom)/2-center)-Math.abs((b.rect.top+b.rect.bottom)/2-center));
        const target=matches[0];
        if(target){
          target.button.tabIndex=0;target.button.focus({preventScroll:true});
          if(target.rect.bottom<=reader.top||target.rect.top>=reader.bottom)writeScroll(scroller.scrollTop+target.rect.top-reader.top);
        }
      }
      autoPosition=lastScroll=scroller.scrollTop;last=0;rebuilding=false;readingLocation=focusedId?captureLocation():location||captureLocation();armIdle();
    }
    function piece(item) {
      const figure=document.createElement('figure');figure.className='poster-piece';figure.dataset.posterId=item.id;figure.dataset.archiveKind=item.kind;figure.dataset.posterNumber=String(item.posterNumber);figure.dataset.posterCategory=item.posterCategory;
      const button=document.createElement('button');button.type='button';button.className='poster-piece__open';button.tabIndex=-1;
      button.setAttribute('aria-label',`Ampliar ${item.kind==='photo'?'fotografía':'póster'} ${reference(item)} · ${item.name||'Sin título'}`);button.setAttribute('aria-haspopup','dialog');
      const thumb=item.thumbnail||item;const image=makeImage({src:thumb.src,alt:item.alt||item.name,w:thumb.w,h:thumb.h});
      if(item.preview){image.srcset=`${thumb.src} ${thumb.w}w, ${item.preview.src} ${item.preview.w}w`;image.sizes=`${Math.ceil(root.clientWidth/Number(root.dataset.columns))}px`;}
      button.append(image);
      button.addEventListener('click',()=>openImage(item));
      const caption=document.createElement('figcaption');
      const number=document.createElement('span');number.className='poster-piece__number';number.textContent=reference(item);
      const title=document.createElement('span');title.className='poster-piece__title';title.textContent=item.name||'Sin título';
      caption.append(number,title);
      figure.append(button,caption);return figure;
    }
    function tick(now) {
      frame=0;if(disposed||rebuilding||motion.matches||document.hidden)return;
      const dt=Math.min(.05,(now-(last||now-16))/1000);last=now;
      let scroll=scroller.scrollTop;
      const advancing=canAdvance(now);
      if(advancing){
        if(!autoplaying)autoPosition=scroll;
        autoPosition+=autoSpeed*dt;
        scroll=writeScroll(autoPosition);autoplaying=true;
      }else{autoplaying=false;autoPosition=scroll;}
      if(period&&(scroll<period*.35||scroll>period*1.65)){
        const shift=scroll<period*.35?period:-period;
        scroll=writeScroll(scroll+shift);lastScroll+=shift;autoPosition+=shift;
        // Keep keyboard focus on the equivalent visible band after recycling.
        const focused=root.contains(document.activeElement)?document.activeElement.closest('.poster-piece'):null;
        const band=focused?.closest('.poster-band'),column=band?.parentElement;
        if(column){
          const bands=[...column.children],index=[...band.children].indexOf(focused);
          const target=bands[bands.indexOf(band)+Math.sign(shift)]?.children[index]?.querySelector('button');
          if(target){focused.querySelector('button').tabIndex=-1;target.tabIndex=0;target.focus({preventScroll:true});}
        }
      }
      const delta=scroll-lastScroll;lastScroll=scroll;
      const active=isActive();let unsettled=false;
      columns.forEach(col=>{
        const impulse=active?Math.max(-70,Math.min(70,delta*(.22+col.edge*.35))):0;
        col.lag=active?Math.max(-100,Math.min(100,(col.lag+impulse)*Math.exp(-dt*(10-col.edge*3)))):0;
        if(Math.abs(col.lag)>.05)unsettled=true;else col.lag=0;
        col.node.style.transform=`translateY(${col.base+col.lag}px)`;
      });
      if(advancing||unsettled||Math.abs(delta)>.5)rememberLocation();
      if(unsettled||advancing)wake();else{last=0;armIdle();}
    }
    function scroll() {
      if(disposed||rebuilding)return;
      // Scroll events from our own advance/rebase must not restart the idle clock.
      if(!Number.isFinite(ownScroll)||Math.abs(scroller.scrollTop-ownScroll)>.5){interact();rememberLocation();}
      ownScroll=NaN;wake();
    }
    scroller.addEventListener('scroll',scroll,{passive:true,signal});
    document.addEventListener('wheel',interact,{passive:true,signal});
    document.addEventListener('keydown',interact,{signal});
    document.addEventListener('pointerdown',event=>{heldPointers.add(event.pointerId);interact();},{passive:true,signal});
    for(const type of ['pointerup','pointercancel'])document.addEventListener(type,event=>{heldPointers.delete(event.pointerId);interact();},{passive:true,signal});
    scroller.addEventListener('pointermove',event=>{if(event.movementX||event.movementY)interact();},{passive:true,signal});
    document.addEventListener('touchstart',()=>{touchHeld=true;interact();},{passive:true,signal});
    for(const type of ['touchend','touchcancel'])document.addEventListener(type,event=>{touchHeld=Boolean(event.touches.length);interact();},{passive:true,signal});
    root.addEventListener('focusin',interact,{signal});root.addEventListener('focusout',interact,{signal});
    window.addEventListener('blur',()=>{heldPointers.clear();touchHeld=false;interact();},{signal});
    const observer=new ResizeObserver(()=>{
      const next=root.clientWidth;if(Math.abs(next-width)<1)return;
      cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>render(true));
    });observer.observe(root);
    motion.addEventListener('change',()=>render(true),{signal});narrow.addEventListener('change',()=>render(true),{signal});compact.addEventListener('change',()=>render(true),{signal});
    document.addEventListener('visibilitychange',()=>{
      cancelAnimationFrame(frame);clearTimeout(idleTimer);frame=idleTimer=0;last=0;
      heldPointers.clear();touchHeld=false;autoplaying=false;autoPosition=lastScroll=scroller.scrollTop;
      columns.forEach(col=>{col.lag=0;col.node.style.transform=`translateY(${col.base}px)`;});
      lastInput=performance.now();if(!document.hidden){wake();armIdle();}
    },{signal});
    width=root.clientWidth;render();
    return {
      getItems(){return [...selection]},
      setDensity(value){density=value;render()},
      setQuery(value){query=value;render()},
      setCategory(value){category=value;render()},
      setFilters(value){query=value.query??query;category=value.category??category;render()},
      destroy(){disposed=true;controller.abort();observer.disconnect();visible.disconnect();clearTimeout(idleTimer);cancelAnimationFrame(frame);cancelAnimationFrame(resizeFrame);heldPointers.clear();}
    };
  };
})();
