import { telegramApiClient } from "../adapters/telegramApiClient.mjs";

export const echoMessageUseCase = {
    async execute(chatId, text) {
        await telegramApiClient.sendMessage(chatId, `I repeat after you: ${text}`);
    },
};
