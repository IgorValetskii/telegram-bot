import { serve } from "@hono/node-server";
import { telegramApiClient } from "./adapters/telegramApiClient.mjs";
import { httpApp } from "./presentation/httpApp.mjs";
import { webhookPath } from "./presentation/telegramWebhookRoutes.mjs";

const PORT = Number(process.env.PORT ?? 3002);
const server = serve({fetch: httpApp.fetch, port: PORT}, async (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);

    const webhookUrl = new URL(webhookPath, "https://shortwave-storm-snuggle.ngrok-free.dev").href;
    try {
        const result = await telegramApiClient.setWebhook(webhookUrl);
        console.log("Telegram webhook registered", result);
    } catch (error) {
        console.error("Telegram webhook registration failed:", error.message);
        process.exitCode = 1;
        server.close();
    }
});

