import {frankfurterApiClient} from "../adapters/frankfurterApiClient.mjs";
import {telegramApiClient} from "../adapters/telegramApiClient.mjs";

export const convertCurrencyUseCase = {
    async execute({chatId, args}) {
        const match = /^(\d+(?:[.,]\d+)?|[.,]\d+)\s+([A-Za-z]{3})$/.exec(args);
        const amount = match ? Number(match[1].replace(",", ".")) : NaN;
        if (!Number.isFinite(amount)) {
            await telegramApiClient.sendMessage(chatId, "Укажите сумму и код валюты, например /convert 100 EUR.");
            return;
        }

        const currency = match[2].toUpperCase();
        let rate;
        try {
            rate = currency === "USD" ? 1 : await frankfurterApiClient.getUsdRate(currency);
        } catch {
            await telegramApiClient.sendMessage(chatId, "Не удалось получить курс валюты. Попробуйте позже.");
            return;
        }

        if (rate === null) {
            await telegramApiClient.sendMessage(chatId, `Курс для валюты ${currency} не найден.`);
            return;
        }

        const converted = amount * rate;
        if (!Number.isFinite(converted)) {
            await telegramApiClient.sendMessage(chatId, "Сумма слишком велика для пересчёта. Укажите меньшую сумму.");
            return;
        }

        const rounded = Number(converted.toFixed(2));
        await telegramApiClient.sendMessage(chatId, `${amount} ${currency} = ${rounded} USD (по справочному курсу)`);
    },
};
