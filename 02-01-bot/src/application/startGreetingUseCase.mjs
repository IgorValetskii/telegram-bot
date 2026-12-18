import {telegramApiClient} from "../adapters/telegramApiClient.mjs";
import {startGreetingPresenter} from "../presentation/startGreetingPresenter.mjs";

export const startGreetingUseCase = {
    async execute({chatId, firstName}) {
        await telegramApiClient.sendMessage(chatId, startGreetingPresenter.greeting(firstName));
    },
};
