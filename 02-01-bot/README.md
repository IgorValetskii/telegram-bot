# Telegram-bot

## Run locally

Use Node.js 20.12+ (21.7+ on Node 21) with pnpm 10.34.10. Copy `.env.example` to `.env.local` in this directory.

Set `TELEGRAM_TOKEN`, `WEATHER_SECRET`, and `WEBHOOK_SECRET` (1–256 ASCII letters, digits, underscores or hyphens). Set `WEBHOOK_BASE_URL` to your public HTTPS origin, for example `https://example.ngrok-free.dev`. The bot adds `/telegram/webhook` automatically.

Process environment variables take precedence over `.env.local`, which overrides `.env`. Both files are optional and ignored by Git. Startup fails if any required value is missing or blank. Only `PORT` has a default (3002).

```sh
pnpm install --frozen-lockfile
pnpm start
```

Starting the bot registers the Telegram webhook. Run `pnpm run tunnel` in a separate terminal for port 3002. For a custom port, run `ngrok http <port>`. Update `WEBHOOK_BASE_URL` and restart the bot whenever the public URL changes.

## Commands

- `/start` greets the user by name when available and shows two examples.
- `/weather New York` shows local time, current conditions, temperature, feels-like temperature, wind and humidity.
- `/convert 100 USD EUR` converts a positive amount between two currencies and shows the rate and its date. Decimal commas and points are accepted.

Commands are case-insensitive and support the group suffix, for example `/Weather@MyBot Минск`. Other messages show the two available actions.

## Diagrams by use case

| Use case | User interaction | C4 components |
| --- | --- | --- |
| Start greeting | [Scenario](docs/use-cases/user/uc-start-greeting.puml) | [Components](docs/C4/components/start-greeting.puml) |
| Currency conversion | [Scenario](docs/use-cases/user/uc-convert-currency.puml) | [Components](docs/C4/components/convert-currency.puml) |
| Current weather | [Scenario](docs/use-cases/user/uc-get-weather.puml) | [Components](docs/C4/components/get-weather.puml) |
| Unrecognized message | [Scenario](docs/use-cases/user/uc-unrecognized-message.puml) | [Components](docs/C4/components/unrecognized-message.puml) |
