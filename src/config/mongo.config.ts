import { registerAs } from '@nestjs/config';

export default registerAs('mongo', () => {
  const username = process.env.MONGODB_USERNAME || 'user';
  const password = process.env.MONGODB_PASSWORD || 'password';
  const host = process.env.MONGODB_HOST || 'localhost';
  const port = process.env.MONGODB_PORT || '27017';
  const uri = `mongodb://${username}:${password}@${host}:${port}`;
  return { uri, username, password, port };
});
