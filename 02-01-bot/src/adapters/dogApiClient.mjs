export const dogApiClient = {
    async getRandomPhotoUrl() {
        const response = await fetch("https://dog.ceo/api/breeds/image/random", {
            signal: AbortSignal.timeout(5000),
        });
        if (!response.ok) throw new Error(`Dog CEO returned HTTP ${response.status}`);

        const data = await response.json();
        if (data?.status !== "success" || typeof data.message !== "string") {
            throw new Error("Invalid Dog CEO response");
        }
        const url = new URL(data.message);
        if (url.origin !== "https://images.dog.ceo" || url.username || url.password || url.pathname === "/") {
            throw new Error("Invalid Dog CEO photo URL");
        }
        return url.href;
    },
};
