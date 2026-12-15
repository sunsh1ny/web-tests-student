import { BasePage } from './basePage.js';

export class LoginPopupPage extends BasePage {
  constructor(page) {
    super(page);
    const popup = page.getByTestId('login-modal');
    this.email = popup.getByTestId('email-input');
    this.emailError = popup.getByTestId('email-error');
    this.passwordError = popup.getByTestId('password-error');
    this.submitButton = popup.getByTestId('login-submit-button');
    this.registrationLink = popup.getByTestId('login-modal-register-link');
  }

  async fillEmail(email) {
    await this.email.fill(email);
  }

  async submit() {
    await this.submitButton.click();
  }

  async openRegistration() {
    await this.registrationLink.click();
  }
}
