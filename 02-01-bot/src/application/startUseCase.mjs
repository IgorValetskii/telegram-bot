import {telegramApiClient} from "../adapters/telegramApiClient.mjs";

export const startUseCase = {
    async execute({chatId}) {
        await telegramApiClient.sendMessage(chatId, [
            "Привет! Я подскажу погоду и переведу сумму в доллары США.",
            "/start — показать список команд",
            "/weather Минск — узнать текущую погоду",
            "/convert 100 EUR — перевести сумму в USD",
        ].join("\n"));
    },
};
