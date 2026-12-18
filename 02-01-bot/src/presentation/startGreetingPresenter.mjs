export const startGreetingPresenter = {
    greeting(firstName) {
        const greeting = firstName ? `👋 Привет, ${firstName}!` : "👋 Привет!";
        return [
            `${greeting} Я умею конвертировать валюты и показывать погоду.`,
            "Попробуй, например:",
            "/convert 100 USD EUR",
            "/weather Минск",
        ].join("\n");
    },
};
