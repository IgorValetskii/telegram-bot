# Telegram-bot

## Run locally

Use Node.js 24 and pnpm 10.34.10. Run commands from `02-01-bot/`. Keep both env files next to `package.json`.

- `.env` can set local defaults such as `PORT=3002`.
- Copy `.env.example` to `.env.local` and fill in the four required values. Remove the optional `PORT` line if you set it in `.env`.

Set `TELEGRAM_TOKEN`, `WEATHER_API_KEY`, and `WEBHOOK_SECRET` (1–256 ASCII letters, digits, underscores or hyphens). Set `PUBLIC_URL` to your public HTTPS origin, for example `https://example.ngrok-free.dev`. The bot adds `/telegram/webhook` automatically.

Process environment variables take precedence over `.env.local`, which overrides `.env`. Both files are optional and ignored by Git. `PORT` defaults to 3002. If `PUBLIC_URL` is unset, the bot uses `RENDER_EXTERNAL_URL`. Startup fails if any required value is still missing or blank.

```sh
pnpm install --frozen-lockfile
pnpm start
```

For the [local deployment](docs/C4/04-deployment-local.puml), run `cloudflared tunnel --url http://localhost:3002` in a separate terminal before starting the bot. Replace 3002 if you changed `PORT`. Alternatively, `pnpm run tunnel` starts ngrok on port 3002. Set `PUBLIC_URL` to the tunnel's public HTTPS origin and restart the bot whenever it changes.

## Deploy on Render

Use the repository's `render.yaml` as a Blueprint. The service runs from `02-01-bot`. Render supplies `PORT` and `RENDER_EXTERNAL_URL`. Set `PUBLIC_URL` only to override the default HTTPS origin.

1. In the service dashboard, open **Environment → Secret Files** and add a file named `.env`.
2. Add the production values for `TELEGRAM_TOKEN`, `WEBHOOK_SECRET` and `WEATHER_API_KEY`, one `KEY=value` per line. If you keep a local copy in `02-01-bot/.render/.env`, copy its contents manually. Git ignores this file.
3. Check **Environment Variables** for duplicate keys, including any entered during Blueprint setup. Remove duplicates after verifying the file contents. Environment variables override the file. Keep `NODE_VERSION`.
4. Save the changes and redeploy. Node starts with `--env-file=/etc/secrets/.env` and exits before starting the server if the file is missing.

Starting a local instance with the same Telegram token replaces the deployed webhook. Use a separate bot for local testing.

## Health check

Open `/health` on the deployed service or run `curl -i http://localhost:3002/health` locally. A running server returns HTTP 200 with `{"status":"ok"}`. This public endpoint requires no credentials and makes no external API calls.

## Commands

- `/start` greets the user by name when available and shows four examples.
- `/dog` sends one random dog photo without a caption. Extra words are ignored. Each request makes a fresh selection from Dog CEO, so repeats are possible.
- `/joke` returns a random safe joke in English. Use `/joke programming` to choose a topic. Categories are Any, Programming, Misc, Dark, Pun, Spooky and Christmas. JokeAPI also accepts Coding, Development, Miscellaneous and Halloween.
- `/weather New York` shows local time, current conditions, temperature, feels-like temperature, wind and humidity.
- `/convert 100 USD EUR` converts a positive amount between two currencies and shows the rate and its date. Decimal commas and points are accepted.

Commands are case-insensitive and support the group suffix, for example `/Weather@MyBot Минск`. Other messages show the command list.

## Ручная проверка бота

Отправляйте сообщения по одному в тестовый чат. В группах замените `MyBot` на имя своего бота. Для шутки и фото проверяйте состав и формат ответа. Конкретные значения меняются.

| Сценарий и сообщение | Ожидаемый ответ |
|---|---|
| `/joke` | Одно сообщение с 😄 и безопасной шуткой на английском. Для шутки из двух частей между завязкой и развязкой одна пустая строка. |
| `/joke programming`, `/joke Coding` или в группе `/Joke@MyBot   PROGRAMMING` | Шутка о программировании в том же формате. Регистр и лишние пробелы не мешают выбору темы. |
| `/joke programming please`, `/joke 123` или `/joke тема` | «🤔 Не понял запрос.» Затем `Формат: /joke или /joke <категория>`, `Например: /joke programming` и после пустой строки «Категории: Any, Programming, Misc, Dark, Pun, Spooky, Christmas». |
| `/joke foo` | «❌ Не нашёл шуток в категории «foo».» Затем та же подсказка с категориями. |
| `/joke Dark` | Безопасная шутка, если доступна. При отсутствии совпадений — «❌ Не нашёл шуток в категории «Dark».» и подсказка с категориями. |
| `/dog`, `/dog пожалуйста` или в группе `/Dog@MyBot` | На каждую команду в тот же чат приходит одно фото собаки без подписи и отдельной ссылки. Слова после команды игнорируются. |
| Отправить `/dog` двумя отдельными сообщениями подряд, каждый раз нажимая «Отправить» | Два отдельных сообщения с фото, по одному на каждую команду. Фото могут совпасть. |
| Отправить `/dog /dog` одним сообщением или написать обе команды на разных строках одного сообщения | Одно фото. Бот игнорирует всё после первой команды `/dog` в сообщении. |
| `/joke` без категории, JokeAPI вернул HTTP 400 с `error: true` и кодом 106 | «😔 Сейчас нет доступных шуток, попробуй позже.» |
| `/joke` при сбое JokeAPI, таймауте, некорректном ответе или `safe: false` | «⚠️ Сервис шуток сейчас недоступен, попробуй позже.» Текст шутки не приходит. |
| `/dog` при сбое Dog CEO, таймауте или некорректном адресе фото | «⚠️ Сервис с фото собак сейчас недоступен, попробуй позже.» |
| `/dog`, Telegram отклоняет фото, но принимает текст | «⚠️ Не получилось отправить фото, попробуй ещё раз.» |

## C4 diagrams

- Production [system context](docs/C4/context.puml) and [containers](docs/C4/container.puml)
- Deployment on [Render](docs/C4/04-deployment-production.puml) and [local development with Cloudflare Tunnel](docs/C4/04-deployment-local.puml)

## Diagrams by use case

| Use case | User interaction | C4 components |
| --- | --- | --- |
| Start greeting | [Scenario](docs/use-cases/user/uc-start-greeting.puml) | [Components](docs/C4/components/start-greeting.puml) |
| Currency conversion | [Scenario](docs/use-cases/user/uc-convert-currency.puml) | [Components](docs/C4/components/convert-currency.puml) |
| Current weather | [Scenario](docs/use-cases/user/uc-get-weather.puml) | [Components](docs/C4/components/get-weather.puml) |
| Random joke | [Scenario](docs/use-cases/user/uc-get-joke.puml) | [Components](docs/C4/components/get-joke.puml) |
| Random dog photo | [Scenario](docs/use-cases/user/uc-get-dog-photo.puml) | [Components](docs/C4/components/get-dog-photo.puml) |
| Unrecognized message | [Scenario](docs/use-cases/user/uc-unrecognized-message.puml) | [Components](docs/C4/components/unrecognized-message.puml) |
