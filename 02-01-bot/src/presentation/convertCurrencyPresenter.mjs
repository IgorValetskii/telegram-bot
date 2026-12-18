const hint = "Формат: /convert <сумма> <из валюты> <в валюту>\nНапример: /convert 100 USD EUR";
const resultFormat = new Intl.NumberFormat("en-US", {maximumFractionDigits: 4});

export const convertCurrencyPresenter = {
    invalidRequest() {
        return `🤔 Не понял запрос.\n${hint}`;
    },

    serviceUnavailable() {
        return "⚠️ Сервис курсов сейчас недоступен, попробуй позже.";
    },

    unknownCurrency(unknownCurrency) {
        return `❌ Не знаю такую валюту (${unknownCurrency}).\n${hint}`;
    },

    conversion({amount, from, to, converted, rate, date}) {
        return [
            `💱 ${amount} ${from} = ${resultFormat.format(converted)} ${to}`,
            `Курс на ${date}: 1 ${from} = ${rate} ${to}`,
        ].join("\n");
    },
};
