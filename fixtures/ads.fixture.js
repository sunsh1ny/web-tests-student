import { test as base } from './auth.fixture.js';
import { adData, createAd, deleteAd, isCreateRequest } from '../helpers/advertisements.js';

export const test = base.extend({
  ads: async ({ page, request, seller }, use) => {
    const ids = [];
    const posts = [];
    const errors = [];

    async function create() {
      const data = adData();
      const { id } = await createAd(request, seller, data);
      ids.push(id);
      return { ...data, id };
    }

    async function rememberPost(req) {
      const response = await req.response();
      if (!response?.ok()) throw new Error(`Публикация: HTTP ${response?.status()}`);
      const { id } = await response.json();
      ids.push(id);
      return id;
    }

    function onRequest(req) {
      if (isCreateRequest(req)) {
        posts.push(rememberPost(req).catch(error => { errors.push(error); }));
      }
    }

    page.on('request', onRequest);
    try {
      await use({ create, posts });
    } finally {
      page.off('request', onRequest);
      await Promise.all(posts);
      for (const id of ids) {
        try {
          await deleteAd(request, seller, id);
        } catch (error) {
          errors.push(error);
        }
      }
      if (errors.length) throw new AggregateError(errors, errors.map(e => e.message).join('\n'));
    }
  },
});

export { expect } from '@playwright/test';
