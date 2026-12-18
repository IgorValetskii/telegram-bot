import {frankfurterApiClient} from "../adapters/frankfurterApiClient.mjs";
import {telegramApiClient} from "../adapters/telegramApiClient.mjs";
import {convertCurrencyPresenter} from "../presentation/convertCurrencyPresenter.mjs";

export const convertCurrencyUseCase = {
    async execute({chatId, amount, from, to}) {
        if (!Number.isFinite(amount) || amount <= 0 || !from || !to) {
            return telegramApiClient.sendMessage(chatId, convertCurrencyPresenter.invalidRequest());
        }

        let quote;
        try {
            quote = from === to
                ? {rate: 1, date: new Date().toISOString().slice(0, 10)}
                : await frankfurterApiClient.getRate(from, to);
        } catch {
            return telegramApiClient.sendMessage(chatId, convertCurrencyPresenter.serviceUnavailable());
        }

        const {unknownCurrency, rate, date} = quote;
        if (unknownCurrency) {
            return telegramApiClient.sendMessage(chatId, convertCurrencyPresenter.unknownCurrency(unknownCurrency));
        }
        const converted = amount * rate;
        if (!Number.isFinite(converted)) {
            return telegramApiClient.sendMessage(chatId, convertCurrencyPresenter.invalidRequest());
        }
        const text = convertCurrencyPresenter.conversion({amount, from, to, converted, rate, date});
        await telegramApiClient.sendMessage(chatId, text);
    },
};
