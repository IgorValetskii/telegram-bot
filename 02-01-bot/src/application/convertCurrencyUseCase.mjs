import {frankfurterApiClient} from "../adapters/frankfurterApiClient.mjs";
import {telegramApiClient} from "../adapters/telegramApiClient.mjs";

const hint = "Формат: /convert <сумма> <из валюты> <в валюту>\nНапример: /convert 100 USD EUR";
const resultFormat = new Intl.NumberFormat("en-US", {maximumFractionDigits: 4});

export const convertCurrencyUseCase = {
    async execute({chatId, args}) {
        const match = /^(\d+(?:[.,]\d+)?|[.,]\d+)\s+([a-z]{3})\s+([a-z]{3})$/i.exec(args);
        const amount = match ? Number(match[1].replace(",", ".")) : NaN;
        if (!Number.isFinite(amount) || amount <= 0) {
            return telegramApiClient.sendMessage(chatId, `🤔 Не понял запрос.\n${hint}`);
        }

        const from = match[2].toUpperCase();
        const to = match[3].toUpperCase();
        let quote;
        try {
            quote = from === to
                ? {rate: 1, date: new Date().toISOString().slice(0, 10)}
                : await frankfurterApiClient.getRate(from, to);
        } catch {
            return telegramApiClient.sendMessage(chatId, "⚠️ Сервис курсов сейчас недоступен, попробуй позже.");
        }

        const {unknownCurrency, rate, date} = quote;
        if (unknownCurrency) {
            return telegramApiClient.sendMessage(chatId, `❌ Не знаю такую валюту (${unknownCurrency}).\n${hint}`);
        }
        const converted = amount * rate;
        if (!Number.isFinite(converted)) {
            return telegramApiClient.sendMessage(chatId, `🤔 Не понял запрос.\n${hint}`);
        }
        await telegramApiClient.sendMessage(chatId, [
            `💱 ${amount} ${from} = ${resultFormat.format(converted)} ${to}`,
            `Курс на ${date}: 1 ${from} = ${rate} ${to}`,
        ].join("\n"));
    },
};
