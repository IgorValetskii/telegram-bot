import { TELEGRAM_TOKEN } from "../../token.mjs";

export const telegramApiClient = {
    async getUpdates(offset) {
        const response = await fetch(
            `https://api.telegram.org/bot${TELEGRAM_TOKEN}/getUpdates?offset=${offset}`,
        );
        const data = await response.json();
        if (!data.ok) {
            throw new Error(data.description ?? "Telegram getUpdates failed");
        }
        return data.result;
    },

    async sendMessage(chatId, text) {
        const response = await fetch(
            `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`,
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
};
