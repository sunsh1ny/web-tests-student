import { BasePage } from './basePage.js';

export class RegistrationPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Регистрация', exact: true });
    const form = page.getByTestId('register-form');
    this.firstName = form.getByTestId('first-name-input');
    this.email = form.getByTestId('email-input');
    this.password = form.getByTestId('password-input');
    this.confirmPassword = form.getByTestId('confirm-password-input');
    this.submitButton = form.getByTestId('submit-button');
  }

  async register({ firstName, email, password }) {
    await this.firstName.fill(firstName);
    await this.email.fill(email);
    await this.password.fill(password);
    await this.confirmPassword.fill(password);
    await this.submitButton.click();
  }
}
