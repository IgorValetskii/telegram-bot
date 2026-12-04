import {TELEGRAM_TOKEN} from "../token.mjs";

let offset = 0;

async function getUpdates() {
    const response = await fetch(
        `https://api.telegram.org/bot${TELEGRAM_TOKEN}/getUpdates?offset=${offset}`,
    );
    const data = await response.json();

    for (const update of data.result) {
        console.log(JSON.stringify(update, null, 2));

        const { message } = update;
        if (typeof message?.text === "string") {
            const reply = await fetch(
                `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        chat_id: message.chat.id,
                        text: `I repeat after you: ${message.text}`,

                    }),
                },
            );
            const result = await reply.json();
            if (!result.ok) {
                throw new Error(result.description ?? "Telegram sendMessage failed");
            }
        }

        offset = update.update_id + 1;
    }
}

await getUpdates().catch(console.error);
setInterval(() => getUpdates().catch(console.error), 10_000);
