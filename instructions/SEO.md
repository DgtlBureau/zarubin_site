# SEO thebrightbyte.com

Дата: 29.10.2026. Заменяет SEO-стратегию от 20.01.2026 (compliance) и план SEO/GEO от 22.09.2026. Данные: Google Search Console за 29.07–26.10.2026.

Это единственный SEO-документ проекта. Агенты, которые работают с метаданными, схемами и контентом, читают его и `.claude/product-marketing-context.md`.

## 1. Позиционирование

С 15.12.2026 по решению владельца главная продаёт две равные услуги: managed IT для малого и среднего бизнеса Irvine и Orange County и разработку на заказ. Спорт остаётся одной из отраслей и собственным продуктом Revanta.

Что это значит для поиска:

- Главная отвечает за запросы по названию компании и за широкие фразы «IT company Irvine», «IT and software company». Точные фразы услуг остаются у страниц услуг: managed IT services Orange County у `/managed-it`, managed IT services Irvine и IT support Irvine у `/managed-it/irvine`, custom software development Irvine у `/custom-software-development`. В title главной их не ставим.
- Title, description и описания в JSON-LD главной берутся из `pageMetadata.main`. Это же описание получают страницы без своих метаданных.
- Тексты главной лежат в `src/data/home.ts`, страница собрана из блоков `src/components/Services`.
- Спортивные запросы ведут на `/revanta` и статьи. За 17.06–13.12.2026 главная не получила в отчёте ни одного показа по спортивным запросам, поэтому смена темы главной их не задевает. Ссылки на `/revanta` в шапке, в футере и в блоке отраслей и ссылки на спортивные статьи в футере сохраняем.
- Regfo и fintech остаются в кейсах и статьях. Новых compliance-материалов не пишем.
- Один бренд продукта: Revanta, software by The BrightByte. Virazh, Tribune и BCT на сайте не упоминаются.
- Лента статей с главной убрана. Полный список статей обычными ссылками стоит внизу `/playbook` (`ArticleIndex`): пагинация там работает в браузере, и без этого списка у 50 с лишним статей нет ни одной внутренней ссылки. Не удалять.
- Часы работы убраны из JSON-LD, пока владелец их не подтвердит. Они должны совпадать с карточкой Google.

## 2. Где мы сейчас

| Метрика за 3 месяца | Значение |
|---|---|
| Клики / показы | 250 / 65 000, средняя позиция около 21 |
| Показы в день | 900 в августе, 500 в октябре |
| Главная | 45 кликов, 2 260 показов, позиция 11 |
| Бренд brightbyte | 21 клик, 422 показа, позиция 5,5 |
| Бренд revanta | 1 клик, 85 показов, позиция 6 |

Падение показов с августа идёт в основном по compliance-запросам, которые мы больше не развиваем. Это ожидаемо.

### Кластер sports CRM: главная возможность

Все запросы вида sports crm, crm for sports clubs, crm for sports teams, sports crm software, football club crm software ведут на статью The-best-CRM. По кластеру около 5 000 показов за квартал, позиции 9–15, кликов два. Продуктовая страница `/revanta/loyalty` по этим запросам почти не показывается: 14 показов за квартал.

Вывод: статья собирает спрос, продукт его не получает. Задача квартала перевести коммерческий интент на продуктовую страницу, а статью оставить на сравнительном интенте.

### Что ещё ранжируется по спорту

| Страница | Клики / показы | Позиция | Комментарий |
|---|---|---|---|
| interactive-platforms-and-fan-engagement | 14 / 5 542 | 36 | большой спрос по fan engagement platforms, нужна подтяжка |
| How_to_choose_a_CRM_for_a_sports_club | 7 / 5 093 | 29 | каннибализация с The-best-CRM по sports club crm |
| stadium-management-system | 4 / 2 068 | 44 | запрос stadium management app на позиции 19 |
| ai-transforming-real-time-coaching | 4 / 897 | 18 | ai sports coach на позиции 16 |
| How-AI-is-revolutionising-performance-in-sport | 5 / 875 | 41 | ai sports analytics, позиции 55–70 |
| loyalty-programmes-in-nhl-club-mobile-apps | 4 / 618 | 25 | единственная страница про лояльность, которую видит Google |

### Compliance-хвост, который остаётся

