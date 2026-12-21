import {jokeApiClient} from "../adapters/jokeApiClient.mjs";
import {telegramApiClient} from "../adapters/telegramApiClient.mjs";
import {getJokePresenter} from "../presentation/getJokePresenter.mjs";

export const getJokeUseCase = {
    async execute({chatId, category}) {
        if (category != null && !/^[a-z]+$/i.test(category)) {
            return telegramApiClient.sendMessage(chatId, getJokePresenter.invalidRequest());
        }

        let joke;
        try {
            joke = await jokeApiClient.getJoke(category);
        } catch {
            return telegramApiClient.sendMessage(chatId, getJokePresenter.serviceUnavailable());
        }

        if (!joke) {
            const text = category ? getJokePresenter.noJokesInCategory(category) : getJokePresenter.noJokes();
            return telegramApiClient.sendMessage(chatId, text);
        }
        await telegramApiClient.sendMessage(chatId, getJokePresenter.jokeFound(joke));
    },
};
