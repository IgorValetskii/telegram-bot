import {Hono} from "hono";
import {WEBHOOK_SECRET} from "../../token.mjs";
import {convertCurrencyUseCase} from "../application/convertCurrencyUseCase.mjs";
import {startGreetingUseCase} from "../application/startGreetingUseCase.mjs";
import {unrecognizedMessageUseCase} from "../application/unrecognizedMessageUseCase.mjs";
import {getWeatherUseCase} from "../application/getWeatherUseCase.mjs";

export const webhookPath = "/telegram/webhook";
export const telegramWebhookRoutes = new Hono();

telegramWebhookRoutes.post(webhookPath, async (c) => {
    if (!WEBHOOK_SECRET || c.req.header("X-Telegram-Bot-Api-Secret-Token") !== WEBHOOK_SECRET) {
        return c.json({message: "Unauthorized"}, 401);
    }

    const {message} = await c.req.json();
    const chatId = message?.chat?.id;
    if (chatId == null) {
        return c.json({});
    }

    const text = typeof message.text === "string" ? message.text.trim() : "";
    const [word] = text.split(/\s+/, 1);
    const command = word.replace(/@[a-z0-9_]+$/i, "").toLowerCase();
    const args = text.slice(word.length).trim().replace(/\s+/g, " ");

    try {
        switch (command) {
            case "/start":
                await startGreetingUseCase.execute({chatId, firstName: message.from?.first_name?.trim()});
                break;
            case "/weather":
                await getWeatherUseCase.execute({chatId, city: args});
                break;
            case "/convert":
                await convertCurrencyUseCase.execute({chatId, args});
                break;
            default:
                await unrecognizedMessageUseCase.execute({chatId});
        }
    } catch {
        console.error("Не удалось обработать сообщение Telegram.");
    }
    return c.json({});
});
