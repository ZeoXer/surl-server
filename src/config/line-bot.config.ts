import { registerAs } from '@nestjs/config';

export default registerAs('line-bot', () => {
  const channelSecret = process.env.LINE_BOT_CHANNEL_SECRET || '';
  const channelAccessToken = process.env.LINE_BOT_CHANNEL_ACCESS_TOKEN || '';
  return { channelSecret, channelAccessToken };
});
