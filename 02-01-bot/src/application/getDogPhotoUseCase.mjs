import {dogApiClient} from "../adapters/dogApiClient.mjs";
import {telegramApiClient} from "../adapters/telegramApiClient.mjs";
import {getDogPhotoPresenter} from "../presentation/getDogPhotoPresenter.mjs";

export const getDogPhotoUseCase = {
    async execute({chatId}) {
        let photoUrl;
        try {
            photoUrl = await dogApiClient.getRandomPhotoUrl();
        } catch {
            return telegramApiClient.sendMessage(chatId, getDogPhotoPresenter.serviceUnavailable());
        }

        try {
            await telegramApiClient.sendPhoto(chatId, photoUrl);
        } catch {
            return telegramApiClient.sendMessage(chatId, getDogPhotoPresenter.deliveryFailed());
        }
    },
};
