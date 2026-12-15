import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const endpoint = '/api/v1/advertisement';
export const photo = fileURLToPath(new URL('../assets/test-photo.png', import.meta.url));

export function adData() {
  return {
    title: `Lorem ipsum ${randomUUID().slice(0, 8)}`,
    description: 'Lorem ipsum dolor sit amet.',
    price: 1234,
    quantity: 2,
  };
}

export function isCreateRequest(request) {
  return request.method() === 'POST' && new URL(request.url()).pathname === endpoint;
}

export async function createAd(request, seller, data) {
  const response = await request.post(endpoint, {
    headers: { Authorization: `Bearer ${seller.token}` },
    multipart: {
      ...data,
      photos: { name: 'test-photo.png', mimeType: 'image/png', buffer: await readFile(photo) },
    },
  });
  if (!response.ok()) throw new Error(`Создание объявления: HTTP ${response.status()}`);
  return response.json();
}

export async function deleteAd(request, seller, id) {
  if (!id || !seller.user.id) throw new Error('Для удаления нужны ID объявления и продавца');
  const options = {
    headers: { Authorization: `Bearer ${seller.token}` },
    params: { id },
  };
  const response = await request.get(endpoint, options);
  if (!response.ok()) throw new Error(`Чтение объявления ${id}: HTTP ${response.status()}`);
  const ad = await response.json();
  if (ad.id !== id || ad.user_id !== seller.user.id) {
    throw new Error(`Удаление отменено: не совпал ID или владелец объявления ${id}`);
  }
  const result = await request.delete(endpoint, options);
  if (!result.ok()) throw new Error(`Удаление объявления ${id}: HTTP ${result.status()}`);
}
