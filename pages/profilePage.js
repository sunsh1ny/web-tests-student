import { BasePage } from './basePage.js';

export class ProfilePage extends BasePage {
  constructor(page) {
    super(page);
    this.email = page.locator('span:text-is("Email:") + span');
    this.myAds = page.getByTestId('my-ads-link');
    this.titles = page.getByTestId('my-ad-card-title');
  }

  adTitle(title) {
    return this.titles.and(this.page.getByText(title, { exact: true }));
  }

  async openMyAds() {
    await this.myAds.click();
  }
}
