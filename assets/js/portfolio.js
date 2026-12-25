(() => {
  'use strict';

  const projects = window.arsaPortfolioProjects || [];

  const translations = {
    id: {
      viewProject: 'Lihat karya', projectDetail: 'Detail karya', close: 'Tutup',
      sampleProject: 'Contoh proyek', needs: 'Kebutuhan proyek',
      chooseImage: 'Pilih gambar', previousImage: 'Gambar sebelumnya', nextImage: 'Gambar berikutnya',
      imageNumber: 'Gambar', loading: 'Memuat gambar…', imageError: 'Gambar tidak dapat ditampilkan. Coba gambar lainnya.',
      emptyGallery: 'Dokumentasi gambar belum tersedia.',
      pendingImages: 'Gambar proyek menyusul', features: 'Fitur utama', visitWebsite: 'Kunjungi website',
      browseProjects: 'Geser untuk melihat karya lainnya.', previousProject: 'Karya sebelumnya', nextProject: 'Karya berikutnya', projectList: 'Daftar karya',
      exampleNote: 'Materi contoh. Akan diganti dengan dokumentasi dan deskripsi proyek asli.'
    },
    en: {
      viewProject: 'View project', projectDetail: 'Project details', close: 'Close',
      sampleProject: 'Example project', needs: 'Project needs',
      chooseImage: 'Choose an image', previousImage: 'Previous image', nextImage: 'Next image',
      imageNumber: 'Image', loading: 'Loading image…', imageError: 'The image could not be displayed. Try another image.',
      emptyGallery: 'Project images are not available yet.',
      pendingImages: 'Project images coming soon', features: 'Key features', visitWebsite: 'Visit website',
      browseProjects: 'Slide to see more projects.', previousProject: 'Previous project', nextProject: 'Next project', projectList: 'Project list',
      exampleNote: 'Example content. To be replaced with actual project images and descriptions.'
    }
  };

  const dialog = document.querySelector('#portfolio-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const cards = [...document.querySelectorAll('.portfolio-card')];
  let image = dialog.querySelector('#portfolio-image');
  let slideRequest = 0;
  const video = document.createElement('video');
  video.controls = true;
  video.muted = true;
  video.playsInline = true;
  video.preload = 'none';
  video.loop = true;
  video.hidden = true;
  image.after(video);
  const stage = dialog.querySelector('.portfolio-image-stage');
  const status = dialog.querySelector('.portfolio-image-status');
  const thumbnails = dialog.querySelector('.portfolio-thumbnails');
  const navigation = dialog.querySelector('.portfolio-slide-navigation');
  const closeButton = dialog.querySelector('.portfolio-close');
  const caption = dialog.querySelector('.portfolio-image-caption');
  let activeProject = null;
  let activeIndex = 0;
  let opener = null;
  let touchStart = null;

  const track = document.querySelector('.portfolio-projects');
  const previousProject = document.querySelector('.portfolio-project-prev');
  const nextProject = document.querySelector('.portfolio-project-next');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function updateProjectNavigation() {
    if (!track || !previousProject || !nextProject) return;
    previousProject.disabled = track.scrollLeft < 2;
    nextProject.disabled = track.scrollWidth - track.clientWidth - track.scrollLeft < 2;
  }

  function scrollToProject(index) {
    const card = cards[index];
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - cards[0].offsetLeft, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }

  if (track && previousProject && nextProject) {
    function moveProjects(direction) {
      const step = cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
      const index = Math.round(track.scrollLeft / step);
      scrollToProject(Math.max(0, Math.min(cards.length - 1, index + direction)));
    }
    previousProject.addEventListener('click', () => moveProjects(-1));
    nextProject.addEventListener('click', () => moveProjects(1));
    track.addEventListener('scroll', updateProjectNavigation, { passive: true });
    track.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const index = cards.indexOf(document.activeElement);
      if (index < 0 || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const target = event.key === 'Home' ? 0 : event.key === 'End' ? cards.length - 1 : Math.max(0, Math.min(cards.length - 1, index + (event.key === 'ArrowLeft' ? -1 : 1)));
      cards[target].focus({ preventScroll: true });
      scrollToProject(target);
    });
    if ('ResizeObserver' in window) new ResizeObserver(updateProjectNavigation).observe(track);
    else window.addEventListener('resize', updateProjectNavigation);
    updateProjectNavigation();
  }

  function language() { return document.documentElement.lang === 'en' ? 'en' : 'id'; }
  function copyFor(project) { return language() === 'en' ? project.enCopy : project.idCopy; }
  function text(selector, value) { dialog.querySelector(selector).textContent = value; }

  function setImageState(state) {
    const copy = translations[language()];
    stage.dataset.state = state;
    stage.setAttribute('aria-busy', String(state === 'loading' || state === 'switching'));
    status.textContent = state === 'loading' ? copy.loading : state === 'error' ? copy.imageError : state === 'empty' ? copy.emptyGallery : '';
  }

  function updateSlideLabels() {
    const copy = translations[language()];
    const item = activeProject.images[activeIndex];
    const description = item ? item[language()] : copy.emptyGallery;
    image.alt = item ? description : '';
    if (item?.video) video.setAttribute('aria-label', description);
    caption.hidden = !item;
    caption.textContent = description;
    [...thumbnails.children].forEach((button, index) => {
      button.setAttribute('aria-pressed', String(index === activeIndex));
      button.setAttribute('aria-label', `${copy.imageNumber} ${index + 1}: ${activeProject.images[index][language()]}`);
    });
  }

  function resetVideo() {
    if (video.hidden) return;
    video.pause();
    video.hidden = true;
    video.replaceChildren();
    video.removeAttribute('poster');
    video.load();
  }

  function showVideo(item) {
    video.poster = item.src;
    video.hidden = false;
    function addSource(src, type, media) {
      const source = document.createElement('source');
      source.type = type;
      if (media) source.media = media;
      source.src = src;
      video.append(source);
      return source;
    }
    addSource(item.video.webm, 'video/webm', '(max-width: 800px)');
    addSource(item.video.mp4, 'video/mp4');
    const fallback = addSource(item.video.webm, 'video/webm');
    fallback.addEventListener('error', () => {
      if (fallback.isConnected) setImageState('error');
    });
    setImageState('ready');
  }

  async function showSlide(index) {
    const request = ++slideRequest;
    const direction = Math.sign(index - activeIndex);
    const switching = !image.hidden && ['ready', 'switching'].includes(stage.dataset.state);
    const length = activeProject.images.length;
    activeIndex = length ? ((index % length) + length) % length : 0;
    const item = activeProject.images[activeIndex];
    resetVideo();
    image.hidden = !item || !!item.video;
    thumbnails.hidden = length < 2;
    navigation.hidden = length < 2;
    thumbnails.parentElement.hidden = length < 2;
    updateSlideLabels();
    if (!item || item.video) {
      image.removeAttribute('srcset');
      image.removeAttribute('src');
      if (item) return showVideo(item);
      setImageState('empty');
      return;
    }
    setImageState(switching ? 'switching' : 'loading');
    const next = new Image();
    next.decoding = 'async';
    // Fit the image within the 490px stage minus 30px top and bottom padding.
    const maxWidth = item.height ? Math.ceil(430 * item.width / item.height) : 940;
    next.sizes = '(max-width: 760px) calc(100vw - 96px), min(calc(100vw - 208px), ' + maxWidth + 'px)';
    if (item.small) next.srcset = item.small + ' 800w, ' + item.src + ' ' + item.width + 'w';
    next.src = item.src;
    try {
      await next.decode();
    } catch {
      if (request === slideRequest) setImageState('error');
      return;
    }
    // A newer navigation or a closed dialog supersedes this download.
    if (request !== slideRequest) return;
    // Finish the visible fade before handing off to the latest requested slide.
    if (switching) await Promise.allSettled(image.getAnimations().map(animation => animation.finished));
    if (request !== slideRequest) return;
    const previous = image;
    previous.removeAttribute('id');
    previous.alt = '';
    next.id = 'portfolio-image';
    next.alt = item[language()];
    previous.after(next);
    image = next;
    setImageState('ready');
    if (!switching || !direction || reducedMotion.matches) {
      previous.remove();
      return;
    }
    stage.querySelector('.leaving')?.remove();
    previous.classList.add('leaving');
    const timing = { duration: 300, easing: 'cubic-bezier(.22,.75,.28,1)' };
    const offset = direction * 26;
    const exit = previous.animate([
      { opacity: 1, transform: 'translateX(0)' },
      { opacity: 1, offset: .45 },
      { opacity: 0, transform: 'translateX(' + -offset + 'px)' }
    ], timing);
    exit.onfinish = () => previous.remove();
    next.animate([
      { opacity: 0, transform: 'translateX(' + offset + 'px)' },
      { opacity: 1, transform: 'translateX(0)' }
    ], timing);
  }

  function updateProjectCopy() {
    const copy = copyFor(activeProject);
    const shared = translations[language()];
    text('#portfolio-title', copy.title);
    text('#portfolio-category', copy.category);
    text('.portfolio-project-meta', [copy.category, activeProject.example ? shared.sampleProject : ''].filter(Boolean).join(' · '));
    text('.portfolio-summary', copy.summary);
    text('.portfolio-needs', copy.needs);
    const list = dialog.querySelector('.portfolio-features');
    list.replaceChildren(...(copy.features || []).map((feature) => {
      const item = document.createElement('li');
      item.textContent = feature;
      return item;
    }));
    dialog.querySelector('.portfolio-feature-section').hidden = !copy.features?.length;
    const site = dialog.querySelector('.portfolio-site-link');
    site.hidden = !activeProject.url;
    if (activeProject.url) site.href = activeProject.url;
    else site.removeAttribute('href');
    text('.portfolio-site-domain', site.hostname);
    dialog.querySelector('.portfolio-example-note').hidden = !activeProject.example;
  }

  function localize() {
    const shared = translations[language()];
    document.querySelectorAll('[data-portfolio-copy]').forEach((element) => {
      element.textContent = shared[element.dataset.portfolioCopy];
    });
    document.querySelectorAll('[data-portfolio-label]').forEach((element) => {
      element.setAttribute('aria-label', shared[element.dataset.portfolioLabel]);
    });
    cards.forEach((card) => {
      const project = projects.find((item) => item.id === card.dataset.project);
      if (!project) return;
      const copy = copyFor(project);
      card.querySelector('[data-project-title]').textContent = copy.title;
      card.querySelector('[data-project-category]').textContent = [copy.category, project.example ? shared.sampleProject : ''].filter(Boolean).join(' · ');
      card.querySelector('[data-project-summary]').textContent = copy.cardSummary || copy.summary;
      card.querySelector('.portfolio-cover-name').textContent = copy.title;
    });
    if (activeProject) {
      updateProjectCopy();
      updateSlideLabels();
      setImageState(stage.dataset.state);
    }
  }

  function openProject(project, card) {
    activeProject = project;
    dialog.dataset.project = project.id;
    opener = card;
    thumbnails.replaceChildren();
    project.images.forEach((item, index) => {
      if (project.images.length < 2) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'portfolio-thumbnail';
      const preview = document.createElement('img');
      preview.src = item.thumb || item.src;
      preview.alt = '';
      preview.width = 128;
      preview.height = 80;
      preview.decoding = 'async';
      // Keep a numbered control usable even if its preview image fails.
      preview.addEventListener('error', () => {
        preview.hidden = true;
        button.append(document.createTextNode(String(index + 1).padStart(2, '0')));
      }, { once: true });
      button.append(preview);
      button.addEventListener('click', () => showSlide(index));
      thumbnails.append(button);
    });
    updateProjectCopy();
    showSlide(0);
    dialog.showModal();
    if (!video.hidden) {
      // Keep native controls available if the browser blocks autoplay.
      video.play().catch(() => {});
    }
    dialog.scrollTop = 0;
    document.body.classList.add('portfolio-open');
    closeButton.focus({ preventScroll: true });
  }

  cards.forEach((card) => {
    const project = projects.find((item) => item.id === card.dataset.project);
    if (!project) return;
    const coverSource = project.cover || project.images[0]?.small || project.images[0]?.src;
    if (coverSource) {
      const cover = card.querySelector('.portfolio-cover');
      const placeholder = cover.querySelector('.portfolio-cover-placeholder');
      const preview = document.createElement('img');
      preview.alt = '';
      preview.width = 1280;
      preview.height = 800;
      preview.loading = 'lazy';
      preview.decoding = 'async';
      placeholder.hidden = true;
      preview.addEventListener('load', () => { preview.hidden = false; placeholder.hidden = true; });
      preview.addEventListener('error', () => { preview.hidden = true; placeholder.hidden = false; });
      preview.src = coverSource;
      cover.append(preview);
    }
    card.disabled = false;
    card.addEventListener('click', () => openProject(project, card));
  });
  async function closeProject() {
    if (!dialog.open || dialog.classList.contains('closing')) return;
    video.pause();
    dialog.classList.add('closing');
    const exit = dialog.getAnimations().find(animation => animation.animationName === 'portfolio-out');
    if (exit) await exit.finished.catch(() => {});
    dialog.close();
    dialog.classList.remove('closing');
  }

  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closeProject();
  });
  closeButton.addEventListener('click', closeProject);
  dialog.querySelector('.portfolio-prev').addEventListener('click', () => showSlide(activeIndex - 1));
  dialog.querySelector('.portfolio-next').addEventListener('click', () => showSlide(activeIndex + 1));
  dialog.addEventListener('close', () => {
    slideRequest++;
    stage.querySelector('.leaving')?.remove();
    stage.dataset.state = 'empty';
    resetVideo();
    activeProject = null;
    document.body.classList.remove('portfolio-open');
    touchStart = null;
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeProject();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.target === video) return;
    if (navigation.hidden && event.key.startsWith('Arrow')) return;
    if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && !event.altKey && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      showSlide(activeIndex + (event.key === 'ArrowLeft' ? -1 : 1));
    }
    if (event.key !== 'Tab') return;
    const controls = [...dialog.querySelectorAll('button:not([disabled]), a[href]')].filter((element) => element.getClientRects().length);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  // Touch scrolling on the project track stays native. Capture mouse drags
  // only after horizontal movement so normal card clicks still work.
  function enableDrag(surface, isTrack) {
    let start;
    surface.addEventListener('dragstart', event => event.preventDefault());
    surface.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      if (!isTrack && (navigation.hidden || event.target.closest('button'))) return;
      start = { id: event.pointerId, x: event.clientX, left: surface.scrollLeft };
    });
    surface.addEventListener('pointermove', event => {
      if (start?.id !== event.pointerId || !(event.buttons & 1)) return;
      const dx = event.clientX - start.x;
      if (!start.dragging) {
        if (Math.abs(dx) < 6) return;
        start.dragging = true;
        surface.setPointerCapture(event.pointerId);
        surface.classList.add('dragging');
      }
      if (isTrack) surface.scrollLeft = start.left - dx;
      else image.style.transform = 'translateX(' + dx * .6 + 'px)';
    });
    function finish(event) {
      if (start?.id !== event.pointerId) return;
      const drag = start;
      start = null;
      if (!drag.dragging) return;
      const dx = event.type === 'pointerup' ? event.clientX - drag.x : 0;
      surface.classList.remove('dragging');
      if (isTrack) {
        const step = cards[1].offsetLeft - cards[0].offsetLeft;
        const shift = Math.abs(dx) > 45 ? Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / step)) : 0;
        scrollToProject(Math.max(0, Math.min(cards.length - 1, Math.round(drag.left / step) - shift)));
      } else {
        image.style.transform = '';
        if (activeProject && Math.abs(dx) > 45) showSlide(activeIndex + (dx < 0 ? 1 : -1));
      }
    }
    surface.addEventListener('pointerup', finish);
    surface.addEventListener('lostpointercapture', finish);
    surface.addEventListener('pointercancel', finish);
  }
  if (track && cards.length > 1) enableDrag(track, true);
  enableDrag(stage, false);

  stage.addEventListener('touchstart', (event) => {
    touchStart = video.hidden && event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
  }, { passive: true });
  stage.addEventListener('touchcancel', () => { touchStart = null; }, { passive: true });
  stage.addEventListener('touchend', (event) => {
    if (!touchStart || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - touchStart.x;
    const dy = event.changedTouches[0].clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) showSlide(activeIndex + (dx < 0 ? 1 : -1));
  }, { passive: true });

  new MutationObserver(localize).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  localize();
})();
