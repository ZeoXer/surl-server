import { registerAs } from '@nestjs/config';

export default registerAs('mongo', () => {
  const username = process.env.MONGODB_USERNAME || '';
  const password = process.env.MONGODB_PASSWORD || '';
  const host = process.env.MONGODB_HOST || '';
  const port = process.env.MONGODB_PORT || '';
  const uri = `mongodb://${username}:${password}@${host}:${port}`;
  return { uri, username, password, port };
});
