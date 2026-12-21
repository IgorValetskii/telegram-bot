import {Hono} from "hono";
import {WEBHOOK_SECRET} from "../config.mjs";
import {convertCurrencyUseCase} from "../application/convertCurrencyUseCase.mjs";
import {startGreetingUseCase} from "../application/startGreetingUseCase.mjs";
import {unrecognizedMessageUseCase} from "../application/unrecognizedMessageUseCase.mjs";
import {getWeatherUseCase} from "../application/getWeatherUseCase.mjs";
import {getJokeUseCase} from "../application/getJokeUseCase.mjs";
import {getDogPhotoUseCase} from "../application/getDogPhotoUseCase.mjs";

export const webhookPath = "/telegram/webhook";
export const telegramWebhookRoutes = new Hono();

function parseAmount(value) {
    if (!/^-?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(value)) return null;
    const amount = Number(value.replace(",", "."));
    return Number.isFinite(amount) ? amount : null;
}

function parseCurrency(value) {
    return /^[a-z]{3}$/i.test(value) ? value.toUpperCase() : null;
}

telegramWebhookRoutes.post(webhookPath, async (c) => {
    if (c.req.header("X-Telegram-Bot-Api-Secret-Token") !== WEBHOOK_SECRET) {
        return c.json({message: "Unauthorized"}, 401);
    }

    const {message} = await c.req.json();
    const chatId = message?.chat?.id;
    if (chatId == null) {
        return c.json({});
    }

    const text = typeof message.text === "string" ? message.text.trim() : "";
    const [word, ...args] = text.split(/\s+/);
    const command = word.replace(/@[a-z0-9_]+$/i, "").toLowerCase();

    try {
        switch (command) {
            case "/start":
                await startGreetingUseCase.execute({chatId, firstName: message.from?.first_name?.trim() || null});
                break;
            case "/dog":
                await getDogPhotoUseCase.execute({chatId});
                break;
            case "/joke":
                await getJokeUseCase.execute({chatId, category: args.join(" ") || null});
                break;
            case "/weather":
                await getWeatherUseCase.execute({chatId, city: args.join(" ") || null});
                break;
            case "/convert":
                await convertCurrencyUseCase.execute({
                    chatId,
                    amount: parseAmount(args[0]),
                    from: parseCurrency(args[1]),
                    to: args.length === 3 ? parseCurrency(args[2]) : null,
                });
                break;
            default:
                await unrecognizedMessageUseCase.execute({chatId});
        }
    } catch {
        console.error("Не удалось обработать сообщение Telegram.");
    }
    return c.json({});
});
