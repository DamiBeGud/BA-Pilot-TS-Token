import { timingSafeEqual } from 'node:crypto';
import express from 'express';

export function createApp(token: string) {
  if (!token) throw new Error('API_TOKEN is required');
  const expected = Buffer.from(`Bearer ${token}`);
  const app = express();
  app.disable('x-powered-by');
  app.get('/health/live', (_request, response) => response.json({ status: 'ok' }));
  app.get('/health/ready', (_request, response) => response.json({ status: 'ready' }));

  app.get('/badge/:label', (request, response) => {
    const supplied = Buffer.from(request.get('authorization') ?? '');
    if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
      return response.status(401).json({ error: 'unauthorized' });
    }
    const { label } = request.params;
    if (!/^[a-zA-Z][a-zA-Z0-9-]{1,23}$/.test(label)) {
      return response.status(400).json({ error: 'invalid_label' });
    }
    return response.json({ label: label.toUpperCase(), length: label.length });
  });

  return app;
}
