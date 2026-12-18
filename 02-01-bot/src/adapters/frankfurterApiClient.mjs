export const frankfurterApiClient = {
    async getUsdRate(currency) {
        const response = await fetch(`https://api.frankfurter.dev/v2/rate/${currency.toLowerCase()}/usd`);
        if (!response.ok) {
            if (response.status === 404) {
                return null;
            }
            throw new Error(`Frankfurter returned HTTP ${response.status}`);
        }

        const data = await response.json();
        if (!Number.isFinite(data?.rate) || data.rate <= 0) {
            throw new Error("Frankfurter returned an invalid exchange rate");
        }
        return data.rate;
    },
};
