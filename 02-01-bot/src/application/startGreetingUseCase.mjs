import {telegramApiClient} from "../adapters/telegramApiClient.mjs";

export const startGreetingUseCase = {
    async execute({chatId, firstName}) {
        const greeting = firstName ? `👋 Привет, ${firstName}!` : "👋 Привет!";
        await telegramApiClient.sendMessage(chatId, [
            `${greeting} Я умею конвертировать валюты и показывать погоду.`,
            "Попробуй, например:",
            "/convert 100 USD EUR",
            "/weather Минск",
        ].join("\n"));
    },
};
