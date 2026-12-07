import {telegramApiClient} from "../adapters/telegramApiClient.mjs";
import {weatherApiClient} from "../adapters/weatherApiClient.mjs";

export const weatherUseCase = {
    async execute({chatId, city}) {
        if (!city) {
            await telegramApiClient.sendMessage(chatId, "Укажите город, например /weather Минск.");
            return;
        }

        let weather;
        try {
            weather = await weatherApiClient.getCurrentWeather(city);
        } catch {
            await telegramApiClient.sendMessage(chatId, "Не удалось получить погоду. Попробуйте позже.");
            return;
        }

        const reply = weather
            ? `Сейчас в городе ${weather.name}: ${weather.temperature} °C, ${weather.condition}`
            : "Город не найден. Проверьте название и попробуйте ещё раз.";
        await telegramApiClient.sendMessage(chatId, reply);
    },
};