ai-audit-trail-architecture-compliance даёт 9 400 показов на позиции 7 и два клика, ai-coding-agents-soc2 3 200 показов и 12 кликов, All-fintech-is-about-c-sharp 25 кликов. Эти страницы не удаляем и не переписываем, они держат индекс. Ссылки на них с главной и из футера убраны.

## 3. Карта кластеров и страниц

Одна главная фраза на страницу. Коммерческий интент на продукт, информационный на статьи.

| Кластер | Главная фраза | Коммерческая страница | Информационные страницы |
|---|---|---|---|
| Sports CRM | sports crm software | `/revanta/loyalty` | The-best-CRM (сравнение 7 систем), How_to_choose_a_CRM (чек-лист), ai-sports-crm-decision-engine |
| Fan loyalty | fan loyalty program software | `/revanta/loyalty` | loyalty-programmes-in-nhl-club-mobile-apps, fan-data-analytics-sports-crm |
| Fan engagement | fan engagement platform for sports teams | `/revanta/loyalty` | interactive-platforms-and-fan-engagement, ai-fan-engagement-pro-sports |
| Ticketing | sports ticketing software, season ticket management | `/revanta/ticketing` | How_CRM_helps_increase_ticket, fan-app-game-day-load-vibe-coded-prototype |
| Facilities | ice rink management software, arena management software | `/revanta/ticketing` | stadium-management-system |
| Youth sports | youth sports registration software | `/revanta/sportschool` | youth_sports_trauma_article, organise_tournament_software |
| Club websites | sports club website builder | `/revanta/sites` | sports-club-website-disaster-court |
| Merch | team store software | `/revanta/ecom` | нет, низкий приоритет |
| AI in sport | ai sports analytics, ai sports coach | `/cases` | How-AI-is-revolutionising-performance-in-sport, ai-transforming-real-time-coaching, How-sports-analytics-works |
| Agency | sports software development company, fan app development | `/comparison`, `/cases` | кейсы Torpedo, Norilsk, FCDM, Stocks Soccer |

## 4. Метаданные

Правила для title и description:

- Title до 60 знаков, ключ в начале, бренд в конце через вертикальную черту.
- Description до 155 знаков, включает ключ и одну конкретику: цену, город, вид спорта, что делает продукт, с какого года работаем.
- На продуктовых страницах Revanta H1 равен категории плюс выгода, без слоганов.
- Статьи: title называет формат и год, если это сравнение или список: «Best CRM for Sports Clubs & Teams (2026): 7 Tools Compared».

Текущие title страниц сайта лежат в `src/utils/pageMetadata.ts`, страниц Revanta в `src/data/revanta/content.ts`.

## 5. Схемы

- Organization с `@id`, legalName The BrightByte Capital LLC, brand Revanta, knowsAbout: сначала ИТ-поддержка и разработка, затем спорт. Файл `src/utils/organizationSchema.ts`.
- ProfessionalService с каталогом услуг: managed IT с ценой, разработка на заказ, ИИ и автоматизация, софт для спортивных клубов. На главной ещё WebSite и FAQPage.
- Страницы Revanta: SoftwareApplication, FAQPage, BreadcrumbList, связаны с организацией через `isPartOf`.
- Кейсы: вид спорта в title, description и тегах.
- JobPosting: отрасль Sports Technology, Entertainment, Artificial Intelligence.

## 6. GEO: как нас цитируют ИИ-поисковики

Запросы длиной от десяти слов в GSC уже есть: «which companies provide the best crm tools for sports fan databases», «sports software rated highest for fan engagement and ticket sales management». Они ведут на The-best-CRM и на чек-лист, позиции 4–8.

Что держим:

- llms.txt со списком продуктов Revanta, фактами, ценовой моделью и блоком «чего не делаем».
- Сравнения с конкурентами сегмента на продуктовых страницах с датой «as of».
- robots пропускает OAI-SearchBot, PerplexityBot, Perplexity-User. Работает.
- IndexNow после деплоя. Работает в `nextjs.yml`.

Раз в месяц прогоняем 20 промптов в ChatGPT search, Perplexity и Google AI Mode и записываем, упомянута ли Revanta и какой URL.

## 7. План работ

### Ближайшие две недели

