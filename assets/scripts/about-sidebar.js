/* Five native chapters share the page with a stationary portrait and index. */
(() => {
  let instance = 0;
  window.createAboutSidebar = ({scroller, root, portrait = {}, content = {}, projects = [], explorations = [], photographs = [], onProject, onImage, onContactChange}) => {
    const lifecycle = new AbortController(), {signal} = lifecycle;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = matchMedia('(max-width: 900px), (max-height: 600px)');
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
    const prefix = `about-sidebar-${++instance}`;
    const email = 'sabarbieri2018@gmail.com';
    const keys = ['intro', 'approach', 'work', 'interests', 'education'];
    const labels = keys.map((key, index) => content[key]?.label || ['Presentación', 'Mirada', 'Mi trabajo', 'Exploraciones', 'Formación'][index]);
    const chapters = [], indexButtons = [], animations = new Set(), pendingReveals = new Set();
    const revealed = new WeakSet();
    const scrollScenes = [];
    let disposed = false, frame = 0, contactActive = null, scrollRequest = null;
    let ownScroll = scroller.scrollTop, previousScroll = scroller.scrollTop, scrollDirection = 1;
    let readingLocation = null, pendingReadingLocation = null, resizeFrame = 0;
    let readingWidth = innerWidth, readingHeight = innerHeight;
    const node = (tag, className, text) => {
      const result = document.createElement(tag);
      if (className) result.className = className;
      if (text !== undefined && text !== null) result.textContent = text;
      return result;
    };
    const flow = element => {element.dataset.aboutFlow = ''; return element;};
    const values = value => Array.isArray(value) ? value : value ? [value] : [];
    const image = (item, eager = false) => {
      const result = node('img');
      result.src = item.src || item.cover || '';
      result.alt = item.alt || item.name || item.title || '';
      result.width = item.w || 800; result.height = item.h || 1000;
      result.decoding = 'async'; result.loading = eager ? 'eager' : 'lazy';
      if (eager) result.fetchPriority = 'high';
      result.draggable = false;
      return result;
    };
    const brandPath = 'M14.5933 0L0 15.5254L10.9479 27.5192H23.3061C23.3061 27.5192 15.9221 34.4746 10.9479 34.4746H0V50H11.3485C18.7221 50 24.7084 34.4977 24.6996 34.4746C24.6996 34.5903 35.4067 50 35.4067 50L50 34.4746L39.0521 22.4808H26.6939C26.6939 22.4808 34.0779 15.5254 39.0521 15.5254H50V0H38.6515C31.2779 0 25.2916 15.5023 25.3004 15.5254C25.3004 15.4097 14.5933 0 14.5933 0Z';
    const arrow = () => {
      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('viewBox', '0 0 16 16'); icon.setAttribute('fill', 'none');
      icon.setAttribute('stroke', 'currentColor'); icon.setAttribute('stroke-width', '1.4');
      icon.setAttribute('aria-hidden', 'true');
      const path = document.createElementNS(icon.namespaceURI, 'path');
      path.setAttribute('d', 'M4 12 12 4M4 4h8v8'); icon.append(path); return icon;
    };
    const paragraph = text => node('p', 'about-sidebar__paragraph', text);
    const copy = (chapter, ordinal, title, paragraphs = []) => {
      const block = flow(node('div', 'about-sidebar__copy'));
      block.append(node('p', 'about-sidebar__eyebrow', `${String(ordinal).padStart(2, '0')} / ${labels[ordinal - 1]}`));
      const heading = node('h2', 'about-sidebar__title', title || labels[ordinal - 1]);
      heading.id = `${prefix}-${keys[ordinal - 1]}-title`; heading.tabIndex = -1;
      chapter.setAttribute('aria-labelledby', heading.id);
      block.append(heading);
      values(paragraphs).filter(Boolean).forEach(text => block.append(paragraph(text)));
      chapter.append(block); return block;
    };

    root.replaceChildren(); root.classList.add('about-sidebar');
    root.classList.add('about-sidebar--editorial');
    const journey = node('div', 'about-sidebar__journey');
    const sidebar = node('aside', 'about-sidebar__sidebar'); sidebar.setAttribute('aria-label', 'Retrato y capítulos');
    const portraitFigure = flow(node('figure', 'about-sidebar__portrait'));
    if (portrait.src) portraitFigure.append(image({...portrait, alt:portrait.alt || 'Santiago Barbieri'}, true));
    const chapterIndex = flow(node('nav', 'about-sidebar__index'));
    chapterIndex.setAttribute('aria-label', 'Capítulos de About');
    keys.forEach((key, i) => {
      const button = node('button', 'about-sidebar__section-link'); button.type = 'button';
      button.append(node('span', '', String(i + 1).padStart(2, '0')));
      button.setAttribute('aria-label', `${String(i + 1).padStart(2, '0')} · ${labels[i]}`);
      button.title = labels[i]; button.dataset.aboutSection = key;
      button.addEventListener('click', () => scrollToSection(key, {focus:true}), {signal});
      chapterIndex.append(button); indexButtons.push(button);
    });
    sidebar.append(portraitFigure, chapterIndex);
    const column = node('div', 'about-sidebar__content');
    keys.forEach(key => {
      const section = node('section', `about-sidebar__chapter about-sidebar__chapter--${key}`);
      section.id = `${prefix}-${key}`; section.dataset.aboutChapter = key;
      column.append(section); chapters.push(section);
    });
    journey.append(sidebar, column); root.append(journey);

    const projectArticle = project => {
      const article = flow(node('article', 'about-sidebar__project'));
      const button = node('button', 'about-sidebar__media-button'); button.type = 'button';
      const photographic = project.kind === 'photo' || project.id === null || project.id === undefined;
      button.setAttribute('aria-label', `${photographic ? 'Ampliar' : 'Ver proyecto'}: ${project.title}`);
      if (photographic) button.setAttribute('aria-haspopup', 'dialog');
      button.append(image({...project, src:project.cover || project.src}));
      const openProject = source => {
        if (photographic) onImage?.(project.fullSrc || project.cover || project.src, project.alt || project.title);
        else onProject?.(project.id, source);
      };
      button.addEventListener('click', () => openProject(button), {signal});
      const caption = node('div', 'about-sidebar__project-caption');
      if (project.role) caption.append(node('p', 'about-sidebar__project-role', project.role));
      const captionHeading = node('div', 'about-sidebar__project-heading');
      captionHeading.append(node('h3', '', project.title));
      const invitation = node('button', 'about-sidebar__project-invitation', photographic ? 'Ampliar foto' : 'Ver proyecto');
      invitation.type = 'button'; invitation.setAttribute('aria-label', `${photographic ? 'Ampliar foto' : 'Ver proyecto'}: ${project.title}`);
      if (photographic) invitation.setAttribute('aria-haspopup', 'dialog');
      invitation.append(arrow()); invitation.addEventListener('click', () => openProject(button), {signal});
      captionHeading.append(invitation); caption.append(captionHeading);
      if (project.description) caption.append(paragraph(project.description));
      article.append(button, caption); return article;
    };
    const intro = content.intro || {};
    const introduction = copy(chapters[0], 1, intro.title || 'Santiago Barbieri', intro.paragraphs);
    const scrollHint = node('p', 'about-sidebar__scroll-hint', 'Seguí scrolleando');
    const hintArrow = node('span', '', '↓'); hintArrow.setAttribute('aria-hidden', 'true');
    scrollHint.append(hintArrow); introduction.append(scrollHint);
    const approach = content.approach || {};
    const approachCopy = copy(chapters[1], 2, approach.title || 'Mi trabajo', approach.paragraphs);
    const disciplines = values(approach.disciplines);
    if (disciplines.length) {
      const list = node('ul', 'about-sidebar__disciplines');
      disciplines.forEach(value => list.append(node('li', '', typeof value === 'string' ? value : value.title)));
      approachCopy.append(list);
    }
    const studioProject = projects.find(project => project.id === approach.projectId);
    if (studioProject) chapters[1].append(projectArticle(studioProject));
    copy(chapters[2], 3, content.work?.title || 'Mi trabajo', content.work?.paragraphs);
    const workList = node('div', 'about-sidebar__projects');
    projects.filter(project => project !== studioProject).forEach(project => workList.append(projectArticle(project)));
    chapters[2].append(workList);

    const interests = content.interests || {};
    const interestCopy = copy(chapters[3], 4, interests.title || 'Exploraciones', interests.paragraphs);
    if (values(interests.items).length) {
      const list = node('ul', 'about-sidebar__interests');
      values(interests.items).forEach(value => list.append(node('li', '', typeof value === 'string' ? value : value.title)));
      interestCopy.append(list);
    }
    const gallery = node('div', 'about-sidebar__explorations');
    explorations.forEach(item => {
      const figure = flow(node('figure', 'about-sidebar__exploration'));
      if (item.w / item.h > 1.35) figure.classList.add('about-sidebar__exploration--wide');
      const button = node('button', 'about-sidebar__media-button'); button.type = 'button';
      button.setAttribute('aria-label', `Ampliar ${item.name || item.alt || 'exploración'}`); button.setAttribute('aria-haspopup', 'dialog');
      button.append(image(item));
      button.addEventListener('click', () => onImage?.(item.fullSrc || item.src, item.alt || item.name), {signal});
      figure.append(button);
      if (item.name) figure.append(node('figcaption', '', item.name));
      gallery.append(figure);
    });
    chapters[3].append(gallery);

    const education = content.education || {};
    copy(chapters[4], 5, education.title || 'Formación', education.paragraphs);
    const credentials = node('ul', 'about-sidebar__credentials');
    values(education.items).forEach(item => {
      const row = flow(node('li', 'about-sidebar__credential'));
      row.append(node('h3', '', item.title || ''));
      if (item.detail) row.append(node('p', '', item.detail));
      if (item.year) row.append(node('p', 'about-sidebar__credential-meta', item.year));
      credentials.append(row);
    });
    chapters[4].append(credentials);

    // Visual work opens the journey; the personal introduction closes it.
    chapters[3].after(chapters[0]);
    chapters[0].prepend(portraitFigure);
    [chapters[1],chapters[2],chapters[3],chapters[0],chapters[4]].forEach((chapter,index)=>{chapter.querySelector('.about-sidebar__eyebrow').textContent=`${String(index+1).padStart(2,'0')} / ${labels[chapters.indexOf(chapter)]}`;});
    introduction.querySelector('.about-sidebar__scroll-hint')?.remove();
    const opener = node('section', 'about-reel');
    opener.setAttribute('aria-label', 'Trabajo e imágenes de Santiago Barbieri');
    const reelStage = node('div', 'about-reel__stage');
    const reelCopy = flow(node('div', 'about-reel__copy'));
    reelCopy.append(node('p', 'about-sidebar__eyebrow', 'Santiago Barbieri / Diseño · Dirección creativa · Fotografía'));
    const reelTitle = node('h2', 'about-reel__title', 'Trabajo e imágenes.');reelCopy.append(reelTitle);
    const reelHint = node('p', 'about-reel__hint', 'Seguí scrolleando ↓');reelCopy.append(reelHint);
    const display = [projects[0], projects.find(item=>item.id===5), ...photographs].filter(Boolean);
    const reelCards = display.slice(0,5).map((item,index) => {
      const card = flow(node('figure', `about-reel__card about-reel__card--${index}`));
      const button = node('button','about-sidebar__media-button');button.type='button';
      button.setAttribute('aria-label', `Ampliar: ${item.alt || item.title}`);button.setAttribute('aria-haspopup','dialog');
      button.append(image({...item,src:item.cover||item.src},index===0));
      button.addEventListener('click',()=>onImage?.(item.fullSrc||item.cover||item.src,item.alt||item.title),{signal});
      card.append(button,node('figcaption','',item.title||item.name||'Apolo Studios'));reelStage.append(card);return card;
    });
    reelStage.append(reelCopy);opener.append(reelStage);root.prepend(opener);
    scrollScenes.push({section:opener,stage:reelStage,kind:'reel',cards:reelCards,copy:reelCopy});
    const bridge = node('section','about-bridge');bridge.setAttribute('aria-label','Diseño, imágenes y una mirada personal');
    const bridgeStage = node('div','about-bridge__stage');
    const colors = ['orange','green','cyan'].map(color=>{const pane=flow(node('div',`about-bridge__pane about-bridge__pane--${color}`));pane.setAttribute('aria-hidden','true');bridgeStage.append(pane);return pane;});
    const bridgeMark = flow(node('div','about-bridge__mark'));bridgeMark.setAttribute('aria-hidden','true');
    const bridgeSvg = document.createElementNS('http://www.w3.org/2000/svg','svg');bridgeSvg.setAttribute('viewBox','0 0 50 50');
    const bridgePath = document.createElementNS(bridgeSvg.namespaceURI,'path');
    bridgePath.setAttribute('d', brandPath);
    bridgePath.setAttribute('fill','currentColor');bridgeSvg.append(bridgePath);bridgeMark.append(bridgeSvg);
    const bridgeLabel=flow(node('p','about-bridge__label','Identidad. Imagen. Exploración.'));bridgeStage.append(bridgeMark,bridgeLabel);bridge.append(bridgeStage);opener.after(bridge);
    scrollScenes.push({section:bridge,stage:bridgeStage,kind:'bridge',colors,mark:bridgeMark});

    const contact = node('section', 'about-sidebar__contact'); contact.id = `${prefix}-contact`;
    const contactCopy = flow(node('div', 'about-sidebar__contact-copy'));
    contactCopy.append(node('p', 'about-sidebar__eyebrow', 'Contacto'));
    const contactHeading = node('h2', 'about-sidebar__contact-title', 'Hablemos de tu proyecto');
    contactHeading.id = `${prefix}-contact-title`; contactHeading.tabIndex = -1;
    contact.setAttribute('aria-labelledby', contactHeading.id); contactCopy.append(contactHeading);
    const emailLink = node('a', 'about-sidebar__email', email); emailLink.href = `mailto:${email}`;
    contactCopy.append(emailLink); contact.append(contactCopy);
    const contactActions = flow(node('div', 'about-sidebar__contact-actions'));
    const mail = node('a', 'about-sidebar__action', 'Escribir un email'); mail.href = `mailto:${email}`; mail.append(arrow());
    const copyEmail = node('button', 'about-sidebar__action about-sidebar__action--secondary', 'Copiar email'); copyEmail.type = 'button';
    const copyStatus = node('p', 'about-sidebar__copy-status'); copyStatus.setAttribute('role', 'status'); copyStatus.setAttribute('aria-live', 'polite');
    copyEmail.addEventListener('click', async () => {
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(email);
        if (!disposed) copyStatus.textContent = 'Email copiado.';
      } catch {
        if (disposed) return;
        copyStatus.textContent = 'Seleccioná y copiá el email.';
        const range = document.createRange(); range.selectNodeContents(emailLink);
        const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
      }
    }, {signal});
    contactActions.append(mail, copyEmail, copyStatus); contact.append(contactActions); root.append(contact);
    const footer = node('footer', 'about-sidebar__footer');
    const signature = flow(node('div', 'about-sidebar__signature'));
    // The footer uses the original static mark, never a live runner frame.
    const mark = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    mark.setAttribute('viewBox', '0 0 50 50'); mark.setAttribute('aria-hidden', 'true'); mark.setAttribute('focusable', 'false');
    mark.classList.add('about-sidebar__mark');
    const markPath = document.createElementNS(mark.namespaceURI, 'path');
    markPath.setAttribute('d', brandPath); markPath.setAttribute('fill', 'currentColor');
    mark.append(markPath); signature.append(mark);
    signature.append(node('p', '', 'Santiago Barbieri'));
    const footerRow = flow(node('div', 'about-sidebar__footer-row'));
    footerRow.append(node('p', '', 'Buenos Aires, Argentina · Portfolio 2026'));
    const backToTop = node('button', 'about-sidebar__back-top', 'Volver arriba'); backToTop.type = 'button';
    backToTop.append(node('span', '', '↑'));
    backToTop.addEventListener('click', () => scrollToTarget(root, {focus:true}), {signal});
    footerRow.append(backToTop); footer.append(signature, footerRow); root.append(footer);

    function headerBottom() {
      return Math.max(0, ...[...document.querySelectorAll('.study-heading,.study-navigation')]
        .filter(element => !element.inert).map(element => element.getBoundingClientRect().bottom));
    }
    const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
    const ease = value => value * value * value * (10 + value * (-15 + value * 6));
    const scrollAllowed = () => !disposed && root.isConnected && !document.hidden && !scroller.inert &&
      !document.body.hasAttribute('data-section-loading') && !document.querySelector('.study-lightbox[open]');
    function writeScroll(top) {
      scroller.scrollTo({top, behavior:'instant'}); ownScroll = scroller.scrollTop;
    }
    function finishScroll(complete = false) {
      const request = scrollRequest; if (!request) return;
      scrollRequest = null; cancelAnimationFrame(request.frame);
      delete root.dataset.aboutScrolling;
      // Every route uses this same clock; no native smooth animation survives it.
      if (!complete) writeScroll(scroller.scrollTop);
      if (complete && request.focus) {
        (request.target === root ? scroller : request.target.querySelector('h2'))?.focus({preventScroll:true});
      }
      schedule(); request.resolve?.(complete);
      requestAnimationFrame(() => {if (!disposed) pendingReveals.forEach(reveal);});
    }
    function cancelReadingRestore() {
      cancelAnimationFrame(resizeFrame); resizeFrame = 0; pendingReadingLocation = null;
      readingWidth = innerWidth; readingHeight = innerHeight;
    }
    function settleReveals() {animations.forEach(animation => animation.cancel()); animations.clear();}
    function interruptScroll() {finishScroll(false); cancelReadingRestore();}
    function stopScroll() {interruptScroll(); settleReveals(); updateScrollScenes();}
    function readingLine() {
      const clearance = parseFloat(getComputedStyle(scroller).getPropertyValue('--about-index-clearance')) || 0;
      const safeOffset = 24 + clearance + 1;
      return scroller.getBoundingClientRect().top + headerBottom() + Math.max(40, scroller.clientHeight * .19, safeOffset);
    }
    function captureReadingLocation() {
      const maximum = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      if (scroller.scrollTop < 1) return {edge:'start'};
      if (maximum && maximum - scroller.scrollTop < 1) return {edge:'end'};
      const line = readingLine(), panels = [...root.querySelectorAll('.about-reel,.about-bridge,[data-about-chapter]'), contact, footer];
      let target = panels[0];
      for (const panel of panels) {if (panel.getBoundingClientRect().top <= line) target = panel;}
      const pieces = [...target.querySelectorAll('[data-about-flow]')];
      target = pieces.find(piece => {const rect = piece.getBoundingClientRect();return rect.top <= line && rect.bottom > line;}) || target;
      const rect = target.getBoundingClientRect();
      return {target, fraction:clamp((line - rect.top) / Math.max(1,rect.height),0,1)};
    }
    function resizeReading() {
      if (disposed) return;
      const location = pendingReadingLocation || readingLocation;
      finishScroll(false); cancelAnimationFrame(resizeFrame);
      if (!location || !scrollAllowed()) {cancelReadingRestore(); schedule(); return;}
      pendingReadingLocation = location;
      animations.forEach(animation => animation.cancel()); animations.clear();
      // Read the new header/layout after its own responsive measurement settles.
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = requestAnimationFrame(() => {
          resizeFrame = 0;
          if (disposed || !root.isConnected || !pendingReadingLocation) return;
          const saved = pendingReadingLocation; pendingReadingLocation = null;
          readingWidth = innerWidth; readingHeight = innerHeight;
          if (!scrollAllowed()) {schedule(); return;}
          const maximum = Math.max(0,scroller.scrollHeight-scroller.clientHeight);
          if (saved.edge) writeScroll(saved.edge === 'start' ? 0 : maximum);
          else if (saved.target?.isConnected) {
            const rect = saved.target.getBoundingClientRect();
            writeScroll(clamp(scroller.scrollTop + rect.top + rect.height * saved.fraction - readingLine(),0,maximum));
          }
          previousScroll = scroller.scrollTop; update();
        });
      });
    }
    function scrollToTarget(target, {behavior = 'smooth', focus = false} = {}) {
      if (disposed || !target) return Promise.resolve(false);
      stopScroll();
      const clearance = mobile.matches && chapters.includes(target)
        ? parseFloat(getComputedStyle(scroller).getPropertyValue('--about-index-clearance')) || chapterIndex.offsetHeight + 16 : 0;
      const offset = headerBottom() + 24 + clearance;
      const maximum = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      const top = target === root ? 0 : clamp(scroller.scrollTop + target.getBoundingClientRect().top - scroller.getBoundingClientRect().top - offset, 0, maximum);
      const from = scroller.scrollTop, distance = top - from; ownScroll = from;
      if (reduced.matches || behavior !== 'smooth' || Math.abs(distance) < 1) {
        writeScroll(top);
        if (focus) (target === root ? scroller : target.querySelector('h2'))?.focus({preventScroll:true});
        update(); return Promise.resolve(true);
      }
      return new Promise(resolve => {
        const request = {kind:'chapter', resolve, target, focus, frame:0, chapter:target === root ? 0 : chapters.indexOf(target)};
        scrollRequest = request; root.dataset.aboutScrolling = request.kind;
        const duration = clamp(300 + Math.sqrt(Math.abs(distance)) * 8, 420, 900);
        let started = null;
        const tick = now => {
          request.frame = 0;
          if (scrollRequest !== request) return;
          if (!scrollAllowed()) {finishScroll(false); return;}
          started ??= now;
          const progress = clamp((now - started) / duration, 0, 1);
          writeScroll(from + distance * ease(progress));
          if (progress === 1) {finishScroll(true); return;}
          request.frame = requestAnimationFrame(tick);
        };
        update(); request.frame = requestAnimationFrame(tick);
      });
    }
    function scrollToSection(key, options = {}) {
      let index = typeof key === 'number' ? key : keys.indexOf(key);
      if (index < 0 && /^0?[1-5]$/.test(String(key))) index = Number(key) - 1;
      // Intro includes the portrait; both 01 and the footer return to its start.
      return scrollToTarget(index <= 0 ? root : chapters[index] || root, options);
    }
    function scrollToContact(options = {}) {return scrollToTarget(contact, options);}
    function wheel(event) {
      if (!scrollAllowed() || event.ctrlKey || event.metaKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {interruptScroll(); return;}
      const discrete = event.deltaMode !== 0 || Number.isInteger(event.deltaY) && Math.abs(event.deltaY) >= 90;
      // Fine trackpad input and touch retain their browser scrolling behavior.
      if (reduced.matches || mobile.matches || !finePointer.matches || !discrete) {interruptScroll(); return;}
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? scroller.clientHeight : 1;
      const delta = event.deltaY * unit;
      if (!delta) return;
      const maximum = Math.max(0, scroller.scrollHeight - scroller.clientHeight), position = scroller.scrollTop;
      if (position <= 0 && delta < 0 || position >= maximum && delta > 0) {interruptScroll(); return;}
      event.preventDefault();
      if (scrollRequest?.kind !== 'wheel') {
        interruptScroll();
        ownScroll = position; scrollRequest = {kind:'wheel', target:position, direction:Math.sign(delta), frame:0, previous:0};
        root.dataset.aboutScrolling = 'wheel';
      }
      const request = scrollRequest;
      if (request.direction !== Math.sign(delta)) request.target = position;
      request.direction = Math.sign(delta);
      const lead = Math.max(200, scroller.clientHeight * 1.25);
      request.target = clamp(request.target + delta, Math.max(0, position - lead), Math.min(maximum, position + lead));
      if (request.frame) return;
      const tick = now => {
        request.frame = 0;
        if (scrollRequest !== request) return;
        if (!scrollAllowed()) {finishScroll(false); return;}
        const dt = Math.min(.04, request.previous ? (now - request.previous) / 1000 : 1 / 60); request.previous = now;
        const current = scroller.scrollTop;
        request.target = clamp(request.target, 0, Math.max(0, scroller.scrollHeight - scroller.clientHeight));
        const next = current + (request.target - current) * (1 - Math.exp(-dt / .085));
        if (Math.abs(request.target - next) < .6) {writeScroll(request.target); finishScroll(true); return;}
        writeScroll(next); request.frame = requestAnimationFrame(tick);
      };
      request.frame = requestAnimationFrame(tick);
    }
    function updateScrollScenes() {
      for (const scene of scrollScenes) {
        const rect=scene.section.getBoundingClientRect();
        if(rect.bottom<0||rect.top>scroller.clientHeight)continue;
        const progress=reduced.matches?0:clamp(-rect.top/Math.max(1,scene.section.offsetHeight-scene.stage.offsetHeight),0,1);
        scene.section.style.setProperty('--scene-progress',progress.toFixed(4));
        if(scene.kind==='reel'){
          scene.cards.forEach((card,index)=>{
            const entry=index===0?1:ease(clamp((progress-(index-1)*.18)/.28,0,1));
            card.style.translate=`0 ${(1-entry)*(scene.stage.clientHeight-card.offsetTop+card.offsetHeight*.15)}px`;
            card.style.rotate=`${(1-entry)*(index%2?5:-5)}deg`;
            card.style.scale=String(index===0?1-progress*.06:1);
            card.inert=!reduced.matches&&entry<.08;
          });
          scene.copy.style.translate=`0 ${-progress*42}px`;
        }else{
          scene.colors.forEach((pane,index)=>{pane.style.translate=`${index===0?0:(1-ease(clamp((progress-(index-1)*.24)/.45,0,1)))*scene.stage.clientWidth*1.05}px 0`;});
          scene.mark.style.rotate=`${progress*90}deg`;scene.mark.style.scale=String(.78+progress*.36);
        }
      }
    }
    function update() {
      frame = 0; if (disposed || !root.isConnected) return;
      const reader = scroller.getBoundingClientRect();
      const targetLine = readingLine();
      let current = 0;
      [...column.querySelectorAll('[data-about-chapter]')].forEach(chapter => {if (chapter.getBoundingClientRect().top <= targetLine) current = chapters.indexOf(chapter);});
      updateScrollScenes();
      const contactRect = contact.getBoundingClientRect();
      const atEnd = scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop < 2;
      // On a tall screen the last chapter can share the final viewport with the footer.
      if (atEnd) current = chapters.length - 1;
      const jump = scrollRequest?.kind === 'chapter' ? scrollRequest : null;
      if (jump?.chapter >= 0) current = jump.chapter;
      const inContact = jump ? jump.target === contact : contactRect.top <= targetLine || atEnd && contactRect.top < reader.top + scroller.clientHeight * .55;
      indexButtons.forEach((button, index) => {
        const active = !inContact && index === current;
        if (active && button.getAttribute('aria-current') !== 'step') button.setAttribute('aria-current', 'step');
        else if (!active && button.hasAttribute('aria-current')) button.removeAttribute('aria-current');
      });
      if (contactActive !== inContact) {
        root.toggleAttribute('data-about-ending', inContact);
        if (inContact && chapterIndex.contains(document.activeElement)) contactHeading.focus({preventScroll:true});
        chapterIndex.inert = inContact;
        contactActive = inContact; onContactChange?.(inContact);
      }
      if (!pendingReadingLocation && innerWidth === readingWidth && innerHeight === readingHeight) readingLocation = captureReadingLocation();
    }
    function schedule() {if (!frame && !disposed) frame = requestAnimationFrame(update);}
    scroller.addEventListener('scroll', () => {
      const position = scroller.scrollTop;
      if (Math.abs(position - previousScroll) > .5) scrollDirection = Math.sign(position - previousScroll);
      previousScroll = position;
      if (scrollRequest && Math.abs(position - ownScroll) > 2) stopScroll();
      schedule();
    }, {passive:true, signal});
    scroller.addEventListener('wheel', wheel, {passive:false, signal});
    document.addEventListener('pointerdown', stopScroll, {passive:true, signal});
    document.addEventListener('touchstart', stopScroll, {passive:true, signal});
    document.addEventListener('keydown', event => {if (!['Shift','Control','Alt','Meta'].includes(event.key)) stopScroll();}, {signal});
    window.addEventListener('resize', resizeReading, {passive:true, signal});
    document.addEventListener('visibilitychange', () => {if (document.hidden) stopScroll();}, {signal});
    function animateReveal(element, frames, options) {
      const animation = element.animate(frames, options); animations.add(animation);
      const release = () => animations.delete(animation);
      animation.finished.then(release, release);
    }
    function reveal(element) {
      if (revealed.has(element)) {pendingReveals.delete(element); return;}
      const rect = element.getBoundingClientRect(), viewport = scroller.getBoundingClientRect();
      if (rect.bottom <= headerBottom() || rect.top >= viewport.bottom) return;
      if (scrollRequest?.kind === 'chapter') {pendingReveals.add(element); return;}
      pendingReveals.delete(element); revealed.add(element); observer.unobserve(element);
      // Content is visible by default. Only its first real arrival receives motion.
      if (reduced.matches || pendingReadingLocation || scroller.scrollTop < 40 ||
          document.body.hasAttribute('data-section-loading') || element.contains(document.activeElement) ||
          element.matches('.about-sidebar__portrait,.about-sidebar__index') || element.closest('.about-reel,.about-bridge')) return;
      const media = element.matches('.about-sidebar__project,.about-sidebar__exploration');
      const galleryItem = element.matches('.about-sidebar__exploration');
      const column = galleryItem ? [...element.parentElement.children].indexOf(element) % 2 : 1;
      const x = mobile.matches || !media ? 0 : galleryItem ? (column ? 18 : -18) : 24;
      const y = scrollDirection * (media ? 28 : 22);
      const delay = galleryItem ? column * 45 : 0;
      animateReveal(element, [{opacity:media ? .45 : .55,translate:`${x}px ${y}px`}, {opacity:1,translate:'0 0'}],
        {duration:media ? 680 : 560,delay,easing:'cubic-bezier(.2,.75,.2,1)',fill:'backwards'});
      const caption = element.querySelector('.about-sidebar__project-caption,figcaption');
      if (caption) animateReveal(caption, [{opacity:.5,translate:'0 10px'}, {opacity:1,translate:'0 0'}],
        {duration:480,delay:delay+80,easing:'cubic-bezier(.2,.75,.2,1)',fill:'backwards'});
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) reveal(entry.target);
        else pendingReveals.delete(entry.target);
      });
    }, {root:scroller, rootMargin:'0px 0px -24px', threshold:.08});
    root.querySelectorAll('[data-about-flow]').forEach(element => observer.observe(element));
    document.addEventListener('focusin', event => {if (root.contains(event.target)) {settleReveals();schedule();}}, {signal});
    const mediaChanged = () => {
      stopScroll();
      if(reduced.matches)scrollScenes.forEach(scene=>scene.cards?.forEach(card=>{card.inert=false;}));
      resizeReading();
    };
    reduced.addEventListener('change', mediaChanged, {signal}); mobile.addEventListener('change', resizeReading, {signal}); finePointer.addEventListener('change', stopScroll, {signal});
    document.fonts.ready.then(schedule); schedule();
    return {
      scrollToSection, scrollToContact, stopScroll,
      destroy() {
        disposed = true; finishScroll(false); cancelReadingRestore(); lifecycle.abort(); observer.disconnect(); cancelAnimationFrame(frame);
        root.removeAttribute('data-about-ending'); delete root.dataset.aboutScrolling;
        settleReveals(); pendingReveals.clear(); root.classList.remove('about-sidebar','about-sidebar--editorial');
      }
    };
  };
})();
