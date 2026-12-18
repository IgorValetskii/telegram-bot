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
        const {name, country, localtime: localTime} = data?.location ?? {};
        const {temp_c: temperature, feelslike_c: feelsLike, wind_kph: wind, humidity} = data?.current ?? {};
        const condition = data?.current?.condition?.text;
        if (![name, country, localTime, condition].every(value => typeof value === "string" && value.trim())
            || ![temperature, feelsLike, wind, humidity].every(Number.isFinite)) {
            throw new Error("WeatherAPI returned invalid weather data");
        }

        return {name, country, localTime, temperature, condition, feelsLike, wind, humidity};
    },
};
