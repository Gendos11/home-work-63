# Express Homework: Favicon, Cookies, JWT

Проєкт на `Node.js + Express.js`, який демонструє:
- роботу зі статичними файлами (favicon);
- збереження налаштувань користувача через cookies;
- JWT-автентифікацію із захищеними маршрутами.

## Вимоги
- Node.js 18+
- npm 9+

## Встановлення і запуск

```bash
npm install
npm run dev
```

Або звичайний запуск:

```bash
npm start
```

Сервер стартує на `http://localhost:3000` (або порт із `PORT`).

## Конфігурація

Опціонально можна задати змінні середовища:
- `PORT` - порт сервера;
- `JWT_SECRET` - секрет для підпису JWT (у продакшені обов'язково змінити);
- `NODE_ENV=production` - щоб cookie токена ставився з `secure: true`.

## Статичні файли і favicon

- `public/favicon.ico` віддається через `express.static(...)`.
- Усі HTML-шаблони містять тег:

```html
<link rel="icon" href="/favicon.ico">
```

Реалізовано для:
- `views/pug/index.pug`
- `views/ejs/index.ejs`

## Маршрути

### Сторінки
- `GET /` - PUG-сторінка, показує поточну тему з cookies.
- `GET /ejs` - EJS-сторінка, показує поточну тему з cookies.
- `GET /protected` - захищений маршрут (потрібен валідний JWT).

### Cookies (тема)
- `GET /theme` - повертає активну тему (`theme` cookie, за замовчуванням `light`).
- `POST /theme` - зберігає тему в cookie.

Тіло запиту:

```json
{
  "theme": "light"
}
```

Дозволені значення: `light`, `dark`.

### JWT Auth
- `POST /auth/register` - реєстрація користувача і видача JWT.
- `POST /auth/login` - вхід і видача JWT.
- `POST /auth/logout` - видалення cookie з токеном.
- `GET /auth/me` - повертає payload поточного JWT (захищений маршрут).

Тіло для `register`/`login`:

```json
{
  "username": "alice",
  "password": "123456"
}
```

### Як передається токен

Після `register`/`login` сервер:
- генерує JWT (`expiresIn: 1h`);
- зберігає його в cookie `token` з `httpOnly: true`.

Middleware авторизації читає токен:
- спочатку з cookie `token`;
- або з заголовка `Authorization: Bearer <token>`.

## Приклади запитів (curl)

Реєстрація:

```bash
curl -i -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"123456"}'
```

Збереження теми:

```bash
curl -i -X POST http://localhost:3000/theme \
  -H "Content-Type: application/json" \
  -d '{"theme":"dark"}'
```

Перевірка захищеного маршруту:

```bash
curl -i http://localhost:3000/protected
```

## Структура проєкту

- `server.js` - ініціалізація Express, middleware, роутери.
- `routes/pages.js` - PUG/EJS сторінки + захищений маршрут.
- `routes/theme.js` - робота з cookie для теми.
- `routes/auth.js` - реєстрація/вхід/вихід + JWT.
- `middleware/auth.js` - перевірка JWT.
- `views/pug/index.pug` - PUG шаблон з favicon.
- `views/ejs/index.ejs` - EJS шаблон з favicon.
- `public/favicon.ico` - favicon.

## Важливо

Для простоти в цьому навчальному прикладі користувачі зберігаються у пам'яті процесу (`Map`), а пароль не хешується. Для реального продакшену потрібні БД і хешування (наприклад, `bcrypt`).
