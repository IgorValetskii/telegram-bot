import {telegramApiClient} from "../adapters/telegramApiClient.mjs";
import {weatherApiClient} from "../adapters/weatherApiClient.mjs";
import {getWeatherPresenter} from "../presentation/getWeatherPresenter.mjs";

export const getWeatherUseCase = {
    async execute({chatId, city}) {
        if (!city) {
            return telegramApiClient.sendMessage(chatId, getWeatherPresenter.missingCity());
        }

        let weather;
        try {
            weather = await weatherApiClient.getCurrentWeather(city);
        } catch {
            return telegramApiClient.sendMessage(chatId, getWeatherPresenter.serviceUnavailable());
        }

        if (!weather) {
            return telegramApiClient.sendMessage(chatId, getWeatherPresenter.cityNotFound(city));
        }

        await telegramApiClient.sendMessage(chatId, getWeatherPresenter.currentWeather(weather));
    },
};
