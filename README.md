# UI-тесты TestBoard

Нужны Node.js 22.15+ и аккаунт [TestBoard](https://testboard.avito.com/auth/register).

Скопируйте `.env.example` в `.env`. Укажите почту и пароль в `E2E_USER_EMAIL` и `E2E_USER_PASSWORD`.

## Запуск из корня проекта

```sh
npm ci
npx playwright install chromium
npx playwright test
```

Тесты сами создают и удаляют объявления. Полный запуск включает регистрацию нового пользователя.

## Лабораторная, три прогона

```sh
npx playwright test tests/create tests/favorites --repeat-each=3
```

Отчёт за последний запуск - `npx playwright show-report`.
