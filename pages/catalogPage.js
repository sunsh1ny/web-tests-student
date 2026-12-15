import { MainPage } from './mainPage.js';

export class CatalogPage extends MainPage {
  constructor(page) {
    super(page);
    this.cards = page.getByTestId('advertisement-card');
    this.searchInput = page.getByTestId('search-input');
  }

  card(id) {
    return this.cards.filter({ has: this.page.locator(`a[href="/advertisements/${id}"]`) });
  }

  title(id) {
    return this.card(id).getByTestId('ad-card-title');
  }

  heart(id) {
    return this.card(id).getByTestId('favorite-button');
  }

  async search(title) {
    const results = this.page.waitForResponse(response => {
      const url = new URL(response.url());
      return url.pathname === '/api/v1/advertisements' && url.searchParams.get('search') === title;
    });
    await this.searchInput.fill(title);
    await results;
  }

  async addToFavorites(ad) {
    await this.search(ad.title);
    await this.heart(ad.id).click();
  }

  async openAd(id) {
    await this.title(id).click();
  }
}
