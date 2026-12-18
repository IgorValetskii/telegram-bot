# Telegram-bot

## Run locally

Use Node.js 20+ with pnpm 10.34.10 and copy `token.example.mjs` to `token.mjs` in the project root. Fill in the three secrets locally.

```sh
pnpm install --frozen-lockfile
pnpm start
```

Starting the bot registers the Telegram webhook. To run the tunnel in a separate terminal, use `pnpm run tunnel` with ngrok installed.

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