1. Пуш репозиционирования от 29.10 и проверка: главная, схемы, редиректы со старых URL SOC2-checker.
2. `/revanta/loyalty`: title «Sports CRM, Fan Loyalty & Ticketing Software | Revanta», H1 с фразой sports CRM, блок «Revanta vs FanMaker» с датой. Сейчас страница по кластеру не видна.
3. The-best-CRM: в первом экране ссылка на `/revanta/loyalty` с анкором «sports CRM software», раздел «EngageRM alternatives».
4. interactive-platforms-and-fan-engagement: обновить на 2026, добавить таблицу платформ, ссылку на продукт. 5 500 показов на позиции 36.
5. Снять каннибализацию sports club crm: How_to_choose_a_CRM остаётся чек-листом, из текста убрать абзацы, которые повторяют сравнение из The-best-CRM.

### Месяц

6. stadium-management-system: retitle «Stadium & Arena Management Software (2026)», ссылка на `/revanta/ticketing`.
7. Статьи по ИИ в спорте: три страницы с позициями 40–70 объединить в одну «AI in Sports Analytics and Coaching: What Clubs Use in 2026» с редиректами.
8. Кейсы: Torpedo, Norilsk, FCDM, Stocks Soccer проверить title и description на вид спорта и продукт.
9. Листинги Revanta: Capterra, GetApp, G2 в категориях Sports League Management, Club Management, Fan Engagement.

### Квартал

10. Сравнительные страницы `/revanta/vs/fanmaker`, `/revanta/vs/playmetrics`, `/revanta/vs/dash-platform`.
11. Alternative-страницы по автокомплиту: TeamSnap alternatives, SportsEngine alternatives.
12. Один американский или европейский пилот Revanta и кейс с цифрами. Пока все спортивные кейсы российские, для US-покупателя это слабое место.

## 8. Измерение

Ежемесячно в GSC:

- Фильтр Page contains `/revanta`: показы, клики, позиции по кластерам из раздела 3.
- Regex по запросам `crm|loyalty|ticket|fan|rink|arena|stadium|youth sports`: доля топ-10.
- Бренд-запросы brightbyte и revanta отдельно.
- GA4: событие `generate_lead` с полем product.

Цель на квартал: `/revanta/loyalty` в топ-10 по sports crm software, клики по спортивным кластерам выше compliance-хвоста.

## 9. Локальные услуги: Irvine и Orange County

Добавлено 14.12.2026. С 15.12.2026 эти две услуги стоят и на главной, см. раздел 1.

| Страница | Главная фраза | Дополнительные фразы |
|---|---|---|
| `/managed-it` | managed IT services Orange County | IT support Orange County, managed service provider Orange County |
| `/custom-software-development` | custom software development Irvine | software development company Orange County |

Title и H1 страниц услуг с 16.12.2026 пишем спокойно: одна поисковая фраза, без цены и без перечисления вариантов. Остальные формулировки стоят в тексте там, где они нужны по смыслу.

Правила кластера:

- Название, адрес и телефон берутся из `src/data/company.ts` и совпадают в футере, JSON-LD, `llms.txt` и карточках Google и Yelp. Тексты карточек лежат в `instructions/local-listings.md`.
- На сайте адрес пишется как «Irvine, CA, USA» без улицы. Улица указана только в Google Business Profile.
- Тексты страниц лежат в `src/data/services/`. Часы поддержки и время реакции в цифрах не подтверждены, вместо них в `managedItSla` стоит текст про SLA.
- Слово MSP в title и H1 не используем. Фраза managed service provider стоит в тексте и в FAQ.
- С 14.12.2026 у `/managed-it` есть пять страниц городов и три страницы отраслей, правила для них в разделе «Страницы городов и отраслей» ниже.
- Заявки с этих страниц приходят с пометкой Service и адресом страницы. События: `lead` и `phone-click` в Umami, `generate_lead` и `phone_click` в GA4.
- Компания на страницах описана как «based in Irvine» с «offices in Europe». Слово «office» про Irvine не используем: адрес жилой.
- Часы поддержки и время реакции в цифрах не заданы. По решению владельца от 14.12.2026 в блоке цены и в FAQ написано, что они закрепляются в service level agreement (SLA), который входит в договор.
- Кнопка «Free strategy session» убрана из шапки и мобильного меню всего сайта 14.12.2026: владелец считает, что она себя не оправдала.
- Состав «входит в цену» и «оплачивается отдельно» на `/managed-it` составлен по практике конкурентов и ждёт подтверждения владельца.
- Телефон в шапке показан на главной, на `/managed-it` и на вложенных страницах городов и отраслей.
- Медицинские и стоматологические офисы владелец решил не брать из-за регулирования. На страницах managed IT нет блока про HIPAA и нет обещаний по CMMC и ITAR.

