import {telegramApiClient} from "../adapters/telegramApiClient.mjs";

export const unknownCommandUseCase = {
    async execute({chatId}) {
        await telegramApiClient.sendMessage(chatId, "Неизвестная команда. Список команд — /start");
    },
};
