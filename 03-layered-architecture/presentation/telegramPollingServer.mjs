import { telegramApiClient } from "../adapters/telegramApiClient.mjs";
import { echoMessageUseCase } from "../application/echoMessageUseCase.mjs";

export const telegramPollingServer = {
    offset: 0,

    async poll() {
        const updates = await telegramApiClient.getUpdates(this.offset);
        for (const update of updates) {
            console.log(JSON.stringify(update, null, 2));

            const { message } = update;
            if (typeof message?.text === "string") {
                await echoMessageUseCase.execute({ chatId: message.chat.id, text: message.text });
            }

            this.offset = update.update_id + 1;
        }
    },

    async start() {
        await this.poll().catch(console.error);
        setInterval(() => this.poll().catch(console.error), 5000);
    },
};
