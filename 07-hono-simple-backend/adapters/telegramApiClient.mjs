import { TELEGRAM_TOKEN, WEBHOOK_SECRET } from "../token.mjs";

export const telegramApiClient = {

    baseUrl: `https://api.telegram.org/bot${TELEGRAM_TOKEN}`,

    async getUpdates(offset) {
        const response = await fetch(
            `${this.baseUrl}/getUpdates?offset=${offset}`,
        );
        const data = await response.json();
        if (!data.ok) {
            throw new Error(data.description ?? "Telegram getUpdates failed");
        }
        return data.result;
    },

    async sendMessage(chatId, text) {
        const response = await fetch(
            `${this.baseUrl}/sendMessage`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ chat_id: chatId, text }),
            },
        );
        const data = await response.json();
        if (!data.ok) {
            throw new Error(data.description ?? "Telegram sendMessage failed");
        }
    },

    async setWebhook(webhookUrl) {
        if (!/^[A-Za-z0-9_-]{1,256}$/.test(WEBHOOK_SECRET) || /\s/.test(WEBHOOK_SECRET)) {
            throw new Error("Invalid WEBHOOK_SECRET format");
        }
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
