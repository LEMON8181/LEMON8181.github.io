/**
 * SARFARAZ HUSSAIN — EDITORIAL PORTFOLIO ENGINE
 * Clean modular controller shared across all pages:
 * Theme Switcher · Works Tabs · Case Carousel · 35-Film Archive · NLE Inspector · Screening Modal
 */

document.addEventListener('DOMContentLoaded', () => {
  // 0. HOME / INTRO RESET ON RELOAD
  const isHomePage = !!document.querySelector('.hero-section#top');
  if (isHomePage) {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    const navEntry = window.performance && window.performance.getEntriesByType && window.performance.getEntriesByType('navigation')[0];
    const isReload = navEntry ? navEntry.type === 'reload' : (window.performance && window.performance.navigation && window.performance.navigation.type === 1);

    const scrollHomeToTop = () => {
      if (isReload && window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      try {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      } catch (_) {
        window.scrollTo(0, 0);
      }
      document.querySelectorAll('.vertical-rail-nav .rail-link[data-section]').forEach(l => {
        l.classList.toggle('active', l.getAttribute('data-section') === 'top');
      });
    };

    if (isReload || !window.location.hash) {
      scrollHomeToTop();
      window.addEventListener('load', () => {
        if (isReload || !window.location.hash) scrollHomeToTop();
      }, { once: true });
    }
  }

  // 1. THEME TOGGLE (Crisp Paper Light <-> Miragraph Pine Dark)
  const themeBtn = document.getElementById('themeToggleBtn');
  const savedTheme = localStorage.getItem('sh_portfolio_theme');

  function applyTheme(dark) {
    document.documentElement.classList.toggle('theme-dark', dark);
    document.body.classList.toggle('theme-dark', dark);
    if (themeBtn && !themeBtn.classList.contains('rope-hit-btn')) {
      themeBtn.textContent = dark ? 'Light' : 'Dark';
    }
  }

  applyTheme(savedTheme === 'dark');

  if (themeBtn && !themeBtn.classList.contains('rope-hit-btn')) {
    themeBtn.addEventListener('click', () => {
      const nextDark = !document.body.classList.contains('theme-dark');
      applyTheme(nextDark);
      localStorage.setItem('sh_portfolio_theme', nextDark ? 'dark' : 'light');
    });
  }

  // 2. INDEX WORKS TAB SWITCHER
  const tabBtns = document.querySelectorAll('.tab-btn[data-tab]');
  const tabPanels = document.querySelectorAll('.tab-panel[data-panel]');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach(b => b.classList.toggle('active', b === btn));
      tabPanels.forEach(p => p.classList.toggle('active', p.getAttribute('data-panel') === target));
    });
  });

  // 3. CASE STUDY HORIZONTAL CAROUSEL
  const caseTrack = document.getElementById('caseTrack');
  const casePrevBtn = document.getElementById('casePrevBtn');
  const caseNextBtn = document.getElementById('caseNextBtn');
  const totalSlides = document.querySelectorAll('.case-slide').length;
  let currentSlide = 0;

  function updateCarousel() {
    if (caseTrack) caseTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
  }
  if (casePrevBtn) casePrevBtn.addEventListener('click', () => { currentSlide = (currentSlide - 1 + totalSlides) % totalSlides; updateCarousel(); });
  if (caseNextBtn) caseNextBtn.addEventListener('click', () => { currentSlide = (currentSlide + 1) % totalSlides; updateCarousel(); });

  // 4. ALWAYS-PLAYING REELS (MUTED BY DEFAULT, AUDIO ON HOVER)
  const reelCards = Array.from(document.querySelectorAll('.reel-card[data-video-src]'));
  if (reelCards.length > 0) {
    const mountReelAutoplay = (card) => {
      if (card.dataset.reelMounted === '1') return;
      const src = card.getAttribute('data-video-src') || '';
      const wrap = card.querySelector('.reel-media-wrap');
      if (!src || !wrap) return;
      card.dataset.reelMounted = '1';

      const existingVid = wrap.querySelector('video');
      if (existingVid) {
        existingVid.muted = true;
        existingVid.loop = true;
        existingVid.playsInline = true;
        existingVid.play().catch(() => {});
        card.classList.add('has-autoplay');
        return;
      }

      if (src.startsWith('ig:') || src.startsWith('fb:')) {
        return;
      } else if (!src.endsWith('.jpg') && !src.endsWith('.png') && !src.endsWith('.webp')) {
        const ifr = document.createElement('iframe');
        ifr.dataset.reelYt = src;
        ifr.src = `https://www.youtube.com/embed/${src}?autoplay=1&mute=1&controls=0&cc_load_policy=0&loop=1&playlist=${src}&playsinline=1&enablejsapi=1&rel=0&iv_load_policy=3&modestbranding=1&fs=0&disablekb=1&origin=${encodeURIComponent(window.location.origin)}`;
        ifr.allow = 'autoplay; encrypted-media; picture-in-picture';
        ifr.tabIndex = -1;
        ifr.addEventListener('load', () => {
          const kick = () => {
            if (!ifr.contentWindow) return;
            ifr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: src }), '*');
            ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'mute', args: [] }), '*');
            ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'unloadModule', args: ['captions'] }), '*');
            ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'playVideo', args: [] }), '*');
          };
          kick();
          setTimeout(kick, 400);
        });
        wrap.appendChild(ifr);
        card.classList.add('has-autoplay');
      }
    };

    reelCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        mountReelAutoplay(card);
        const vid = card.querySelector('video');
        if (vid) {
          vid.muted = false;
          vid.play().catch(() => {});
        }
        const ytIfr = card.querySelector('iframe[data-reel-yt]');
        if (ytIfr && ytIfr.contentWindow) {
          ytIfr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'unMute', args: [] }), '*');
          ytIfr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [85] }), '*');
          ytIfr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'playVideo', args: [] }), '*');
        }
      });

      card.addEventListener('mouseleave', () => {
        const vid = card.querySelector('video');
        if (vid) vid.muted = true;
        const ytIfr = card.querySelector('iframe[data-reel-yt]');
        if (ytIfr && ytIfr.contentWindow) {
          ytIfr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'mute', args: [] }), '*');
        }
      });
    });

    if ('IntersectionObserver' in window) {
      const reelObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            mountReelAutoplay(entry.target);
            reelObs.unobserve(entry.target);
          }
        });
      }, { rootMargin: '120px 0px' });
      reelCards.forEach(c => reelObs.observe(c));
    } else {
      reelCards.forEach(mountReelAutoplay);
    }
  }

  // 5. UNIFIED SCREENING LIGHTBOX MODAL (YouTube + Instagram + Facebook + Local MP4)
  const modal = document.getElementById('videoModal');
  const modalBox = document.getElementById('videoModalBox');
  const modalTitle = document.getElementById('modalTitle');
  const modalNotes = document.getElementById('modalNotes');
  const modalIframe = document.getElementById('modalIframe');
  const modalVideo = document.getElementById('modalVideo');
  const modalImage = document.getElementById('modalImage');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  function openVideoModal(src, title, notes, isVertical = false) {
    if (!modal || !modalBox) return;

    modalTitle.textContent = title || 'PRODUCTION SCREENING';
    modalBox.classList.toggle('is-vertical', Boolean(isVertical));

    const isImg = src.endsWith('.jpg') || src.endsWith('.png') || src.endsWith('.webp');
    const isMp4 = src.endsWith('.mp4') || src.endsWith('.webm');
    const isIg = src.startsWith('ig:');
    const isFb = src.startsWith('fb:');

    let externalUrl = '';
    let externalLabel = '';

    if (modalIframe) { modalIframe.style.display = 'none'; modalIframe.src = ''; }
    if (modalVideo) { modalVideo.pause(); modalVideo.style.display = 'none'; modalVideo.src = ''; }
    if (modalImage) { modalImage.style.display = 'none'; modalImage.src = ''; }

    if (isImg && modalImage) {
      modalImage.src = src;
      modalImage.style.display = 'block';
    } else if (isMp4 && modalVideo) {
      modalVideo.src = src;
      modalVideo.style.display = 'block';
      modalVideo.play().catch(() => {});
    } else if (isIg && modalIframe) {
      const code = src.slice(3);
      externalUrl = `https://www.instagram.com/reel/${code}/`;
      externalLabel = 'Open on Instagram ↗';
      modalIframe.src = `https://www.instagram.com/p/${code}/embed/`;
      modalIframe.style.display = 'block';
    } else if (isFb && modalIframe) {
      const fid = src.slice(3);
      externalUrl = `https://www.facebook.com/reel/${fid}`;
      externalLabel = 'Open on Facebook ↗';
      modalIframe.src = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(externalUrl)}&show_text=false&autoplay=true`;
      modalIframe.style.display = 'block';
    } else if (modalIframe) {
      externalUrl = `https://www.youtube.com/watch?v=${src}`;
      externalLabel = 'Watch on YouTube ↗';
      modalIframe.src = `https://www.youtube-nocookie.com/embed/${src}?autoplay=1&rel=0&cc_load_policy=0`;
      modalIframe.style.display = 'block';
    }

    if (modalNotes) {
      modalNotes.textContent = notes || 'Edited & finished by Sarfaraz Hussain.';
      if (externalUrl) {
        const sep = document.createTextNode(' ');
        const a = document.createElement('a');
        a.href = externalUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = externalLabel;
        a.style.marginLeft = '10px';
        a.style.textDecoration = 'underline';
        a.style.fontFamily = 'var(--mono)';
        a.style.fontSize = '11px';
        modalNotes.appendChild(sep);
        modalNotes.appendChild(a);
      }
    }

    modal.classList.add('open');
  }
  window.openVideoModal = openVideoModal;

  function closeVideoModal() {
    if (!modal) return;
    modal.classList.remove('open');
    if (modalIframe) modalIframe.src = '';
    if (modalVideo) { modalVideo.pause(); modalVideo.src = ''; }
  }

  function bindVideoTriggers(root = document) {
    root.querySelectorAll('[data-video-src]').forEach(trigger => {
      if (trigger.dataset.boundVideo === '1') return;
      trigger.dataset.boundVideo = '1';
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        openVideoModal(
          trigger.getAttribute('data-video-src'),
          trigger.getAttribute('data-video-title'),
          trigger.getAttribute('data-video-notes'),
          trigger.getAttribute('data-video-aspect') === 'vertical'
        );
      });
    });
  }
  bindVideoTriggers();

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeVideoModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeVideoModal(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal && modal.classList.contains('open')) closeVideoModal(); });

  // 6. 28-FILM ARCHIVE RENDERER (For archive.html & work.html)
  const archiveLedger = document.getElementById('archiveLedgerTable');
  const archiveGrid = document.getElementById('archiveCardsGrid');
  const archiveSearch = document.getElementById('archiveSearchInput');
  const filterBtns = document.querySelectorAll('.filter-pill-btn[data-cat]');
  const viewLedgerBtn = document.getElementById('viewLedgerBtn');
  const viewCardsBtn = document.getElementById('viewCardsBtn');

  if (archiveLedger && archiveGrid && Array.isArray(window.ARCHIVE_PROJECTS)) {
    const counts = { all: window.ARCHIVE_PROJECTS.length };
    window.ARCHIVE_PROJECTS.forEach(p => { counts[p.cat] = (counts[p.cat] || 0) + 1; });
    filterBtns.forEach(btn => {
      const cat = btn.getAttribute('data-cat');
      if (cat && typeof counts[cat] === 'number') {
        btn.textContent = btn.textContent.replace(/\(\d+\)/, `(${counts[cat]})`);
      }
    });
    let activeCat = 'all';
    let query = '';
    let viewMode = 'ledger';

    function renderArchive() {
      const items = window.ARCHIVE_PROJECTS.filter(p => {
        const matchCat = activeCat === 'all' || p.cat === activeCat;
        const matchQ = !query || p.title.toLowerCase().includes(query) || p.channel.toLowerCase().includes(query) || p.format.toLowerCase().includes(query);
        return matchCat && matchQ;
      });

      if (items.length === 0) {
        const empty = `<p style="padding: 40px 0; text-align:center; color: var(--muted); font-family: var(--mono); font-size: 12px;">No productions match "${query}".</p>`;
        archiveLedger.innerHTML = empty;
        archiveGrid.innerHTML = empty;
        return;
      }

      archiveLedger.innerHTML = items.map(p => `
        <div class="ledger-row" data-vid="${p.id}">
          <div>
            <div class="ledger-client">${p.idx} &middot; ${p.channel}</div>
            <span class="ledger-pill">${p.format}</span>
          </div>
          <div>
            <div class="ledger-metric" style="font-size: 20px;">${p.telemetry.split('//')[0].trim()}</div>
            <div class="ledger-metric-sub">${p.cat.toUpperCase()}</div>
          </div>
          <div>
            <div style="font-size: 15px; font-weight: 500; color: var(--ink); margin-bottom: 4px;">${p.title}</div>
            <p class="ledger-summary" style="font-size: 13px;">${p.notes}</p>
          </div>
          <button type="button" class="ledger-action-btn"
                  data-video-src="${p.id}"
                  data-video-title="${p.idx} // ${p.title.replace(/"/g, '&quot;')}"
                  data-video-notes="${p.notes.replace(/"/g, '&quot;')}"
                  data-video-aspect="${p.aspect || 'horizontal'}">&#9654; Screen</button>
        </div>
      `).join('');

      archiveGrid.innerHTML = items.map(p => {
        const isYt = !p.id.includes(':') && !p.id.includes('/') && !p.id.includes('.');
        const w = p.aspect === 'vertical' ? 1080 : 1280;
        const h = p.aspect === 'vertical' ? 1920 : 720;
        const srcsetAttr = (isYt && p.thumb.startsWith('assets/'))
          ? `srcset="assets/thumbs/sm/${p.id}.jpg 360w, assets/thumbs/${p.id}.jpg 640w" sizes="(max-width: 600px) 92vw, 340px"`
          : '';
        return `
        <article class="still-card-clean"
                 data-video-src="${p.id}"
                 data-video-title="${p.idx} // ${p.title.replace(/"/g, '&quot;')}"
                 data-video-notes="${p.notes.replace(/"/g, '&quot;')}"
                 data-video-aspect="${p.aspect || 'horizontal'}">
          <div class="video-thumb-box" style="margin-bottom:0; border:none; border-radius:0; border-bottom: 1px solid var(--line);">
            <img src="${p.thumb}" ${srcsetAttr} width="${p.aspect === 'vertical' ? 1080 : 640}" height="${p.aspect === 'vertical' ? 1920 : 360}" alt="${p.title.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" />
            <div class="play-overlay"><span class="play-circle">&#9654;</span></div>
          </div>
          <div class="still-card-body">
            <div class="reel-meta">${p.idx} &middot; ${p.channel}</div>
            <h3 class="still-card-title">${p.title}</h3>
            <div class="card-stats-row"><span>${p.format}</span><span>&middot;</span><span>${p.telemetry}</span></div>
          </div>
        </article>
      `;
      }).join('');

      archiveLedger.style.display = viewMode === 'ledger' ? 'flex' : 'none';
      archiveGrid.style.display = viewMode === 'cards' ? 'grid' : 'none';
      bindVideoTriggers(archiveLedger);
      bindVideoTriggers(archiveGrid);
    }

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.toggle('active', b === btn));
        activeCat = btn.getAttribute('data-cat');
        renderArchive();
      });
    });

    if (archiveSearch) {
      archiveSearch.addEventListener('input', (e) => {
        query = e.target.value.toLowerCase().trim();
        renderArchive();
      });
    }

    if (viewLedgerBtn && viewCardsBtn) {
      viewLedgerBtn.addEventListener('click', () => {
        viewMode = 'ledger';
        viewLedgerBtn.classList.add('active');
        viewCardsBtn.classList.remove('active');
        renderArchive();
      });
      viewCardsBtn.addEventListener('click', () => {
        viewMode = 'cards';
        viewCardsBtn.classList.add('active');
        viewLedgerBtn.classList.remove('active');
        renderArchive();
      });
    }

    renderArchive();

    const urlParams = new URLSearchParams(window.location.search);
    const urlVideoId = urlParams.get('video');
    if (urlVideoId) {
      const matched = window.ARCHIVE_PROJECTS.find(p => p.id === urlVideoId);
      if (matched) {
        const row = archiveLedger.querySelector(`[data-vid="${urlVideoId}"]`);
        if (row) row.scrollIntoView({ behavior: 'smooth', block: 'center' });
        openVideoModal(
          matched.id,
          `${matched.idx} // ${matched.title}`,
          matched.notes,
          matched.aspect === 'vertical'
        );
      } else {
        const fallbackTitle = urlParams.get('title') || 'FILM-ARCHIVE // FEATURED REEL';
        openVideoModal(urlVideoId, fallbackTitle, '', false);
      }
    }
  }

  // 7. NLE CONSOLE INTERACTIVE ENGINE (For nle.html)
  const nleContainer = document.getElementById('nleTimelineTracks');
  const nleCaseBtns = document.querySelectorAll('.filter-pill-btn[data-case]');

  if (nleContainer && window.NLE_CASE_STUDIES) {
    function animateKpiValue(id, rawVal) {
      const el = document.getElementById(id);
      if (!el) return;
      const str = String(rawVal || '');
      const m = str.match(/^([^0-9.-]*)(-?\d+(?:\.\d+)?)(.*)$/);
      if (!m) { el.textContent = str; return; }
      const prefix = m[1];
      const target = parseFloat(m[2]);
      const decimals = (m[2].split('.')[1] || '').length;
      const suffix = m[3];
      cancelAnimationFrame(el._kpiRaf);
      const start = performance.now();
      const dur = 550;
      const step = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = (target * eased).toFixed(decimals);
        el.textContent = `${prefix}${val}${suffix}`;
        if (p < 1) el._kpiRaf = requestAnimationFrame(step);
        else el.textContent = str;
      };
      el._kpiRaf = requestAnimationFrame(step);
    }

    function renderNleCase(key) {
      const data = window.NLE_CASE_STUDIES[key] || window.NLE_CASE_STUDIES.tnc;
      const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

      setTxt('nleTitle', data.title);
      setTxt('nleNotes', data.notes);
      animateKpiValue('nleKpi1', data.kpi1); setTxt('nleKpi1Label', data.kpi1Label);
      animateKpiValue('nleKpi2', data.kpi2); setTxt('nleKpi2Label', data.kpi2Label);
      animateKpiValue('nleKpi3', data.kpi3); setTxt('nleKpi3Label', data.kpi3Label);
      animateKpiValue('nleKpi4', data.kpi4); setTxt('nleKpi4Label', data.kpi4Label);

      const tracksOrder = [
        ['V3 // GFX', 'v3'], ['V2 // B-ROLL', 'v2'], ['V1 // A-ROLL', 'v1'],
        ['A1 // DIALOGUE', 'a1'], ['A2 // FOLEY', 'a2'], ['A3 // SCORE', 'a3']
      ];

      nleContainer.innerHTML = tracksOrder.map(([label, k]) => `
        <div class="nle-track-row">
          <div class="nle-track-label">${label}</div>
          <div class="nle-clips-strip">
            ${(data.tracks[k] || []).map((c, idx) => `
              <button type="button" class="nle-clip-pill ${k === 'v1' && idx === 0 ? 'active' : ''}"
                      style="flex: ${c.flex || 1};"
                      data-track="${label}"
                      data-name="${c.name}"
                      data-inout="${c.inOut}"
                      data-trans="${c.trans}"
                      data-color="${c.color}"
                      data-notes="${c.notes}">
                ${c.name}
              </button>
            `).join('')}
          </div>
        </div>
      `).join('');

      function inspectClip(btn) {
        nleContainer.querySelectorAll('.nle-clip-pill').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        setTxt('hudTrackBadge', btn.getAttribute('data-track'));
        setTxt('hudClipName', btn.getAttribute('data-name'));
        setTxt('hudTimecodes', btn.getAttribute('data-inout'));
        setTxt('hudTransition', btn.getAttribute('data-trans'));
        setTxt('hudColor', btn.getAttribute('data-color'));
        setTxt('hudEditorialNotes', btn.getAttribute('data-notes'));
      }

      nleContainer.querySelectorAll('.nle-clip-pill').forEach(btn => {
        btn.addEventListener('click', () => inspectClip(btn));
      });

      const firstClip = nleContainer.querySelector('.nle-clip-pill.active') || nleContainer.querySelector('.nle-clip-pill');
      if (firstClip) inspectClip(firstClip);
    }

    nleCaseBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        nleCaseBtns.forEach(b => b.classList.toggle('active', b === btn));
        renderNleCase(btn.getAttribute('data-case'));
      });
    });

    renderNleCase('tnc');
  }

  // 8. COPY DIRECT EMAIL & BRIEF SUBMISSION
  const toast = document.getElementById('copyToast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2500);
  }

  document.querySelectorAll('.copy-email-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = 'hussainsheikhsarfaraz@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          showToast('Copied: hussainsheikhsarfaraz@gmail.com');
        }).catch(() => {
          window.location.href = `mailto:${email}`;
        });
      } else {
        window.location.href = `mailto:${email}`;
      }
    });
  });

  const briefForm = document.getElementById('commissionBriefForm');
  const discSelect = document.getElementById('commDiscipline');
  const customDiscWrap = document.getElementById('customDisciplineWrap');
  const customDiscInput = document.getElementById('customDiscipline');

  if (discSelect && customDiscWrap && customDiscInput) {
    discSelect.addEventListener('change', () => {
      const isOther = discSelect.value === 'Other';
      customDiscWrap.style.display = isOther ? 'block' : 'none';
      if (isOther) customDiscInput.focus();
    });
  }

  if (briefForm) {
    briefForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName')?.value.trim() || '';
      const email = document.getElementById('clientEmail')?.value.trim() || '';
      const channel = document.getElementById('channelRef')?.value.trim() || '';
      let disc = discSelect?.value || '';
      if (disc === 'Other' && customDiscInput?.value.trim()) {
        disc = `Other: ${customDiscInput.value.trim()}`;
      }
      const scope = document.getElementById('projectBrief')?.value.trim() || '';

      const subject = `Project Inquiry${disc ? ` (${disc})` : ''}${name ? ` — ${name}` : ''}`;
      const bodyParts = [];
      if (name) bodyParts.push(`Name & Role: ${name}`);
      if (email) bodyParts.push(`Reply Email: ${email}`);
      if (channel) bodyParts.push(`Channel / Reference: ${channel}`);
      if (disc) bodyParts.push(`Production Discipline: ${disc}`);
      if (scope) bodyParts.push(`\nScope, Volume & Timeline:\n${scope}`);

      const params = new URLSearchParams({
        view: 'cm',
        fs: '1',
        to: 'hussainsheikhsarfaraz@gmail.com',
        su: subject
      });
      if (bodyParts.length > 0) params.set('body', bodyParts.join('\n'));

      const gmailUrl = `https://mail.google.com/mail/?${params.toString()}`;
      showToast('Opening Gmail to hussainsheikhsarfaraz@gmail.com');
      const a = document.createElement('a');
      a.href = gmailUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  }

  // 9. RESILIENT YOUTUBE THUMBNAIL FALLBACK
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (img && img.tagName === 'IMG' && img.src.includes('maxresdefault.jpg') && !img.dataset.fallbackApplied) {
      img.dataset.fallbackApplied = '1';
      img.src = img.src.replace('maxresdefault.jpg', 'hqdefault.jpg');
    }
  }, true);

  // 10. VERTICAL RIGHT-RAIL SECTION NAVIGATOR SCROLL-SPY
  const railLinks = document.querySelectorAll('.vertical-rail-nav .rail-link[data-section]');
  if (railLinks.length > 0 && 'IntersectionObserver' in window) {
    const sectionMap = new Map();
    railLinks.forEach(link => {
      const id = link.getAttribute('data-section');
      const sec = document.getElementById(id);
      if (sec) sectionMap.set(id, sec);
    });

    const setActiveRail = (id) => {
      railLinks.forEach(l => l.classList.toggle('active', l.getAttribute('data-section') === id));
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveRail(entry.target.id);
      });
    }, { rootMargin: '-25% 0px -55% 0px', threshold: 0 });

    sectionMap.forEach(sec => observer.observe(sec));
  }

  // 9. 3D CIRCULAR-ARC HERO CAROUSEL
  const arcTrack = document.getElementById('heroArcTrack');
  if (arcTrack) {
    const ARC_ITEMS = [
      { id: 'OcDTy2_e9n0', thumb: 'assets/thumbs/OcDTy2_e9n0.jpg', yt: true, clipStart: 6, clipEnd: 96, title: 'Nvidia $20B Groq Deal', notes: 'Sam Wellalage (@samwellalage) — Cold-open thesis & schematics.' },
      { id: '0UyqNETNJaU', thumb: 'assets/thumbs/0UyqNETNJaU.jpg', yt: true, clipStart: 4, clipEnd: 94, title: 'Tom Brady $30M FTX', notes: 'Gabriel Jarrosson (@lobstercap) — Financial essay.' },
      { id: 'magJJsIALrg', thumb: 'assets/thumbs/magJJsIALrg.jpg', yt: true, clipStart: 8, clipEnd: 98, title: 'AI Bottleneck: Hammerspace', notes: 'Sam Wellalage (@samwellalage) — Molly Presley interview.' },
      { id: 'JPTWBRaNdR4', thumb: 'assets/thumbs/JPTWBRaNdR4.jpg', yt: true, clipStart: 5, clipEnd: 95, title: 'Will AI Kill SaaS? (YC)', notes: 'Gabriel Jarrosson (@lobstercap) — Dalton Caldwell YC analysis.' },
      { id: '4vWOjPGHUrE', thumb: 'assets/thumbs/4vWOjPGHUrE.jpg', yt: true, clipStart: 6, clipEnd: 96, title: 'Crusoe $30B AI Infra', notes: 'Gabriel Jarrosson (@lobstercap) — AI infrastructure essay.' }
    ];

    const startIdx = Math.floor(Math.random() * ARC_ITEMS.length);

    arcTrack.innerHTML = ARC_ITEMS.map((item, i) => {
      const cls = `hero-arc-card${item.aspect === 'vertical' ? ' is-vertical' : ''}${item.cropTight ? ' is-crop-tight' : ''}`;
      const href = `archive.html?video=${encodeURIComponent(item.id)}&title=${encodeURIComponent(item.title)}`;
      return `
      <div class="${cls}" data-arc-idx="${i}" data-video-src="${item.id}" data-video-title="${item.title}" data-video-notes="${item.notes}" data-video-aspect="${item.aspect || 'horizontal'}">
        <img src="${item.thumb}" alt="${item.title}" width="360" height="270" decoding="async" />
        <a class="hero-arc-link" href="${href}" aria-label="Open ${item.title} in Film-Archive"></a>
        <div class="hero-arc-meta">
          <span class="hero-arc-title">${item.title}</span>
          <button type="button" class="hero-arc-play" aria-label="Play or Pause ${item.title}" title="Play / Pause">&#10074;&#10074;</button>
        </div>
      </div>`;
    }).join('');

    const cards = Array.from(arcTrack.querySelectorAll('.hero-arc-card'));
    const N = cards.length;
    let target = startIdx;
    let current = startIdx;
    let lastCenterIdx = -1;
    let isDragging = false;
    let startX = 0;
    let dragStartTarget = 0;
    let moved = false;
    let lastDragEndedAt = 0;
    let introSpinning = true;
    let introSettling = false;

    function disableYtCaptions(iframe) {
      if (!iframe || !iframe.contentWindow) return;
      iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'unloadModule', args: ['captions'] }), '*');
      iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'unloadModule', args: ['cc'] }), '*');
      iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'setOption', args: ['captions', 'track', {}] }), '*');
    }

    function revealCard(card) {
      if (!card || card.dataset.userPaused === '1' || card.dataset.ytState !== '1') return;
      disableYtCaptions(card.querySelector('iframe[data-arc-yt]'));
      card.dataset.hasPlayed = '1';
      card.classList.add('is-playing');
      const playBtn = card.querySelector('.hero-arc-play');
      if (playBtn) playBtn.innerHTML = '&#10074;&#10074;';
      if (introSpinning) {
        introSpinning = false;
        introSettling = true;
        const cardIdx = Number(card.dataset.arcIdx);
        const k = Math.ceil((current - cardIdx) / N);
        target = cardIdx + k * N;
        setTimeout(() => { introSettling = false; }, 2000);
      }
    }

    function mountYtIframe(card, item) {
      if (!item.yt || card.querySelector('iframe[data-arc-yt]')) return;
      const baseStart = item.clipStart ?? 5;
      const clipEnd = item.clipEnd ?? (baseStart + 90);
      const randStart = item.aspect === 'vertical' ? baseStart : (baseStart + Math.floor(Math.random() * 35));
      const iframe = document.createElement('iframe');
      iframe.dataset.arcYt = item.id;
      iframe.src = `https://www.youtube.com/embed/${item.id}?autoplay=1&mute=1&controls=0&cc_load_policy=0&start=${randStart}&end=${clipEnd}&loop=1&playlist=${item.id}&playsinline=1&enablejsapi=1&rel=0&iv_load_policy=3&modestbranding=1&fs=0&disablekb=1&origin=${encodeURIComponent(window.location.origin)}`;
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
      iframe.tabIndex = -1;
      iframe.title = item.title;
      iframe.addEventListener('load', () => {
        card.dataset.loaded = '1';
        const kickPlay = () => {
          if (!iframe.contentWindow) return;
          iframe.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: item.id }), '*');
          iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'mute', args: [] }), '*');
          disableYtCaptions(iframe);
          iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'playVideo', args: [] }), '*');
        };
        kickPlay();
        setTimeout(kickPlay, 350);
        setTimeout(kickPlay, 900);
        setTimeout(() => disableYtCaptions(iframe), 1800);
      });
      card.insertBefore(iframe, card.querySelector('.hero-arc-meta'));
    }

    // Fast preload all 5 cards: center first (0ms), neighbors (90ms), outer pair (180ms)
    mountYtIframe(cards[startIdx], ARC_ITEMS[startIdx]);
    const leftIdx = (startIdx - 1 + N) % N;
    const rightIdx = (startIdx + 1) % N;
    setTimeout(() => {
      mountYtIframe(cards[rightIdx], ARC_ITEMS[rightIdx]);
      mountYtIframe(cards[leftIdx], ARC_ITEMS[leftIdx]);
    }, 90);
    setTimeout(() => {
      ARC_ITEMS.forEach((item, i) => {
        if (i !== startIdx && i !== leftIdx && i !== rightIdx) {
          mountYtIframe(cards[i], item);
        }
      });
    }, 180);

    window.addEventListener('message', (e) => {
      if (typeof e.data !== 'string' || !e.origin.includes('youtube.com')) return;
      try {
        const msg = JSON.parse(e.data);
        if (msg.event === 'onReady' || msg.event === 'onApiChange') {
          const card = cards.find(c => {
            const ifr = c.querySelector('iframe[data-arc-yt]');
            return ifr && ifr.contentWindow === e.source;
          });
          if (card) disableYtCaptions(card.querySelector('iframe[data-arc-yt]'));
        }
        if (msg.event === 'onStateChange' || (msg.info && typeof msg.info.playerState === 'number')) {
          const state = msg.event === 'onStateChange' ? msg.info : msg.info.playerState;
          const card = cards.find(c => {
            const ifr = c.querySelector('iframe[data-arc-yt]');
            return ifr && ifr.contentWindow === e.source;
          });
          if (!card) return;
          card.dataset.ytState = String(state);
          clearTimeout(card._revealTimer);
          if (state === 1 && card.dataset.userPaused !== '1') {
            disableYtCaptions(card.querySelector('iframe[data-arc-yt]'));
            // Wait until YouTube's top channel/title fade completes before showing video
            const waitMs = card.dataset.hasPlayed === '1' ? 1400 : 3800;
            card._revealTimer = setTimeout(() => revealCard(card), waitMs);
          } else {
            // Never display paused, buffering, cued, or ended YouTube UI overlays
            card.classList.remove('is-playing');
            if (card.dataset.userPaused !== '1' && (state === 2 || state === -1 || state === 5)) {
              const ifr = card.querySelector('iframe[data-arc-yt]');
              if (ifr && ifr.contentWindow) {
                ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'mute', args: [] }), '*');
                ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'playVideo', args: [] }), '*');
              }
            }
          }
        }
      } catch (_) {}
    });

    let isMuted = true;
    let userUnlockedAudio = false;
    let masterVol = 70;
    let arcInView = true;
    const muteBtn = document.getElementById('heroArcMute');
    const volSlider = document.getElementById('heroArcVol');
    const SVG_VOL_ON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>';
    const SVG_VOL_OFF = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';

    function updateMuteUI() {
      if (muteBtn) {
        muteBtn.innerHTML = isMuted ? SVG_VOL_OFF : SVG_VOL_ON;
        muteBtn.setAttribute('aria-pressed', String(!isMuted));
      }
    }
    updateMuteUI();

    function sendYtCmd(iframe, func, args = []) {
      if (!iframe || !iframe.contentWindow) return;
      iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
    }

    function fadeAudioIn(iframe, targetVol, durationMs = 1300) {
      if (!iframe) return;
      clearInterval(iframe._fadeTimer);
      sendYtCmd(iframe, 'setVolume', [0]);
      sendYtCmd(iframe, 'unMute');
      const startTime = performance.now();
      iframe._fadeTimer = setInterval(() => {
        const p = Math.min(1, (performance.now() - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - p, 3);
        sendYtCmd(iframe, 'setVolume', [Math.round(targetVol * eased)]);
        if (p >= 1) clearInterval(iframe._fadeTimer);
      }, 45);
    }

    function syncAudioToCenter(centerIdx, force = false) {
      if (!force && centerIdx === lastCenterIdx) return;
      lastCenterIdx = centerIdx;
      cards.forEach((card, i) => {
        const iframe = card.querySelector('iframe[data-arc-yt]');
        if (!iframe) return;
        if (card.dataset.userPaused !== '1' && card.dataset.ytState !== '1') {
          sendYtCmd(iframe, 'playVideo');
        }
        if (arcInView && i === centerIdx && !isMuted && masterVol > 0) {
          fadeAudioIn(iframe, masterVol);
        } else {
          clearInterval(iframe._fadeTimer);
          sendYtCmd(iframe, 'mute');
        }
      });
    }

    const arcStageEl = document.getElementById('heroArcStage');
    if (arcStageEl && 'IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        arcInView = entries[0].isIntersecting;
        syncAudioToCenter(lastCenterIdx, true);
      }, { threshold: 0.15 }).observe(arcStageEl);
    }

    document.addEventListener('pointerdown', (e) => {
      if (e.target && e.target.closest && e.target.closest('#heroArcMute')) return;
      if (!userUnlockedAudio) {
        userUnlockedAudio = true;
        if (masterVol > 0) {
          isMuted = false;
          updateMuteUI();
          if (arcInView) syncAudioToCenter(lastCenterIdx, true);
        }
      }
    }, { once: true });

    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        userUnlockedAudio = true;
        isMuted = !isMuted;
        updateMuteUI();
        syncAudioToCenter(lastCenterIdx, true);
      });
    }
    if (volSlider) {
      volSlider.addEventListener('input', (e) => {
        userUnlockedAudio = true;
        masterVol = Number(e.target.value);
        isMuted = masterVol === 0;
        updateMuteUI();
        syncAudioToCenter(lastCenterIdx, true);
      });
    }

    function layoutArc() {
      if (introSpinning && !isDragging) {
        target += 0.022;
      }
      const ease = introSpinning ? 0.12 : (introSettling ? 0.032 : 0.085);
      current += (target - current) * ease;
      const isMobile = window.innerWidth < 640;
      const radius = isMobile ? 220 : 480;
      const stepRad = ((isMobile ? 28 : 24) * Math.PI) / 180;
      const centerIdx = ((Math.round(current) % N) + N) % N;
      if (!introSpinning && !isDragging) syncAudioToCenter(centerIdx);

      cards.forEach((card, i) => {
        let delta = ((i - current) % N + N) % N;
        if (delta > N / 2) delta -= N;
        const theta = delta * stepRad;
        const x = Math.sin(theta) * radius;
        const z = (Math.cos(theta) - 1) * radius;
        const rotY = (-theta * 180) / Math.PI * 0.58;
        const scale = Math.max(0.68, 1 - Math.abs(delta) * 0.11);
        const opacity = Math.abs(delta) > 2.6 ? 0 : Math.max(0.16, 1 - Math.abs(delta) * 0.28);

        card.style.transform = `translate3d(${x.toFixed(1)}px, 0, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(Math.round(100 - Math.abs(delta) * 20));
        card.style.pointerEvents = opacity < 0.2 ? 'none' : 'auto';
      });

      requestAnimationFrame(layoutArc);
    }
    requestAnimationFrame(layoutArc);

    arcTrack.addEventListener('pointerdown', (e) => {
      if (e.target && e.target.closest && e.target.closest('.hero-arc-play')) return;
      introSpinning = false;
      isDragging = true;
      moved = false;
      startX = e.clientX;
      dragStartTarget = target;
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) moved = true;
      target = dragStartTarget - dx / 180;
    });

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      if (moved) lastDragEndedAt = performance.now();
      target = Math.round(target);
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    cards.forEach((card, i) => {
      const cardPlayBtn = card.querySelector('.hero-arc-play');
      if (cardPlayBtn) {
        cardPlayBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const iframe = card.querySelector('iframe[data-arc-yt]');
          const paused = card.dataset.userPaused === '1';
          clearTimeout(card._revealTimer);
          if (paused) {
            card.dataset.userPaused = '0';
            cardPlayBtn.innerHTML = '&#10074;&#10074;';
            if (iframe) sendYtCmd(iframe, 'playVideo');
          } else {
            card.dataset.userPaused = '1';
            card.classList.remove('is-playing');
            cardPlayBtn.innerHTML = '&#9654;';
            if (iframe) sendYtCmd(iframe, 'pauseVideo');
          }
        });
      }

      const arcLink = card.querySelector('.hero-arc-link');
      if (arcLink) {
        arcLink.addEventListener('click', (e) => {
          if (moved || performance.now() - lastDragEndedAt < 250) {
            e.preventDefault();
          }
        });
      }

      card.addEventListener('click', (e) => {
        if (e.target && e.target.closest && e.target.closest('.hero-arc-play')) return;
        if (e.target && e.target.closest && e.target.closest('.hero-arc-link')) {
          if (moved || performance.now() - lastDragEndedAt < 250) {
            e.preventDefault();
          }
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        if (moved || performance.now() - lastDragEndedAt < 250) return;
        window.location.href = `archive.html?video=${encodeURIComponent(ARC_ITEMS[i].id)}&title=${encodeURIComponent(ARC_ITEMS[i].title)}`;
      });
    });

    function advanceToNextReady(dir = 1) {
      for (let step = 1; step <= N; step++) {
        const cand = target + step * dir;
        const idx = ((cand % N) + N) % N;
        if (cards[idx].classList.contains('is-playing')) {
          target = cand;
          return;
        }
      }
    }

    const prevBtn = document.getElementById('heroArcPrev');
    const nextBtn = document.getElementById('heroArcNext');
    if (prevBtn) prevBtn.addEventListener('click', () => { target -= 1; });
    if (nextBtn) nextBtn.addEventListener('click', () => { target += 1; });

    let autoTimer = setInterval(() => {
      if (!introSpinning && !isDragging) advanceToNextReady(1);
    }, 4500);
    const stage = document.getElementById('heroArcStage');
    if (stage) {
      stage.addEventListener('mouseenter', () => clearInterval(autoTimer));
      stage.addEventListener('mouseleave', () => {
        clearInterval(autoTimer);
        autoTimer = setInterval(() => { if (!introSpinning && !isDragging) advanceToNextReady(1); }, 4500);
      });
    }
  }

  // 10. HANGING BEADED-CHAIN THEME SWITCH (Spring-Pendulum Physics)
  const ropeWrap = document.getElementById('ropeSwitchWrap');
  const ropePath = document.getElementById('ropePath');
  const ropeBeads = document.getElementById('ropeBeads');
  const ropeKnob = document.getElementById('ropeKnob');
  const ropeHit = document.getElementById('themeToggleBtn');
  if (ropeWrap && ropePath && ropeBeads && ropeKnob && ropeHit) {
    const anchorX = 36, anchorY = 0, restLen = 58;
    const BEAD_COUNT = 7;
    ropeBeads.innerHTML = Array.from({ length: BEAD_COUNT }, () => '<circle r="1.6" class="rope-bead" />').join('');
    const beadEls = Array.from(ropeBeads.querySelectorAll('circle'));

    let kx = anchorX, ky = anchorY + restLen;
    let vx = 0, vy = 0;
    let dragging = false;
    let toggledInDrag = false;
    let startY = 0;
    let lastToggleAt = 0;

    function toggleThemeNow() {
      const now = Date.now();
      if (now - lastToggleAt < 180) return;
      lastToggleAt = now;
      const nextDark = !document.body.classList.contains('theme-dark');
      applyTheme(nextDark);
      localStorage.setItem('sh_portfolio_theme', nextDark ? 'dark' : 'light');
    }

    function triggerSubtlePull() {
      ky = anchorY + restLen + 24;
      vy = -5.2;
      vx = (Math.random() > 0.5 ? 1 : -1) * 1.6;
      toggleThemeNow();
    }

    function stepRope() {
      if (!dragging) {
        const dx = kx - anchorX;
        const dy = ky - (anchorY + restLen);
        vx += (-0.14 * dx);
        vy += (-0.18 * dy);
        vx *= 0.88;
        vy *= 0.86;
        kx += vx;
        ky += vy;
      }
      const midX = (anchorX + kx) / 2 + (kx - anchorX) * 0.25;
      const midY = (anchorY + ky) / 2;
      ropePath.setAttribute('d', `M ${anchorX} ${anchorY} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${kx.toFixed(1)} ${ky.toFixed(1)}`);

      for (let i = 0; i < BEAD_COUNT; i++) {
        const t = (i + 1) / (BEAD_COUNT + 1);
        const omt = 1 - t;
        const bx = omt * omt * anchorX + 2 * omt * t * midX + t * t * kx;
        const by = omt * omt * anchorY + 2 * omt * t * midY + t * t * ky;
        beadEls[i].setAttribute('cx', bx.toFixed(1));
        beadEls[i].setAttribute('cy', by.toFixed(1));
      }

      const angle = Math.atan2(kx - anchorX, ky - anchorY) * (-180 / Math.PI) * 0.65;
      ropeKnob.setAttribute('transform', `translate(${kx.toFixed(1)}, ${ky.toFixed(1)}) rotate(${angle.toFixed(1)})`);
      requestAnimationFrame(stepRope);
    }
    requestAnimationFrame(stepRope);

    ropeHit.addEventListener('pointerdown', (e) => {
      dragging = true;
      toggledInDrag = false;
      startY = e.clientY;
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const rect = ropeWrap.getBoundingClientRect();
      kx = Math.max(10, Math.min(62, e.clientX - rect.left));
      ky = Math.max(anchorY + 36, Math.min(104, e.clientY - rect.top));
      if (!toggledInDrag && e.clientY - startY >= 12) {
        toggledInDrag = true;
        vx = 1.6;
        toggleThemeNow();
      }
    });

    const releaseRope = () => {
      if (!dragging) return;
      dragging = false;
      if (!toggledInDrag) {
        triggerSubtlePull();
      } else {
        vy = -4.5;
      }
    };
    window.addEventListener('pointerup', releaseRope);
    window.addEventListener('pointercancel', releaseRope);
    ropeHit.addEventListener('click', (e) => {
      if (e.detail === 0) triggerSubtlePull();
    });
  }

  // 11. GARGANTUA 4x4 BAYER ORDERED DITHER SIMULATION
  const ditherCanvas = document.getElementById('gargantuaDitherCanvas');
  if (ditherCanvas) {
    const ctx = ditherCanvas.getContext('2d');
    const BAYER = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5]
    ];
    let w = 220, h = 84, t = 0;

    function resizeDither() {
      const rect = ditherCanvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        w = Math.max(240, Math.round(rect.width / 2));
        h = Math.max(110, Math.round(rect.height / 2));
        ditherCanvas.width = w;
        ditherCanvas.height = h;
      }
    }
    resizeDither();
    window.addEventListener('resize', resizeDither);

    function renderDither() {
      const img = ctx.createImageData(w, h);
      const data = img.data;
      const cx = w * 0.74;
      const cy = h * 0.50;
      const bhR = h * 0.25;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const dx = x - cx;
          const dy = y - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const ang = Math.atan2(dy, dx);

          // Accretion disk (tilted ellipse) + gravitational lensing halo
          const diskY = dy * 3.4 - dx * 0.45;
          const diskDist = Math.sqrt(dx * dx + diskY * diskY);
          const swirl = Math.sin(ang * 3 - t * 2.2 + diskDist * 0.28) * 0.22 + 0.78;
          let lum = 0;

          if (dist < bhR * 0.92) {
            lum = 0.02; // Event horizon shadow
          } else {
            const halo = Math.exp(-Math.pow((dist - bhR * 1.12) / (bhR * 0.35), 2)) * 0.88;
            const disk = Math.exp(-Math.pow((diskDist - bhR * 1.85) / (bhR * 0.72), 2)) * swirl * 0.95;
            lum = Math.min(1, halo + disk);
          }

          // Orbiting planet silhouette on the left of Gargantua
          const px = w * 0.56 + Math.cos(t * 0.35) * 4;
          const py = h * 0.38 + Math.sin(t * 0.35) * 2;
          const pDist = Math.sqrt((x - px) ** 2 + (y - py) ** 2);
          if (pDist < h * 0.055) {
            lum = x < px ? 0.82 : 0.06;
          }

          // Left-side fade for crisp typography contrast
          const leftFade = Math.max(0, Math.min(1, (x - w * 0.22) / (w * 0.36)));
          lum *= leftFade;

          const threshold = (BAYER[y & 3][x & 3] + 0.5) / 16;
          const on = lum > threshold;
          const isDark = document.body.classList.contains('theme-dark');
          const idx = (y * w + x) * 4;
          if (isDark) {
            data[idx] = on ? 242 : 11;
            data[idx + 1] = on ? 239 : 11;
            data[idx + 2] = on ? 233 : 12;
          } else {
            data[idx] = on ? 19 : 255;
            data[idx + 1] = on ? 30 : 255;
            data[idx + 2] = on ? 39 : 255;
          }
          data[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      t += 0.028;
      requestAnimationFrame(renderDither);
    }
    requestAnimationFrame(renderDither);
  }
});

