import {telegramApiClient} from "../adapters/telegramApiClient.mjs";
import {weatherApiClient} from "../adapters/weatherApiClient.mjs";

const hint = "Формат: /weather <город>\nНапример: /weather Минск";

export const getWeatherUseCase = {
    async execute({chatId, city}) {
        if (!city) {
            return telegramApiClient.sendMessage(chatId, `🤔 Не указан город.\n${hint}`);
        }

        let weather;
        try {
            weather = await weatherApiClient.getCurrentWeather(city);
        } catch {
            return telegramApiClient.sendMessage(chatId, "⚠️ Сервис погоды сейчас недоступен, попробуй позже.");
        }

        if (!weather) {
            return telegramApiClient.sendMessage(chatId, `❌ Не нашёл город «${city}».\n${hint}`);
        }

        const {name, country, localTime, condition, temperature, feelsLike, wind, humidity} = weather;
        await telegramApiClient.sendMessage(chatId, [
            `🌤 ${name}, ${country} (${localTime})`,
            `${condition}, ${temperature}°C (ощущается как ${feelsLike}°C)`,
            `Ветер ${wind} км/ч, влажность ${humidity}%`,
        ].join("\n"));
    },
};
