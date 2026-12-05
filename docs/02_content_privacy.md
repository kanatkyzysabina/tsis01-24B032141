# Content, privacy and ethics

Date: 2026-12-05. Working inventory before implementation. Student-provided facts are the starting source. Final wording, translations and visual permissions must be reviewed before publication.

## Three-language content inventory

| Section | English | Russian | Kazakh | Source |
|---|---|---|---|---|
| intro | Hi, I'm Sabina! Third-year Information Systems student; drawing, video editing, coding, design and game development. | Привет, я Сабина! Студентка третьего курса информационных систем; рисование, монтаж видео, программирование, дизайн и разработка игр. | Сәлем, мен Сабинамын! Ақпараттық жүйелер мамандығының үшінші курс студентімін; сурет салу, бейне монтаждау, бағдарламалау, дизайн және ойын жасау. | Student's introduction |
| education | Gymnasium No. 27, Almaty (graduated 2024); KBTU, Information Systems, SITE (2024–2028 expected). | Гимназия № 27, Алматы (выпуск 2024); КБТУ, информационные системы, SITE (2024–2028, ожидаемый выпуск). | Алматы, № 27 гимназия (2024 жылы бітірді); ҚБТУ, ақпараттық жүйелер, SITE (2024–2028, жоспарланған бітіру жылы). | Student's timeline |
| subjects | Completed: Linear Algebra for Engineers; Programming Principles I and II; Computer Architecture; Object-Oriented Programming and Design; Polygonal 3D Modeling with Blender I; IT Infrastructure and Computer Networks. Current: Unity Game Engine I. | Изученные дисциплины: линейная алгебра для инженеров; принципы программирования I и II; архитектура компьютерных систем; объектно-ориентированное программирование и дизайн; полигональное 3D-моделирование на Blender I; ИТ-инфраструктура и компьютерные сети. Сейчас: игровой движок Unity I. | Аяқталған пәндер: инженерлерге арналған сызықтық алгебра; бағдарламалау принциптері I және II; компьютерлік жүйелер архитектурасы; объектіге бағытталған бағдарламалау және дизайн; Blender I-де полигондық 3D модельдеу; АТ инфрақұрылымы және компьютерлік желілер. Қазір: Unity I ойын қозғалтқышы. | Student-supplied course list; no grades |
| projects | Little Witch Big Forest (in development), Ticket Booking System, OOP team project, selected Blender models. | Little Witch Big Forest (в разработке), Ticket Booking System, командный ООП-проект, модели Blender. | Little Witch Big Forest (әзірленуде), Ticket Booking System, объектіге бағытталған бағдарламалау бойынша топтық жоба, Blender модельдері. | Confirm contribution details and permissions |
| activities | Digital art, video editing, music, anime and manga (fantasy; Dungeon Meshi and Frieren), folk dance, SITE Senate Education Department, volunteering, Mastercard Data Quest 2026 participation. | Цифровое рисование, видеомонтаж, музыка, аниме и манга (фэнтези; Dungeon Meshi и Frieren), народные танцы, образовательный отдел сената SITE, волонтёрство, участие в Mastercard Data Quest 2026. | Цифрлық сурет салу, бейне монтаждау, музыка, аниме мен манга (фэнтези; Dungeon Meshi және Frieren), халық билері, SITE сенатының білім беру бөлімі, еріктілік, Mastercard Data Quest 2026-ға қатысу. | Student-reported experiences; no invented awards |
| plans | Improve résumé and GitHub portfolio, seek an internship, explore frontend and backend development and gain experience. | Улучшить резюме и портфолио GitHub, найти стажировку, изучать frontend- и backend-разработку и получить опыт. | Түйіндеме мен GitHub портфолиосын жақсарту, тағылымдама іздеу, frontend және backend әзірлеуді зерттеп, тәжірибе жинау. | Student's goals |
| contact | GitHub and LinkedIn professional profiles. | Профессиональные профили GitHub и LinkedIn. | GitHub және LinkedIn кәсіби профильдері. | Student-provided links; verify |
| privacy | Public portfolio, no login or personal data collection by the site. Language preference may be stored locally. | Публичное портфолио без входа и сбора персональных данных сайтом. Выбор языка может сохраняться локально. | Ашық портфолио, жүйеге кіру және сайттың жеке деректерді жинауы жоқ. Тіл таңдауы жергілікті түрде сақталуы мүмкін. | Draft; verify implementation |

## Classification and asset policy

- Public after review: public name; education timeline; selected coursework without grades; interests; truthful project and activity descriptions; plans and professional links.
- Omitted: grades, academic system screenshot, private documents, personal phone, home address, private Instagram, unapproved personal photos and credentials.
- Submission-only: student ID and group in required repository naming and metadata, not website content.
- Pending student approval: portraits, original art, Blender renders, project screenshots and university event photographs. Obtain permission for other people's information or images and team-owned material. Do not publish certificate documents. Screen photos for unnecessary metadata.
- Contact via public GitHub and LinkedIn only. Omit personal email and private Instagram.
- Record every incorporated photo, font, icon and reused component with source, owner and license in LICENSES.md. No third-party assets have been approved yet. Pinterest references are inspiration unless underlying rights are confirmed. The student supplied eight reference images (lined paper, gingham starburst, clipped pink paper, open journal, comic marks and two pink camera designs); these are not approved publication assets. Anime images, artwork and character illustrations require appropriate rights before use. Use original decorative motifs or properly licensed alternatives.

## Risk assessment

| Risk | Response |
|---|---|
| Oversharing | Review public content, file metadata and Git history. |
| Copyright | Verify permission; use student-owned or independently licensed assets. |
| False claims | Distinguish personal and collaborative contributions, participation and awards, current and completed subjects. |
| AI bias or misleading translations | Student reviews facts and all three languages; avoid exaggerated skill claims. |
| Account security | No authentication or secrets; keep hosting credentials private and verify HTTPS. |


## Implementation update (2026-12-05)

Complete localized strings, including navigation, titles, image alternatives and all essential section text, are maintained in src/js/translations.js. The project descriptions use facts in the two student-provided project READMEs: Ticket Booking System (UI/UX, React frontend, booking and admin interface, search, filters, favourites, EN/RU/KK) and University System (console Java; user package, localization, Javadoc, presentation and student-reported leadership). Do not copy full project READMEs into this public repository because they contain unrelated team details and test-system information.

The student supplied original drawings, portraits and model renders. See LICENSES.md for the per-file inventory. The group photographs are withheld until publication consent/rights are resolved. Third-party movie posters and team screenshots were not included in the first output. The student supplied two Blender 5.0.1 files; local Blender 4.3.2 could not open them, so the first version uses original model renders with view switches. No source .blend files are published.

The website uses only public GitHub and LinkedIn contact links. It does not include a phone, personal mailbox, grades, documents, home address, private social profile or student ID. Local storage is used solely for the language preference. The host and linked services have their own privacy practices.


## Iteration 2 update

Student confirmed additional favourite music artists (Mitski, Jack Stauber, Cocteau Twins and Komsomolsk), associated genres, Witch Hat Atelier and visual hobby details. Added translations for these updates and carousel controls. The album, anime, and dance reference images and game screenshots are pending permission/license review and are for local preview only. They must not be published until authorized or replaced. Dance photographs are labeled as inspiration, not as student performances. No group photographs from Mastercard Data Quest were added.
