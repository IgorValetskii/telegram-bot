const requiredFlags = ["nsfw", "religious", "political", "racist", "sexist", "explicit"];

function isText(value) {
    return typeof value === "string" && value.trim().length > 0;
}

export const jokeApiClient = {
    async getJoke(category) {
        const url = `https://v2.jokeapi.dev/joke/${encodeURIComponent(category ?? "Any")}?safe-mode`;
        const response = await fetch(url, {signal: AbortSignal.timeout(5000)});
        if (!response.ok) {
            if (response.status === 400) {
                const error = await response.json();
                if (error?.error === true && error.code === 106) return null;
            }
            throw new Error("JokeAPI request failed");
        }

        const data = await response.json();
        const flags = data?.flags;
        if (data?.error !== false || data.lang !== "en" || data.safe !== true
            || !requiredFlags.every(key => flags?.[key] === false)
            || !Object.values(flags).every(value => value === false)) {
            throw new Error("Invalid or unsafe JokeAPI response");
        }

        if (data.type === "single" && isText(data.joke)) {
            return {joke: data.joke};
        }
        if (data.type === "twopart" && isText(data.setup) && isText(data.delivery)) {
            return {setup: data.setup, delivery: data.delivery};
        }
        throw new Error("Invalid JokeAPI text");
    },
};
