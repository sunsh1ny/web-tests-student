import { BasePage } from './basePage.js';

export class AdPage extends BasePage {
  constructor(page) {
    super(page);
    const details = page.getByTestId('ad-detail-page');
    this.title = details.getByTestId('ad-title');
    this.description = details.getByTestId('ad-description');
    this.price = details.getByTestId('ad-price');
    this.quantity = details.getByTestId('ad-quantity');
    this.photo = details.getByRole('img', { name: / - фото 1$/ });
  }
}
