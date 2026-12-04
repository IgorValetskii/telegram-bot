import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { TELEGRAM_TOKEN, WEBHOOK_SECRET } from "../token.mjs";
import { timingSafeEqual } from "node:crypto";

const PORT = Number(process.env.PORT ?? 3002);
const app = new Hono();

app.get("/echo", (c) => c.text(c.req.query("value") ?? ""));

app.get("/technologies", (c) => {
    const technologies = [
        {id: 1, name: "HTML", category: "frontend"},
        {id: 2, name: "CSS", category: "frontend"},
        {id: 3, name: "JavaScript", category: "frontend"},
        {id: 4, name: "TypeScript", category: "frontend"},
        {id: 5, name: "React", category: "frontend"},
        {id: 6, name: "Node.js", category: "backend"},
        {id: 7, name: "PostgreSQL", category: "backend"},
        {id: 8, name: "Docker", category: "devops"},
        {id: 9, name: "Git", category: "tools"},
    ];

    return c.json(technologies);
});

app.get("/schedule", (c) => {
    const schedule = [
        {id: 1, date: "2026-11-01", topic: "HTML & CSS basics"},
        {id: 2, date: "2026-11-05", topic: "JavaScript fundamentals"},
        {id: 3, date: "2026-11-09", topic: "TypeScript"},
        {id: 4, date: "2026-11-12", topic: "React components"},
        {id: 5, date: "2026-11-16", topic: "Node.js http module"},
        {id: 6, date: "2026-11-19", topic: "PostgreSQL queries"},
        {id: 7, date: "2026-11-23", topic: "Docker containers"},
        {id: 8, date: "2026-11-26", topic: "Git workflow"},
    ];

    const from = c.req.query("from");
    const to = c.req.query("to");
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;

    if ((from && !datePattern.test(from)) || (to && !datePattern.test(to))) {
        return c.json({error: "from and to must be in YYYY-MM-DD format"}, 400);
    }

    const filtered = schedule.filter((item) => (!from || item.date >= from) && (!to || item.date <= to));

    return c.json(filtered);
});

const expectedWebhookSecret = Buffer.from(WEBHOOK_SECRET);
const webhookPath = "/telegram/webhook";

app.post(webhookPath, async (c) => {
    const secret = Buffer.from(c.req.header("X-Telegram-Bot-Api-Secret-Token") ?? "");
    if (secret.length === 0 || secret.length !== expectedWebhookSecret.length ||
        !timingSafeEqual(secret, expectedWebhookSecret)) {
        return c.text("Forbidden", 403);
    }

    const update = await c.req.json().catch(() => null);
    if (!Number.isInteger(update?.update_id)) {
        return c.text("Invalid Telegram update", 400);
    }

    console.log("Telegram update received:", update.update_id);
    return c.text("OK");
});

app.notFound((c) => c.text("Not Found", 404));

const server = serve({fetch: app.fetch, port: PORT}, async (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);

    const webhookUrl = new URL(webhookPath, "https://shortwave-storm-snuggle.ngrok-free.dev");
    try {
        await setWebHook(webhookUrl.href);
        console.log("Telegram webhook registered");
    } catch (error) {
        console.error("Telegram webhook registration failed:", error.message);
        process.exitCode = 1;
        server.close();
    }
});

async function setWebHook(url) {
    if (!/^[A-Za-z0-9_-]{1,256}$/.test(WEBHOOK_SECRET) || /\s/.test(WEBHOOK_SECRET)) {
        throw new Error("Invalid WEBHOOK_SECRET format");
    }
    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/setWebhook`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, secret_token: WEBHOOK_SECRET }),
    });
    const data = await response.json();
    if (!data.ok) {
        throw new Error(data.description ?? "Telegram setWebhook failed");
    }
    return data.result;
}
