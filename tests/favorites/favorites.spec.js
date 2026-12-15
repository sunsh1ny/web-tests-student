import { test, expect } from '../../fixtures/ads.fixture.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

async function expectFavorite(favorites, ad) {
  await expect(favorites.card(ad.id)).toBeVisible();
  await expect(favorites.title(ad.id)).toHaveText(ad.title);
  await expect(favorites.heart(ad.id)).toHaveAttribute('aria-pressed', 'true');
}

test('F1 У гостя нет избранных объявлений', async ({ page }) => {
  const favorites = new FavoritesPage(page);
  await favorites.open();

  await expect(favorites.heading).toBeVisible();
  await expect(favorites.heading).toHaveText('Избранное');
  await expect(favorites.empty).toBeVisible();
  await expect(favorites.cards).toHaveCount(0);
});

test('F2 Добавление в избранное из каталога', async ({ page, ads }) => {
  const ad = await ads.create();
  const catalog = new CatalogPage(page);
  const favorites = new FavoritesPage(page);
  await catalog.open();
  await catalog.addToFavorites(ad);

  await expect(catalog.heart(ad.id)).toHaveAttribute('aria-pressed', 'true');
  await favorites.open();
  await expectFavorite(favorites, ad);
});

test('F3 После обновления страницы объявление остаётся в избранном', async ({ page, ads }) => {
  const ad = await ads.create();
  const catalog = new CatalogPage(page);
  const favorites = new FavoritesPage(page);
  await catalog.open();
  await catalog.addToFavorites(ad);
  await favorites.open();
  await expectFavorite(favorites, ad);

  await page.reload();
  await expectFavorite(favorites, ad);
});

test('F4 Удаление из избранного снимает сердечко в каталоге', async ({ page, ads }) => {
  const ad = await ads.create();
  const catalog = new CatalogPage(page);
  const favorites = new FavoritesPage(page);
  await catalog.open();
  await catalog.addToFavorites(ad);
  await favorites.open();
  await favorites.remove(ad.id);

  await expect(favorites.empty).toBeVisible();
  await expect(favorites.cards).toHaveCount(0);
  await catalog.open();
  await catalog.search(ad.title);
  await expect(catalog.heart(ad.id)).toHaveAttribute('aria-pressed', 'false');
});

test('F5 После поиска без совпадений возвращаются обе карточки', async ({ page, ads }) => {
  const first = await ads.create();
  const second = await ads.create();
  const catalog = new CatalogPage(page);
  const favorites = new FavoritesPage(page);
  await catalog.open();
  await catalog.addToFavorites(first);
  await catalog.addToFavorites(second);
  await favorites.open();
  await expect(favorites.cards).toHaveCount(2);

  await favorites.search('dolor');
  await expect(favorites.empty).toBeVisible();
  await expect(favorites.cards).toHaveCount(0);

  await favorites.search('');
  await expect(favorites.cards).toHaveCount(2);
  await expectFavorite(favorites, first);
  await expectFavorite(favorites, second);
});
