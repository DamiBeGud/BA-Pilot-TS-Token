import { createApp } from './app.js';

const port = Number(process.env.PORT ?? '3215');
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be a valid listener port');
}
if (!process.env.API_TOKEN) throw new Error('API_TOKEN is required');
const server = createApp(process.env.API_TOKEN).listen(port, '0.0.0.0');
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => server.close());
}
