import { Bot, InlineKeyboard } from "grammy";

const TOKEN = "9233366195:AAFM4SOwk6EC54S33RId3OqSgXI-X4cwxqY";

const bot = new Bot(TOKEN);

const phrases = [
    "🔮 Я наблюдаю за вами...",
    "Интересно, что произойдёт дальше?",
    "Время пришло.",
    "Не стоит недооценивать случайность.",
    "Я уже всё понял.",
    "Продолжайте, я слушаю.",
    "Судьба любит неожиданности.",
    "Каждый выбор имеет последствия."
];

const usedButtons = new Set();

bot.command("start", async (ctx) => {
    await ctx.reply("Привет! Я Хико 🔮\nИспользуй /phrase.");
});

bot.command("phrase", async (ctx) => {
    const keyboard = new InlineKeyboard()
        .text("🎲 Получить реплику", "get_phrase");

    await ctx.reply(
        "🔮 ХИКО\n\nНажмите кнопку, чтобы получить случайную реплику.",
        { reply_markup: keyboard }
    );
});

bot.callbackQuery("get_phrase", async (ctx) => {
    const message = ctx.callbackQuery.message;

    if (!message) return ctx.answerCallbackQuery();

    const id = ${message.chat.id}_${message.message_id};

    if (usedButtons.has(id)) {
        return ctx.answerCallbackQuery({
            text: "Кнопка уже использована!"
        });
    }

    usedButtons.add(id);

    await ctx.answerCallbackQuery();
    await ctx.editMessageReplyMarkup({
        reply_markup: { inline_keyboard: [] }
    });

    const phrase = phrases[
        Math.floor(Math.random() * phrases.length)
    ];

    await ctx.reply(phrase);
});

bot.catch((err) => console.error(err));

bot.start();
console.log("Хико запущен!");
