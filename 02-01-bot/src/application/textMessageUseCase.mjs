import {telegramApiClient} from "../adapters/telegramApiClient.mjs";

export const textMessageUseCase = {
    async execute({chatId}) {
        await telegramApiClient.sendMessage(
            chatId,
            "Я отвечаю только на команды. Чтобы получить список доступных команд, введите /start.",
        );
    },
};
