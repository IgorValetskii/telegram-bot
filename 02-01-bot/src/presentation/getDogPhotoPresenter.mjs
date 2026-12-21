export const getDogPhotoPresenter = {
    serviceUnavailable() {
        return "⚠️ Сервис с фото собак сейчас недоступен, попробуй позже.";
    },

    deliveryFailed() {
        return "⚠️ Не получилось отправить фото, попробуй ещё раз.";
    },
};
