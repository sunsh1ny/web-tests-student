import { test as base } from '@playwright/test';
import { loadCredentials } from '../configs/environment.js';
import { applyAuthToLocalStorage, login } from '../helpers/auth.js';

export const test = base.extend({
  seller: async ({ request }, use) => {
    await use(await login(request, loadCredentials()));
  },

  authedPage: async ({ page, seller, baseURL }, use) => {
    await applyAuthToLocalStorage(page, baseURL, seller);
    await use(page);
  },
});

export { expect } from '@playwright/test';
