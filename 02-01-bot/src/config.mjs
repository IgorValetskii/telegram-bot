import {readFileSync} from "node:fs";
import {parseEnv} from "node:util";

function readEnvFile(name) {
    try {
        return parseEnv(readFileSync(new URL(name, import.meta.url), "utf8"));
    } catch (error) {
        if (error.code === "ENOENT") return {};
        throw error;
    }
}

const env = {...readEnvFile("../.env"), ...readEnvFile("../.env.local"), ...process.env};
env.PUBLIC_URL ??= env.RENDER_EXTERNAL_URL;

function required(name) {
    const value = env[name]?.trim();
    if (!value) throw new Error(`Missing required environment variable: ${name}`);
    return value;
}

export const TELEGRAM_TOKEN = required("TELEGRAM_TOKEN");
export const WEBHOOK_SECRET = required("WEBHOOK_SECRET");
export const WEATHER_API_KEY = required("WEATHER_API_KEY");
export const PUBLIC_URL = required("PUBLIC_URL");
export const PORT = Number(env.PORT ?? 3002);

if (!/^[A-Za-z0-9_-]{1,256}$/.test(WEBHOOK_SECRET)) {
    throw new Error("Invalid WEBHOOK_SECRET format");
}
if (!URL.canParse(PUBLIC_URL) || new URL(PUBLIC_URL).protocol !== "https:") {
    throw new Error("PUBLIC_URL must be an HTTPS URL");
}
if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535");
}
