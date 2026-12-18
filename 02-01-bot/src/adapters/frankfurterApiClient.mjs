function isValidDate(date) {
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return false;
    }
    const parsed = new Date(date);
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
}

export const frankfurterApiClient = {
    async getRate(from, to) {
        const pair = `${from.toLowerCase()}/${to.toLowerCase()}`;
        const response = await fetch(`https://api.frankfurter.dev/v2/rate/${pair}`, {
            signal: AbortSignal.timeout(5000),
        });
        if (response.status === 422) {
            const {message} = await response.json();
            const code = typeof message === "string"
                ? /^invalid currency:\s*([a-z]{3})$/i.exec(message)?.[1].toUpperCase()
                : undefined;
            if (code === from.toUpperCase() || code === to.toUpperCase()) {
                return {unknownCurrency: code};
            }
        }
        if (!response.ok) {
            throw new Error(`Frankfurter returned HTTP ${response.status}`);
        }

        const {base, quote, rate, date} = await response.json();
        if (base !== from.toUpperCase() || quote !== to.toUpperCase()
            || !Number.isFinite(rate) || rate <= 0 || !isValidDate(date)) {
            throw new Error("Frankfurter returned an invalid exchange rate");
        }
        return {rate, date};
    },
};
