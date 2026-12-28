import { TELEGRAM_TOKEN, WEBHOOK_SECRET } from "../config.mjs";

export const telegramApiClient = {

    baseUrl: `https://api.telegram.org/bot${TELEGRAM_TOKEN}`,

    async sendMessage(chatId, text) {
        const response = await fetch(
            `${this.baseUrl}/sendMessage`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ chat_id: chatId, text }),
                signal: AbortSignal.timeout(5000),
            },
        );
        const data = await response.json();
        if (!data.ok) {
            throw new Error(data.description ?? "Telegram sendMessage failed");
        }
    },

    async sendPhoto(chatId, photoUrl) {
        const response = await fetch(`${this.baseUrl}/sendPhoto`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({chat_id: chatId, photo: photoUrl}),
            signal: AbortSignal.timeout(5000),
        });
        if (!response.ok || (await response.json())?.ok !== true) {
            throw new Error("Telegram sendPhoto failed");
        }
    },

    async setWebhook(webhookUrl) {
        const response = await fetch(`${this.baseUrl}/setWebhook`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({url: webhookUrl, secret_token: WEBHOOK_SECRET}),
        });
        const data = await response.json();
        if (!data.ok) {
            throw new Error(data.description ?? "Telegram setWebhook failed");
        }
        return data.result;
    }
};
