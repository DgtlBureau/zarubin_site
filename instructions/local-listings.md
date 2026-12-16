# Карточки Google Business Profile и Yelp

Дата: 14.12.2026. Тексты для карточек, которые создаёт владелец. Название, адрес и телефон должны совпадать с сайтом буква в букву; на сайте они хранятся в `src/data/company.ts`.

## Общие данные

| Поле | Значение |
|---|---|
| Название | The BrightByte |
| Адрес | Irvine, CA 92618. Улицу владелец вводит в профиле сам; в репозитории её нет, потому что он публичный |
| Телефон | +1 (305) 528-2091 |
| Сайт | https://thebrightbyte.com/managed-it/irvine (страница города, где находится компания) |
| Email | access@thebrightbyte.com |
| Зона обслуживания | Irvine, Costa Mesa, Newport Beach, Tustin, Santa Ana, Anaheim, Orange, Fullerton, Orange County |
| Часы работы | нужно заполнить, на сайте пока не указаны |

На сайте улица не показана, только «Irvine, CA, USA» и индекс 92618 в разметке. Если адрес жилой и клиенты туда не приходят, правила Google требуют скрыть улицу в профиле и оставить зону обслуживания. Профиль с показанным жилым адресом Google может заблокировать при проверке.

Ссылка в карточке ведёт на `/managed-it/irvine`: это страница города, где находится компания.

## Google Business Profile

Основная категория: Computer support and services. Дополнительные: Software company, Computer consultant, Computer security service. Основная категория сильнее всего влияет на показ в блоке карты, поэтому она выбрана под ИТ-поддержку. Если в списке Google название отличается, берите ближайшее по смыслу.

Описание, до 750 знаков. Цену не пишем: правила Google просят не строить описание вокруг цен и акций.

> The BrightByte is an IT and software company based in Irvine, CA. We provide managed IT services and IT support to small and mid-sized businesses across Orange County: help desk, Microsoft 365 and Google Workspace, computers, cybersecurity and servers. Most requests are solved remotely, and we come to your office when the work has to be done on site. We also build custom software: CRM automation, customer reward programs, internal tools, web and mobile apps, integrations and AI features. Our team has developed software since 2018, so the company that runs your IT can also connect your CRM, accounting and website. Our IT support fits contractors, distributors, manufacturers and professional offices. Call us to set up a free 30-minute call.

Услуги для раздела Services:

- Managed IT services
- IT support and help desk
- Employee onboarding and offboarding
- Microsoft 365 and Google Workspace administration
- Email, domain and DNS management
- Computer and mobile device management
- Network and Wi-Fi setup
- Cybersecurity and endpoint protection
- Data backup and recovery
- Cloud and server management
- Business phone system (VoIP) support
- IT support for construction companies
- IT support for distributors and warehouses
- IT support for manufacturers
- System integrations and workflow automation
- Custom software development
- Web and mobile app development

## Yelp

Категории: IT Services & Computer Repair, Software Development.

Specialties:

> Managed IT services and IT support for small and mid-sized businesses in Irvine and Orange County: email and collaboration, accounts and access, computers, network and Wi-Fi, security, backups, cloud and servers, phone system. Custom software development: web and mobile apps, integrations between business systems and AI features. Managed IT starts at $55 per user per month.

History:

> The BrightByte has built custom software since 2018. We are based in Irvine and offer managed IT services alongside software development to Orange County businesses, so one team supports your systems and connects them.

## Что проверить после создания карточек

1. Название, адрес и телефон совпадают в Google, Yelp, футере сайта и JSON-LD.
2. В обеих карточках указан один и тот же сайт.
3. Первые отзывы стоит попросить у клиентов из США, с которыми уже работали.
