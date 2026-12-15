import { test, expect } from '../../fixtures/ads.fixture.js';
import { adData } from '../../helpers/advertisements.js';
import { CreatePage } from '../../pages/createPage.js';
import { LoginPage } from '../../pages/loginPage.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { ProfilePage } from '../../pages/profilePage.js';
import { AdPage } from '../../pages/adPage.js';

test('C1 Публикация через форму, поиск и просмотр объявления', async ({ authedPage, ads }) => {
  const form = new CreatePage(authedPage);
  const catalog = new CatalogPage(authedPage);
  const profile = new ProfilePage(authedPage);
  const details = new AdPage(authedPage);
  const data = adData();

  await form.open();
  await form.fill(data);
  await form.submit();
  await expect(form.form).toBeHidden();
  expect(ads.posts).toHaveLength(1);
  const id = await ads.posts[0];

  await catalog.openProfile();
  await expect(authedPage).toHaveURL('/my/profile');
  await profile.openMyAds();
  await expect(profile.adTitle(data.title)).toBeVisible();

  await catalog.open();
  await catalog.search(data.title);
  await expect(catalog.title(id)).toHaveText(data.title);
  await catalog.openAd(id);

  await expect(authedPage).toHaveURL(`/advertisements/${id}`);
  await expect(details.title).toHaveText(data.title);
  await expect(details.description).toHaveText(data.description);
  await expect(details.price).toHaveText(`${data.price.toLocaleString('ru-RU')} ₽`);
  await expect(details.quantity).toHaveText(`В наличии ${data.quantity} шт.`);
  await expect(details.photo).toBeVisible();
  await expect.poll(() => details.photo.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
});

test('C2 Пустая форма показывает три ошибки', async ({ authedPage, ads }) => {
  const form = new CreatePage(authedPage);
  await form.open();
  await form.submit();

  await expect(form.form).toBeVisible();
  for (const [field, message] of [
    ['title', 'Введите название объявления'],
    ['description', 'Добавьте описание'],
    ['photo', 'Загрузите хотя бы одну фотографию'],
  ]) {
    await expect(form.error(field)).toBeVisible();
    await expect(form.error(field)).toHaveText(message);
  }
  expect(ads.posts).toHaveLength(0);
});

test('C3 Гость попадает на страницу входа', async ({ page }) => {
  const login = new LoginPage(page);
  await new CreatePage(page).open();
  await expect(page).toHaveURL('/auth/login');
  await expect(login.heading).toBeVisible();
});

for (const { name, field, value, error } of [
  { name: 'C4 Цена выше лимита', field: 'price', value: 1000001, error: 'Цена не должна превышать 1 000 000 ₽' },
  { name: 'C5 Количество выше лимита', field: 'quantity', value: 101, error: 'Количество не должно превышать 100' },
]) {
  test(name, async ({ authedPage, ads }) => {
    const form = new CreatePage(authedPage);
    const data = { ...adData(), [field]: value };
    await form.open();
    await form.fill(data);
    await form.submit();

    await expect(form.error(field)).toBeVisible();
    await expect(form.error(field)).toHaveText(error);
    await expect(form.form).toBeVisible();
    await expect(form.title).toHaveValue(data.title);
    await expect(form.description).toHaveValue(data.description);
    await expect(form.price).toHaveValue(String(data.price));
    await expect(form.quantity).toHaveValue(String(data.quantity));
    await expect(form.preview).toBeVisible();
    expect(ads.posts).toHaveLength(0);
  });
}
