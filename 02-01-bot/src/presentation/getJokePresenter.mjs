const hint = [
    "Формат: /joke или /joke <категория>",
    "Например: /joke programming",
    "",
    "Категории: Any, Programming, Misc, Dark, Pun, Spooky, Christmas",
].join("\n");

export const getJokePresenter = {
    jokeFound({joke, setup, delivery}) {
        return "😄 " + (joke ?? [setup, delivery].join("\n\n"));
    },

    invalidRequest() {
        return "🤔 Не понял запрос.\n" + hint;
    },

    noJokesInCategory(category) {
        return "❌ Не нашёл шуток в категории «" + category + "».\n" + hint;
    },

    noJokes() {
        return "😔 Сейчас нет доступных шуток, попробуй позже.";
    },

    serviceUnavailable() {
        return "⚠️ Сервис шуток сейчас недоступен, попробуй позже.";
    },
};