### Конкуренты в выдаче, обзор 14.12.2026

Обзор сделан по общему веб-индексу, без блока карты Google. Позиции и трафик не измерялись, записано только то, какие сайты возвращались по запросам и что стоит на их страницах.

Managed IT, по убыванию приоритета:

| Конкурент | Что у него стоит | Где слабое место |
|---|---|---|
| BRITECITY (britecity.com) | Возвращался по большинству запросов. $157 за пользователя плюс плата за компьютер и ящик, минимум $2500 в месяц, телефон 949 в шапке, 9 отраслей и 10 городов | Офис из 10 человек платит от $250 за пользователя, цена из трёх частей, страница IT support Irvine короткая |
| AllSafe IT (allsafeit.com) | Держит «managed IT services Irvine» и «IT support Irvine», около 3000 слов | Нет офиса в Irvine, телефоны Лос-Анджелеса, своей цены нет, в форме 16 полей |
| CAL IT Group (calitgroup.com) | $179 за пользователя, минимум $4000, годовой договор, около 3500 слов | Офис в Huntington Beach, бесплатный номер 866 |
| TechHeights (techheights.com) | Офис в Irvine, $110 за устройство, годовой договор | Цена за устройство, безопасность оплачивается отдельно |
| Technijian (technijian.com) | Возвращался по запросам про HIPAA и стоматологии | 820 слов, цены нет, телефона в шапке нет |

Телефон в шапке стоит у 8 из 9 местных провайдеров, местный номер 949 или 714 у 4 из 9. Цену публикуют трое. В title повторяются «Managed IT Services Irvine, CA | Brand», «IT Support Irvine, CA | Brand» и цена («$157/user»). По запросам с «Orange County» выдачу занимают списки Clutch.

Заказная разработка, по убыванию приоритета:

| Конкурент | Что у него стоит | Где слабое место |
|---|---|---|
| Seamgen (seamgen.com) | Точное вхождение «Custom Software Development Orange County» в title и H1 | Около 660 слов, адрес в Сан-Диего, нет FAQ, процесса и цен |
| Swovo (бывший flatirons.com) | Возвращался по четырём запросам про Irvine, шаблонные страницы городов | Нет адреса и телефона в Irvine |
| Binary Studio (binary-studio.com) | Страница под Irvine, около 2700 слов | Удалённая команда, шаблонный текст |
| Vincit (vincit.com) | Мобильная разработка в Orange County, местный офис | Одна короткая страница, нет веба и ИИ |
| Idea Maker (ideamaker.agency) | Самая сильная страница, 4600 слов, адрес в Irvine, диапазоны бюджета | Ориентир по глубине, телефона в шапке нет |

Почти на каждой странице в выдаче есть сетка услуг, кейсы, FAQ, отрасли, отзывы с рейтингом Clutch, шаги процесса и стек. Диапазоны бюджета публикует один из восьми. Телефон в шапке у двух из восьми, местного нет ни у кого.

Каталоги по порядку: Clutch (базовый профиль бесплатный, он же попадает в The Manifest), затем DesignRush, затем GoodFirms и UpCity после проверки условий.

### Страницы городов и отраслей

Добавлено 14.12.2026. Восемь страниц под `/managed-it`, тексты в `src/data/services/managedItLocal.ts`, список адресов в `src/data/services/managedItLocalSlugs.ts`, шаблон в `src/components/Services/ManagedItLocalPage.tsx`, маршрут `app/managed-it/[slug]`. Новая страница добавляется в оба файла данных, иначе сборка остановится с ошибкой; в sitemap адреса попадают из списка.

| Страница | Главная фраза |
|---|---|
| `/managed-it/irvine` | managed IT services Irvine |
| `/managed-it/anaheim` | managed IT services Anaheim |
| `/managed-it/santa-ana` | IT support Santa Ana |
| `/managed-it/orange` | managed IT services city of Orange CA |
| `/managed-it/fullerton` | IT support Fullerton |
| `/managed-it/construction` | IT support for construction companies Orange County |
| `/managed-it/wholesale-logistics` | IT support for distributors Orange County |
| `/managed-it/manufacturing` | manufacturing IT support Orange County |

Правила:

