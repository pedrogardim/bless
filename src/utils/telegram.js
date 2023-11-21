import TelegramBot from 'node-telegram-bot-api';

const token = process.env.TELEGRAM_TOKEN;
const chatId = process.env.TELEGRAM_CHATID;

const bot = new TelegramBot(token, { polling: false });

export const sendTelegramNotification = async message => {
  try {
    await bot.sendMessage(chatId, message);
  } catch (err) {
    console.error('Failed to send Telegram notification', err);
  }
};
