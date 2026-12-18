export const frankfurterApiClient = {
    async getRate(from, to) {
        const pair = `${from.toLowerCase()}/${to.toLowerCase()}`;
        const response = await fetch(`https://api.frankfurter.dev/v2/rate/${pair}`);
        if (response.status === 422) {
            const {message} = await response.json();
            const code = /^invalid currency:\s*([a-z]{3})$/i.exec(message)?.[1].toUpperCase();
            if (code === from || code === to) {
                return {unknownCurrency: code};
            }
        }
        if (!response.ok) {
            throw new Error(`Frankfurter returned HTTP ${response.status}`);
        }

        const {rate, date} = await response.json();
        if (!Number.isFinite(rate) || rate <= 0 || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
            throw new Error("Frankfurter returned an invalid exchange rate");
        }
        return {rate, date};
    },
};
