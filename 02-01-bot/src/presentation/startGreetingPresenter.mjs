export const startGreetingPresenter = {
    greeting(firstName) {
        const greeting = firstName ? `👋 Привет, ${firstName}!` : "👋 Привет!";
        return [
            `${greeting} Я умею конвертировать валюты, показывать погоду и шутить.`,
            "Попробуй, например:",
            "/convert 100 USD EUR",
            "/weather Минск",
            "/joke programming",
        ].join("\n");
    },
};