- Пересечений «отрасль × город» нет. У конкурента BRITECITY такая страница закрыта `noindex`, а одинаковые страницы с подменой города Google относит к дорвеям.
- `/managed-it` отвечает за запросы про Orange County, `/managed-it/irvine` за запросы про Irvine. До 14.12.2026 обе роли были у основной страницы. Фразы «managed IT services Irvine» и «IT support Irvine» в title и H1 основной страницы не возвращать, иначе страницы спорят друг с другом.
- В шапку страницы не выносим. В меню остаётся одна ссылка на `/managed-it`, а оттуда ведёт блок «IT support by industry and by city». Каждая страница ссылается на `/managed-it` хлебными крошками и на три-четыре соседние страницы.
- У каждой страницы свои title, H1, description, вводный абзац, блоки и вопросы. Общими остаются только цена, шаги подключения и форма. Попарное сходство текстов проверяется перед выкладкой.
- Страница города прямо говорит «based in Irvine» и расстояние по дороге в милях. Времени в пути, офиса в городе, местных клиентов и времени реакции на страницах нет.
- На странице города Orange в title стоит «City of Orange», а в H1 и в первом абзаце «Orange, California», иначе запрос сливается с Orange County и страница спорит с `/managed-it` за запросы про округ.
- Название компании стоит в description и в первом предложении отраслевых страниц, а на страницах городов в ответах FAQ, чтобы ИИ-поисковик мог процитировать их без потери подлежащего.
- Состав работодателей с 10–99 сотрудниками в городах посчитан по Census ZIP Code Business Patterns за 2022 год. Районы городов взяты из статей Wikipedia, страницы города Orange про коридор Katella Avenue и бюджета города Irvine (Irvine Business Complex у аэропорта John Wayne, Irvine Spectrum на юге), расстояния из маршрутизатора OpenStreetMap.
- Названия программ (Procore, Sage 300, NetSuite, Epicor и другие) взяты со страниц конкурентов. Владелец не подтверждал, что команда работала с каждой из них, поэтому тексты обещают установку, доступы и связь с вендором, а настройку логики внутри программ не обещают.
- С 16.12.2026 у городов и отраслей один шаблон: фото со свободной лицензией и подписью автора, схема поддержки, калькулятор от $55 за человека рядом с формой, список «входит в цену» и «оплачивается отдельно», затем блоки страницы. Кнопка везде называется «Get an exact price». Фото лежат в `public/assets/images/cities` и `public/assets/images/industries`, автор и лицензия указаны в данных страницы.

Гипотезы, проверенные 14.12.2026 по общему веб-индексу (без выдачи Google и блока карты):

| Гипотеза | Итог |
|---|---|
| По запросам «IT support + город» выдачу занимают отдельные страницы города | Подтверждена для Anaheim, Santa Ana и Fullerton. Для Orange не подтверждена: там выдачу занимают списки Clutch |
| Страницы городов держат вне шапки, в хабе или футере | В основном подтверждена: в шапке города стоят у одного-двух из девяти провайдеров |
| По «Orange CA» выдача смешивается с Orange County | Подтверждена |
| В городе Orange почти нет провайдеров с офисом | В основном подтверждена, исключение Impact на The City Drive |
| Страницы в выдаче длиннее 800 слов | Подтверждена как тенденция: 17 из 24 длиннее 1000 слов, но попадаются и страницы на 570–850 |
| Отраслевые страницы пишут на уровне округа | Частично опровергнута: AdVran держит 53 адреса «отрасль × город», BRITECITY закрывает такие страницы от индексации |
| Страницы для производства сосредоточены на оборонных требованиях | Подтверждена: CMMC упомянут на шести из семи страниц |
| Отраслевые страницы стоят в выпадающем меню Industries | Подтверждена для девяти провайдеров. Мы меню не расширяем, ссылки на отрасли стоят на главной, в футере и на `/managed-it` |
| Собственную разработку почти никто из местных провайдеров не предлагает | Частично опровергнута: четверо из двадцати её упоминают, в Irvine это Technijian. Писать «единственные» нельзя |
| У оптовой торговли и логистики меньше отраслевых страниц, чем у строительства и производства | Подтверждена: 5 сайтов из 20 при 9 и 12 |

## 10. Открытые вопросы

- Модель цены Revanta для блока «How pricing works» и llms.txt.
- Где физически хостятся данные клиентов США.
- Адрес компании: в schema, футере и llms.txt с 14.12.2026 стоит Irvine, CA. В политике остаётся Wyoming LLC до перерегистрации компании. В маркетинговом контексте и LinkedIn до сих пор Raleigh.
