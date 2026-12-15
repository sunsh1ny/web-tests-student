import { randomUUID } from 'node:crypto';
import { test, expect } from '../../fixtures/auth.fixture.js';
import { loadCredentials } from '../../configs/environment.js';
import { studentEmail } from '../../helpers/studentEmail.js';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { ProfilePage } from '../../pages/profilePage.js';
import { RegistrationPage } from '../../pages/registrationPage.js';

test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
  const main = new MainPage(page);
  const popup = new LoginPopupPage(page);
  await main.open();
  await main.openLogin();

  await popup.submit();

  await expect(popup.emailError).toHaveText('Email обязателен');
  await expect(popup.passwordError).toHaveText('Пароль обязателен');
});

test('вход через API показывает email учебного аккаунта в профиле', async ({ authedPage }) => {
  const main = new MainPage(authedPage);
  const profile = new ProfilePage(authedPage);
  const { email } = loadCredentials();
  await main.open();

  await main.openProfile();

  await expect(authedPage).toHaveURL('/my/profile');
  await expect(profile.email).toBeVisible();
  await expect(profile.email).toHaveText(email);
});

test('ввод email, переход к регистрации и проверка нового профиля', async ({ page }) => {
  const main = new MainPage(page);
  const popup = new LoginPopupPage(page);
  const registration = new RegistrationPage(page);
  const profile = new ProfilePage(page);
  const email = studentEmail();
  const password = `Qa1!${randomUUID()}`;
  await main.open();
  await main.openLogin();

  await test.step('Ввод email в форме входа', async () => {
    await popup.fillEmail(email);
    await expect(popup.email).toHaveValue(email);
  });

  await test.step('Переход к форме регистрации', async () => {
    await popup.openRegistration();
    await expect(page).toHaveURL('/auth/register');
    await expect(registration.heading).toBeVisible();
  });

  await test.step('Регистрация и проверка email в профиле', async () => {
    await registration.register({ firstName: 'Студент', email, password });
    await main.openProfile();
    await expect(page).toHaveURL('/my/profile');
    await expect(profile.email).toBeVisible();
    await expect(profile.email).toHaveText(email);
  });
});
