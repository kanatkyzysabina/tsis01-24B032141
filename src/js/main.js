(function () {
    const languageButtons = document.querySelectorAll('[data-lang]');
    const menuButton = document.querySelector('[data-testid="menu"]');
    const navigation = document.getElementById('navigation');
    let currentLanguage = 'en';

    function applyLanguage(language) {
        if (!Object.prototype.hasOwnProperty.call(translations, language)) {
            language = 'en';
        }
        currentLanguage = language;
        const strings = translations[language];
        document.documentElement.lang = language;
        document.title = strings['page.title'];
        document.querySelector('meta[name="description"]').content = strings['page.description'];
        document.querySelectorAll('[data-i18n]').forEach(element => {
            element.textContent = strings[element.dataset.i18n];
        });
        document.querySelectorAll('[data-alt]').forEach(image => {
            image.alt = strings[image.dataset.alt];
        });
        document.querySelectorAll('[data-aria]').forEach(element => {
            element.setAttribute('aria-label', strings[element.dataset.aria]);
        });
        languageButtons.forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.lang === language));
        });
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
        button.addEventListener('click', () => applyLanguage(button.dataset.lang));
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
            image.alt = translations[currentLanguage][button.dataset.altKey];
            button.parentElement.querySelectorAll('button').forEach(item => {
                item.setAttribute('aria-pressed', String(item === button));
            });
        });
    });

    try {
        applyLanguage(localStorage.getItem('preferredLanguage') || 'en');
    } catch {
        applyLanguage('en');
    }
})();
