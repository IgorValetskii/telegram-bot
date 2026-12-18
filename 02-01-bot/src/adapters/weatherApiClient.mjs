import {WEATHER_SECRET} from "../../token.mjs";

function isValidLocalTime(value) {
    if (typeof value !== "string") return false;
    const match = /^(\d{4}-\d{2}-\d{2}) ([01]?\d|2[0-3]):[0-5]\d$/.exec(value);
    if (!match) return false;

    const date = new Date(match[1]);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === match[1];
}

export const weatherApiClient = {
    async getCurrentWeather(city) {
        const url = new URL("https://api.weatherapi.com/v1/current.json");
        url.search = new URLSearchParams({key: WEATHER_SECRET, q: city, lang: "ru"});

        const response = await fetch(url, {signal: AbortSignal.timeout(5000)});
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
        if (data?.error || ![name, country, condition].every(value => typeof value === "string" && value.trim())
            || !isValidLocalTime(localTime)
            || !Number.isFinite(temperature) || !Number.isFinite(feelsLike)
            || !Number.isFinite(wind) || wind < 0
            || !Number.isInteger(humidity) || humidity < 0 || humidity > 100) {
            throw new Error("WeatherAPI returned invalid weather data");
        }

        return {name, country, localTime, temperature, condition, feelsLike, wind, humidity};
    },
};
