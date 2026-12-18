# Telegram-bot

## Run locally

Use Node.js 20+ with pnpm 10.34.10 and a local `token.mjs` in the project root.

```sh
pnpm install --frozen-lockfile
pnpm start
```

Starting the bot registers the Telegram webhook. To run the tunnel in a separate terminal, use `pnpm run tunnel` with ngrok installed.

## Commands

- `/start` greets you and lists the available commands.
- `/weather <city>` shows the current temperature and weather conditions in the specified city. Try `/weather Minsk`.
- `/convert <amount> <currency>` converts an amount to US dollars (USD). Try `/convert 100 EUR`.
