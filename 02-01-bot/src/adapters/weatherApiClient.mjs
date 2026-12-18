import {WEATHER_SECRET} from "../../token.mjs";

export const weatherApiClient = {
    async getCurrentWeather(city) {
        const url = new URL("https://api.weatherapi.com/v1/current.json");
        url.search = new URLSearchParams({key: WEATHER_SECRET, q: city, lang: "ru"});

        const response = await fetch(url);
        if (!response.ok) {
            if (response.status === 400 && (await response.json())?.error?.code === 1006) {
                return null;
            }
            throw new Error(`WeatherAPI returned HTTP ${response.status}`);
        }

        const data = await response.json();
        const name = data?.location?.name;
        const temperature = data?.current?.temp_c;
        const condition = data?.current?.condition?.text;
        if (typeof name !== "string" || !name.trim()
            || !Number.isFinite(temperature)
            || typeof condition !== "string" || !condition.trim()) {
            throw new Error("WeatherAPI returned invalid weather data");
        }

        return {name, temperature, condition};
    },
};
