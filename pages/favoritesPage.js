import { CatalogPage } from './catalogPage.js';

export class FavoritesPage extends CatalogPage {
  constructor(page) {
    super(page);
    this.heading = page.getByTestId('favorites-title');
    this.empty = page.getByText('В избранном пока пусто', { exact: true });
    this.searchInput = page.getByTestId('favorites-search');
  }

  async open() {
    await super.open('/favorites');
  }

  async search(text) {
    await this.searchInput.fill(text);
  }

  async remove(id) {
    await this.heart(id).click();
  }
}
