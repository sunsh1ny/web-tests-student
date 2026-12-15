import { test as base } from '@playwright/test';
import { loadCredentials } from '../configs/environment.js';
import { applyAuthToLocalStorage, login } from '../helpers/auth.js';

export const test = base.extend({
  authedPage: async ({ page, request, baseURL }, use) => {
    const auth = await login(request, loadCredentials());
    await applyAuthToLocalStorage(page, baseURL, auth);
    await use(page);
  },
});

export { expect } from '@playwright/test';
