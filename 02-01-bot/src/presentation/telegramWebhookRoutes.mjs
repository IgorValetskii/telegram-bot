import {Hono} from "hono";
import {WEBHOOK_SECRET} from "../../token.mjs";
import {convertCurrencyUseCase} from "../application/convertCurrencyUseCase.mjs";
import {startUseCase} from "../application/startUseCase.mjs";
import {textMessageUseCase} from "../application/textMessageUseCase.mjs";
import {unknownCommandUseCase} from "../application/unknownCommandUseCase.mjs";
import {weatherUseCase} from "../application/weatherUseCase.mjs";

export const webhookPath = "/telegram/webhook";
export const telegramWebhookRoutes = new Hono();

telegramWebhookRoutes.post(webhookPath, async (c) => {
    if (c.req.header("X-Telegram-Bot-Api-Secret-Token") !== WEBHOOK_SECRET) {
        return c.json({message: "Unauthorized"}, 401);
    }

    const {message} = await c.req.json();

    const chatId = message?.chat?.id;
    const text = typeof message?.text === "string" ? message.text.trim() : "";
    if (chatId == null || !text) {
        return c.json({});
    }

    if (!text.startsWith("/")) {
        await textMessageUseCase.execute({chatId});
        return c.json({});
    }

    const [command] = text.split(/\s+/, 1);
    const args = text.slice(command.length).trim();
    switch (command) {
        case "/start":
            await startUseCase.execute({chatId});
            break;
        case "/weather":
            await weatherUseCase.execute({chatId, city: args});
            break;
        case "/convert":
            await convertCurrencyUseCase.execute({chatId, args});
            break;
        default:
            await unknownCommandUseCase.execute({chatId});
    }
    return c.json({});
});
