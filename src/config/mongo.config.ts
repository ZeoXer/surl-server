import { registerAs } from '@nestjs/config';

export default registerAs('mongo', () => {
  const username = process.env.MONGODB_USERNAME || 'user';
  const password = process.env.MONGODB_PASSWORD || 'password';
  const host = process.env.MONGODB_HOST || 'localhost:27017';
  const dbName = process.env.MONGODB_DBNAME || 'surl';
  const uri = `mongodb://${host}/${dbName}`;
  return { uri, username, password, dbName };
});
