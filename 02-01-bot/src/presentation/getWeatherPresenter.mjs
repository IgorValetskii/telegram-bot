const hint = "Формат: /weather <город>\nНапример: /weather Минск";

export const getWeatherPresenter = {
    missingCity() {
        return `🤔 Не указан город.\n${hint}`;
    },

    serviceUnavailable() {
        return "⚠️ Сервис погоды сейчас недоступен, попробуй позже.";
    },

    cityNotFound(city) {
        return `❌ Не нашёл город «${city}».\n${hint}`;
    },

    currentWeather(weather) {
        const {name, country, localTime, condition, temperature, feelsLike, wind, humidity} = weather;
        return [
            `🌤 ${name}, ${country} (${localTime})`,
            `${condition}, ${temperature}°C (ощущается как ${feelsLike}°C)`,
            `Ветер ${wind} км/ч, влажность ${humidity}%`,
        ].join("\n");
    },
};
