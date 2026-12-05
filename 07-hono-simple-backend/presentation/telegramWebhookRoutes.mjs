import {Hono} from "hono";
import {WEBHOOK_SECRET} from "../token.mjs";
import {echoMessageUseCase} from "../application/echoMessageUseCase.mjs";

export const webhookPath = "/telegram/webhook";
export const telegramWebhookRoutes = new Hono();

telegramWebhookRoutes.post(webhookPath, async (c) => {
    if (c.req.header("X-Telegram-Bot-Api-Secret-Token") !== WEBHOOK_SECRET) {
        return c.json({message: "Unauthorized"}, 401);
    }

    const {message} = await c.req.json();

    if (typeof message?.text === "string" && message.chat?.id != null) {
        await echoMessageUseCase.execute({chatId: message.chat.id, text: message.text});
    }
    return c.json({});
});
