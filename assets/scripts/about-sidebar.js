/* Five native chapters share the page with a stationary portrait and index. */
(() => {
  let instance = 0;
  window.createAboutSidebar = ({scroller, root, portrait = {}, content = {}, projects = [], explorations = [], onProject, onImage, onContactChange}) => {
    const lifecycle = new AbortController(), {signal} = lifecycle;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = matchMedia('(max-width: 900px), (max-height: 600px)');
    const prefix = `about-sidebar-${++instance}`;
    const email = 'sabarbieri2018@gmail.com';
    const keys = ['intro', 'approach', 'work', 'interests', 'education'];
    const labels = ['Presentación', 'Mirada', 'Mi trabajo', 'Exploraciones', 'Formación'];
    const chapters = [], indexButtons = [], animations = new Set();
    let disposed = false, frame = 0, contactActive = null, scrollRequest = null;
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

    const intro = content.intro || {};
    copy(chapters[0], 1, intro.title || 'Santiago Barbieri', intro.paragraphs);
    const approach = content.approach || {};
    const approachCopy = copy(chapters[1], 2, approach.title || 'Distintas formas. Una misma manera de mirar.', approach.paragraphs);
    const disciplines = values(approach.disciplines);
    if (disciplines.length) {
      const list = node('ul', 'about-sidebar__disciplines');
      disciplines.forEach(value => list.append(node('li', '', typeof value === 'string' ? value : value.title)));
      approachCopy.append(list);
    }

    copy(chapters[2], 3, content.work?.title || 'Mi trabajo', content.work?.paragraphs);
    const workList = node('div', 'about-sidebar__projects');
    projects.forEach(project => {
      const article = flow(node('article', 'about-sidebar__project'));
      const button = node('button', 'about-sidebar__media-button'); button.type = 'button';
      const photographic = project.kind === 'photo' || project.id === null || project.id === undefined;
      button.setAttribute('aria-label', `${photographic ? 'Ampliar' : 'Ver proyecto'}: ${project.title}`);
      if (photographic) button.setAttribute('aria-haspopup', 'dialog');
      button.append(image({...project, src:project.cover || project.src}));
      button.addEventListener('click', () => {
        if (photographic) onImage?.(project.fullSrc || project.cover || project.src, project.alt || project.title);
        else onProject?.(project.id, button);
      }, {signal});
      const caption = node('div', 'about-sidebar__project-caption');
      caption.append(node('h3', '', project.title));
      if (project.description) caption.append(paragraph(project.description));
      article.append(button, caption); workList.append(article);
    });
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
    const mark = document.querySelector('.study-heading .study-mark')?.cloneNode(true);
    if (mark) {mark.removeAttribute('id'); mark.classList.add('about-sidebar__mark'); signature.append(mark);}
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
    function finishScroll(complete = false) {
      const request = scrollRequest; if (!request) return;
      scrollRequest = null; cancelAnimationFrame(request.frame); request.controller.abort();
      if (!complete) scroller.scrollTo({top:scroller.scrollTop, behavior:'instant'});
      if (complete && request.focus) request.target.querySelector('h2')?.focus({preventScroll:true});
      schedule(); request.resolve(complete);
    }
    function scrollToTarget(target, {behavior = 'smooth', focus = false} = {}) {
      if (disposed || !target) return Promise.resolve(false);
      finishScroll();
      const offset = headerBottom() + 24 + (mobile.matches ? chapterIndex.offsetHeight + 16 : 0);
      const maximum = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      const top = Math.min(maximum, Math.max(0, scroller.scrollTop + target.getBoundingClientRect().top - scroller.getBoundingClientRect().top - offset));
      const instant = reduced.matches || behavior !== 'smooth';
      if (instant || Math.abs(scroller.scrollTop - top) < 1) {
        scroller.scrollTo({top, behavior:'instant'});
        if (focus) target.querySelector('h2')?.focus({preventScroll:true});
        update(); return Promise.resolve(true);
      }
      return new Promise(resolve => {
        const request = {resolve, target, focus, controller:new AbortController(), frame:0}; scrollRequest = request;
        const interrupt = () => finishScroll(false);
        for (const type of ['wheel','pointerdown','keydown']) scroller.addEventListener(type, interrupt, {passive:true, signal:request.controller.signal});
        const started = performance.now(); let previous = scroller.scrollTop, still = 0;
        const tick = now => {
          if (scrollRequest !== request) return;
          if (disposed || !root.isConnected) {finishScroll(false); return;}
          const position = scroller.scrollTop;
          still = Math.abs(position - previous) < .2 ? still + 1 : 0; previous = position;
          if (Math.abs(position - top) < 1 && still >= 2) {finishScroll(true); return;}
          if (now - started > 240 && still >= 8 || now - started > 2400) {finishScroll(false); return;}
          request.frame = requestAnimationFrame(tick);
        };
        scroller.scrollTo({top, behavior:'smooth'}); request.frame = requestAnimationFrame(tick); schedule();
      });
    }
    function scrollToSection(key, options = {}) {
      let index = typeof key === 'number' ? key : keys.indexOf(key);
      if (index < 0 && /^0?[1-5]$/.test(String(key))) index = Number(key) - 1;
      return scrollToTarget(chapters[index] || chapters[0], options);
    }
    function scrollToContact(options = {}) {return scrollToTarget(contact, options);}
    function update() {
      frame = 0; if (disposed || !root.isConnected) return;
      const reader = scroller.getBoundingClientRect();
      const targetLine = reader.top + headerBottom() + Math.max(40, scroller.clientHeight * .19);
      let current = 0;
      chapters.forEach((chapter, index) => {if (chapter.getBoundingClientRect().top <= targetLine) current = index;});
      const contactRect = contact.getBoundingClientRect();
      const atEnd = scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop < 2;
      const inContact = contactRect.top <= targetLine || atEnd && contactRect.top < reader.top + scroller.clientHeight * .55;
      indexButtons.forEach((button, index) => {
        const active = !inContact && index === current;
        if (active) button.setAttribute('aria-current', 'step'); else button.removeAttribute('aria-current');
      });
      if (contactActive !== inContact) {contactActive = inContact; onContactChange?.(inContact);}
    }
    function schedule() {if (!frame && !disposed) frame = requestAnimationFrame(update);}
    scroller.addEventListener('scroll', schedule, {passive:true, signal});
    window.addEventListener('resize', schedule, {passive:true, signal});
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        if (reduced.matches || scroller.scrollTop < 40 || document.body.hasAttribute('data-section-loading')) return;
        const animation = entry.target.animate([{opacity:.6, translate:'0 16px'}, {opacity:1, translate:'0 0'}],
          {duration:420, easing:'cubic-bezier(.2,.75,.2,1)'});
        animations.add(animation); animation.finished.then(() => animations.delete(animation)).catch(() => {});
      });
    }, {root:scroller, rootMargin:'40px 0px -16px', threshold:.08});
    root.querySelectorAll('[data-about-flow]').forEach(element => observer.observe(element));
    const mediaChanged = () => {animations.forEach(animation => animation.cancel()); animations.clear(); schedule();};
    reduced.addEventListener('change', mediaChanged, {signal}); mobile.addEventListener('change', schedule, {signal});
    document.fonts.ready.then(schedule); schedule();
    return {
      scrollToSection, scrollToContact,
      destroy() {
        disposed = true; finishScroll(false); lifecycle.abort(); observer.disconnect(); cancelAnimationFrame(frame);
        animations.forEach(animation => animation.cancel()); animations.clear(); root.classList.remove('about-sidebar');
      }
    };
  };
})();
