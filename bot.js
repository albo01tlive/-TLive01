import { Telegraf } from "telegraf";

// Создаём экземпляр бота с токеном из переменных окружения
const bot = new Telegraf(process.env.BOT_TOKEN);

// Обработчик команды /start
bot.start((ctx) => {
  ctx.reply(
    "Добро пожаловать! 🚀",
    {
      reply_markup: {
        inline_keyboard: [
          [{ text: "Открыть Tlive", url: process.env.PUBLIC_DOMAIN }]
        ]
      }
    }
  );
});

// Другие обработчики можно добавить здесь
// Например, обработка донатов или кнопок

// Экспорт API для Vercel
export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      await bot.handleUpdate(req.body);
      res.status(200).send("OK");
    } catch (error) {
      console.error("Ошибка обработки обновления:", error);
      res.status(500).send("Error handling update");
    }
  } else {
    res.status(200).send("Bot API is running");
  }
}
