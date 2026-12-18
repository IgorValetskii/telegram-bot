import {telegramApiClient} from "../adapters/telegramApiClient.mjs";
import {unrecognizedMessagePresenter} from "../presentation/unrecognizedMessagePresenter.mjs";

export const unrecognizedMessageUseCase = {
    async execute({chatId}) {
        await telegramApiClient.sendMessage(chatId, unrecognizedMessagePresenter.commandHelp());
    },
};
