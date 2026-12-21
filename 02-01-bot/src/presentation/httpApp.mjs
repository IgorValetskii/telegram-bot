import { Hono } from "hono";
import { telegramWebhookRoutes } from "./telegramWebhookRoutes.mjs";

export const httpApp = new Hono();

httpApp.get("/health", (c) => c.json({status: "ok"}));
httpApp.route("/", telegramWebhookRoutes);
httpApp.notFound((c) => c.text("Not Found", 404));
