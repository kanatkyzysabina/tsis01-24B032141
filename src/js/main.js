(function () {
    const languageButtons = document.querySelectorAll('[data-lang]');
    const menuButton = document.querySelector('[data-testid="menu"]');
    const navigation = document.getElementById('navigation');
    let currentLanguage = 'en';
    const themeButton = document.querySelector('[data-theme-toggle]');
    let theme = 'day';

    function applyTheme(value) {
        theme = value === 'night' ? 'night' : 'day';
        document.documentElement.dataset.theme = theme;
        themeButton.setAttribute('aria-pressed', String(theme === 'night'));
        themeButton.dataset.aria = theme === 'night' ? 'theme.day' : 'theme.night';
        themeButton.setAttribute('aria-label', translations[currentLanguage][themeButton.dataset.aria]);
        themeButton.querySelector('.theme-symbol').textContent = theme === 'night' ? '☀' : '☾';
        try { localStorage.setItem('preferredTheme', theme); } catch { /* Optional storage. */ }
    }

    try { applyTheme(localStorage.getItem('preferredTheme')); } catch { applyTheme('day'); }
    themeButton.addEventListener('click', () => applyTheme(theme === 'night' ? 'day' : 'night'));

    const artDialog = document.getElementById('art-viewer');
    const artButtons = [...document.querySelectorAll('[data-art-index]')];
    let artIndex = 0;
    let artTrigger = null;
    if (artDialog && artButtons.length) {
        const stage = artDialog.querySelector('.art-stage');
        const originalLink = artDialog.querySelector('.art-original');
        let artRequest = 0;
        const showArt = index => {
            artIndex = (index + artButtons.length) % artButtons.length;
            const request = ++artRequest;
            const button = artButtons[artIndex];
            const thumbnail = button.querySelector('img');
            const source = button.dataset.full || thumbnail.getAttribute('src');
            const decorate = (image, width, height) => {
                image.className = 'art-full';
                image.width = width;
                image.height = height;
                image.dataset.alt = thumbnail.dataset.alt;
                image.alt = translations[currentLanguage][image.dataset.alt] ?? thumbnail.alt;
                image.hidden = false;
                return image;
            };
            const preview = decorate(new Image(), thumbnail.width, thumbnail.height);
            preview.src = thumbnail.getAttribute('src');
            stage.replaceChildren(preview);
            originalLink.href = source;
            artDialog.querySelector('.art-dialog-count').textContent = (artIndex + 1) + ' / ' + artButtons.length;
            const original = decorate(new Image(), Number(button.dataset.fullWidth) || thumbnail.width, Number(button.dataset.fullHeight) || thumbnail.height);
            original.src = source;
            original.decode().then(() => {
                if (request !== artRequest || !artDialog.open) return;
                original.alt = translations[currentLanguage][original.dataset.alt] ?? thumbnail.alt;
                stage.replaceChildren(original);
            }).catch(() => { /* Keep the correct preview if the full image fails to load. */ });
        };
        artButtons.forEach(button => button.addEventListener('click', () => {
            artTrigger = button;
            showArt(Number(button.dataset.artIndex));
            artDialog.showModal();
            artDialog.querySelector('[data-art-close]').focus();
        }));
        artDialog.querySelector('[data-art-close]').addEventListener('click', () => artDialog.close());
        artDialog.querySelector('[data-art-prev]').addEventListener('click', () => showArt(artIndex - 1));
        artDialog.querySelector('[data-art-next]').addEventListener('click', () => showArt(artIndex + 1));
        artDialog.addEventListener('keydown', event => {
            if(event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault();
                showArt(artIndex + (event.key === 'ArrowRight' ? 1 : -1));
            }
        });
        artDialog.addEventListener('click', event => { if (event.target === artDialog) artDialog.close(); });
        artDialog.addEventListener('close', () => {
            ++artRequest;
            stage.replaceChildren();
            artTrigger?.focus();
        });
    }

    let pointerAnchor = null;
    let languageRestoreId = 0;

    function captureLanguagePosition() {
        const headerBottom = document.querySelector('.header').getBoundingClientRect().bottom;
        const sections = [...document.querySelectorAll('[data-section]')];
        const anchor = sections.find(section => {
            const rect = section.getBoundingClientRect();
            return rect.top <= headerBottom + 2 && rect.bottom > headerBottom + 2;
        }) || sections.find(section => section.getBoundingClientRect().bottom > headerBottom);
        return anchor ? { anchor, offset: headerBottom - anchor.getBoundingClientRect().top } : null;
    }

    function applyLanguage(language, preserveSection = false, savedPosition = null) {
        const position = preserveSection ? savedPosition || captureLanguagePosition() : null;
        const root = document.documentElement;
        const restoreId = ++languageRestoreId;
        if (position) {
            root.classList.add('language-switching');
            root.getBoundingClientRect();
        }
        if (!Object.prototype.hasOwnProperty.call(translations, language)) {
            language = 'en';
        }
        currentLanguage = language;
        const strings = { ...translations.en, ...translations[language] };
        document.documentElement.lang = language;
        document.title = strings['page.title'];
        document.querySelector('meta[name="description"]').content = strings['page.description'];
        document.querySelectorAll('[data-i18n]').forEach(element => {
            element.textContent = strings[element.dataset.i18n] ?? element.textContent;
        });
        document.querySelectorAll('[data-alt]').forEach(image => {
            image.alt = strings[image.dataset.alt] ?? image.alt;
        });
        document.querySelectorAll('[data-aria]').forEach(element => {
            element.setAttribute('aria-label', strings[element.dataset.aria] ?? element.getAttribute('aria-label') ?? '');
        });
        languageButtons.forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.lang === language));
        });
        if (position) {
            const restorePosition = () => {
                const rect = position.anchor.getBoundingClientRect();
                const headerBottom = document.querySelector('.header').getBoundingClientRect().bottom;
                const offset = Math.min(position.offset, Math.max(0, rect.height - 2));
                const target = Math.max(0, window.scrollY + rect.top + offset - headerBottom);
                if (Math.abs(window.scrollY - target) > 1) {
                    window.scrollTo({ top: target, behavior: 'instant' });
                }
            };
            restorePosition();
            window.requestAnimationFrame(() => {
                if (restoreId !== languageRestoreId) return;
                restorePosition();
                root.classList.remove('language-switching');
            });
        }
        try {
            localStorage.setItem('preferredLanguage', language);
        } catch {
            // Language switching still works if browser storage is disabled.
        }
    }

    function closeMenu() {
        menuButton.setAttribute('aria-expanded', 'false');
        navigation.classList.remove('is-open');
    }

    languageButtons.forEach(button => {
        button.addEventListener('pointerdown', () => {
            pointerAnchor = { button, position: captureLanguagePosition() };
        });
        button.addEventListener('pointercancel', () => { pointerAnchor = null; });
        button.addEventListener('click', event => {
            const saved = event?.detail > 0 && pointerAnchor?.button === button ? pointerAnchor.position : null;
            pointerAnchor = null;
            applyLanguage(button.dataset.lang, true, saved);
        });
    });

    menuButton.addEventListener('click', () => {
        const open = menuButton.getAttribute('aria-expanded') === 'true';
        menuButton.setAttribute('aria-expanded', String(!open));
        navigation.classList.toggle('is-open', !open);
    });

    navigation.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
            closeMenu();
            menuButton.focus();
        }
    });

    document.querySelectorAll('[data-switcher] button').forEach(button => {
        button.addEventListener('click', () => {
            const image = document.getElementById(button.dataset.target);
            image.src = button.dataset.image;
            image.dataset.alt = button.dataset.altKey;
            image.alt = translations[currentLanguage][button.dataset.altKey] ?? translations.en[button.dataset.altKey] ?? image.alt;
            button.parentElement.querySelectorAll('button').forEach(item => {
                item.setAttribute('aria-pressed', String(item === button));
            });
        });
    });


    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const carousel = document.querySelector('[data-carousel]');
    const slides = [...carousel.querySelectorAll('.game-slide')];
    const slideCount = carousel.querySelector('.slide-count');
    let activeSlide = 0;
    let slideshowPaused = false;
    let carouselVisible = !('IntersectionObserver' in window);
    let slideshowTimer;
    let remainingAutomaticSlides = Math.min(2, slides.length - 1);

    function showSlide(index) {
        activeSlide = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === activeSlide);
            slide.setAttribute('aria-hidden', String(i !== activeSlide));
        });
        slideCount.textContent = (activeSlide + 1) + ' / ' + slides.length;
    }

    function syncSlideshow() {
        window.clearInterval(slideshowTimer);
        if (!slideshowPaused && remainingAutomaticSlides > 0 && !motionPreference.matches && carouselVisible && !document.hidden) {
            slideshowTimer = window.setInterval(() => {
                showSlide(activeSlide + 1);
                remainingAutomaticSlides--;
                if (remainingAutomaticSlides === 0) syncSlideshow();
            }, 2100);
        }
    }

    // Manual navigation stops automatic changes, without a separate pause button.
    function manualSlide(direction) {
        slideshowPaused = true;
        syncSlideshow();
        showSlide(activeSlide + direction);
    }
    carousel.querySelector('[data-game-prev]').addEventListener('click', () => manualSlide(-1));
    carousel.querySelector('[data-game-next]').addEventListener('click', () => manualSlide(1));
    carousel.addEventListener('focusin', () => {
        slideshowPaused = true;
        syncSlideshow();
    });
    document.addEventListener('visibilitychange', syncSlideshow);

    if ('IntersectionObserver' in window) {
        const carouselObserver = new IntersectionObserver(entries => {
            carouselVisible = entries[0].isIntersecting;
            syncSlideshow();
        }, { threshold: 0.35 });
        carouselObserver.observe(carousel.querySelector('.game-slides'));
    }
    syncSlideshow();

    // Decorative items move in both directions; text cards stay stationary.
    const dancePaper = document.querySelector('.dance-paper');
    const danceButton = document.querySelector('[data-dance-play]');
    if (dancePaper && danceButton) {
        danceButton.addEventListener('click', () => {
            dancePaper.classList.remove('scroll-enter', 'dance-replay');
            void dancePaper.offsetWidth;
            dancePaper.classList.add('dance-replay');
        });
        dancePaper.addEventListener('animationend', event => {
            if (event.animationName === 'dancer-step') dancePaper.classList.remove('dance-replay');
        });
    }
    const decorativeSelector = '.camera-card, .portrait-mini, .hero-caption, .polaroid, ' +
        '.art-print, .editor-sticker, .album-sleeve, .book-notes li, .dance-paper, ' +
        '.scrap-deco:not(.tool-bubble)';
    const movingPieces = [...document.querySelectorAll(decorativeSelector)].map((element, index) => {
        element.classList.add('scroll-piece');
        return { element, direction: index % 2 ? -1 : 1, y: 0, near: !('IntersectionObserver' in window) };
    });
    const motionElements = [...document.querySelectorAll(decorativeSelector + ', .editing-timeline, .section-heading')];
    let motionFrame = null;
    if ('IntersectionObserver' in window) {
        const entryObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => entry.target.classList.toggle('scroll-enter', entry.isIntersecting));
        }, { threshold: 0.15 });
        motionElements.forEach(element => entryObserver.observe(element));
        const byElement = new Map(movingPieces.map(piece => [piece.element, piece]));
        const nearObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => { byElement.get(entry.target).near = entry.isIntersecting; });
            requestScrollMotion();
        }, { rootMargin: '160px 0px' });
        movingPieces.forEach(piece => nearObserver.observe(piece.element));
    } else {
        motionElements.forEach(element => element.classList.add('scroll-enter'));
    }

    function updateScrollMotion() {
        const root = document.documentElement;
        if (root.scrollHeight && root.style) {
            const scrollable = root.scrollHeight - window.innerHeight;
            root.style.setProperty('--reading-progress', String(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0));
        }
        motionFrame = null;
        const height = window.innerHeight;
        const mobile = window.innerWidth <= 600;
        const reduce = motionPreference.matches;
        // Read all positions before writing styles, avoiding repeated layout recalculation.
        const updates = movingPieces.filter(piece => reduce || piece.near).map(piece => {
            const rect = piece.element.getBoundingClientRect();
            const centre = rect.top + rect.height / 2 - piece.y;
            const progress = reduce ? 0 : Math.max(-1, Math.min(1, (height / 2 - centre) / (height / 2)));
            const decorative = piece.element.classList.contains('scrap-deco');
            const crowded = piece.element.matches('.album-sleeve, .art-print, .book-notes li, .dance-paper');
            const travel = mobile ? (crowded ? 5 : 10) : (crowded ? 9 : decorative ? 30 : 18);
            const y = Math.round(progress * travel * piece.direction);
            const x = Math.round(progress * (mobile ? 2 : crowded ? 2 : 6) * piece.direction);
            const angle = progress * (decorative ? 5 : crowded ? 1.5 : 2.5) * piece.direction;
            return { piece, y, x, angle };
        });
        updates.forEach(({ piece, y, x, angle }) => {
            piece.y = y;
            piece.element.style.setProperty('--scroll-y', y + 'px');
            piece.element.style.setProperty('--scroll-x', x + 'px');
            piece.element.style.setProperty('--scroll-angle', angle.toFixed(2) + 'deg');
        });
    }

    function requestScrollMotion() {
        if (motionFrame === null) motionFrame = window.requestAnimationFrame(updateScrollMotion);
    }
    window.addEventListener('scroll', requestScrollMotion, { passive: true });
    window.addEventListener('resize', requestScrollMotion);
    window.addEventListener('load', requestScrollMotion);
    motionPreference.addEventListener('change', requestScrollMotion);
    requestScrollMotion();

    const record = document.querySelector('.vinyl');
    const recordButton = document.querySelector('[data-record-toggle]');
    let recordPaused = motionPreference.matches;
    const sleeves = [...document.querySelectorAll('[data-record-index]')];
    const selectedArtist = document.querySelector('.record-current');
    sleeves.forEach(button => button.addEventListener('click', () => {
        sleeves.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
        record.dataset.sleeve = button.dataset.recordIndex;
        selectedArtist.textContent = button.dataset.artist;
    }));

    function setRecordPaused(paused) {
        recordPaused = paused;
        record.classList.toggle('is-paused', paused);
        recordButton.dataset.i18n = paused ? 'music.play' : 'music.pause';
        recordButton.textContent = translations[currentLanguage][recordButton.dataset.i18n] ?? translations.en[recordButton.dataset.i18n];
    }

    recordButton.addEventListener('click', () => setRecordPaused(!recordPaused));
    setRecordPaused(recordPaused);
    motionPreference.addEventListener('change', event => {
        syncSlideshow();
        if (event.matches) {
            setRecordPaused(true);
        }
    });

    try {
        applyLanguage(localStorage.getItem('preferredLanguage') || 'en');
    } catch {
        applyLanguage('en');
    }
    languageButtons.forEach(button => button.addEventListener('click', requestScrollMotion));
})();
