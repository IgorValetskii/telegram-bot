# Telegram Bot Architecture Guidelines for Agents

The bot runs as a Node.js HTTP server with Hono. The entry point, `src/index.mjs`, starts the server and registers the Telegram webhook through `telegramApiClient`.

## Layer responsibilities

| Layer | Modules | Responsibility |
| --- | --- | --- |
| `src/presentation/` | `httpApp.mjs`, `telegramWebhookRoutes.mjs`, presenters | Mounts the webhook routes on the main Hono app. The Telegram route validates the webhook secret, extracts input from incoming updates, and dispatches to use cases. Presenters format user-facing text. |
| `src/application/` | Command and message use cases | Applies business rules, fetches external data through adapters, and decides which messages to send and to whom. |
| `src/adapters/` | `telegramApiClient.mjs`, `weatherApiClient.mjs`, `frankfurterApiClient.mjs`, `jokeApiClient.mjs`, `dogApiClient.mjs` | Builds HTTP requests to external APIs and validates their responses. |

## Development rules

- Add use cases to `src/application/`, webhook handlers and presenters to `src/presentation/`, and external API integrations to `src/adapters/`.
- Define each use case, presenter, and API client as an object literal in its own module with a named export. Match the filename to the object name. Use the `UseCase` suffix for use cases.
- Route plain text, unknown commands and non-text messages to `unrecognizedMessageUseCase`. List `/start`, `/convert`, `/weather`, `/joke` and `/dog` in the help message.
- At this stage, keep the three-layer design and import concrete objects directly. Avoid classes, factories, dependency inversion, separate entities, and interfaces.

## Dependency rules

- Webhook handlers in `presentation/` parse commands and call use cases in `application/` with only the inputs they need, such as `chatId` and `city`.
- Keep positional argument arrays in the router. Pass named inputs to use cases. For `/joke`, pass the full category text or `null` when omitted so the use case can reject extra words.
- Translate provider-specific responses in adapters. For example, `jokeApiClient` maps HTTP 400 with code 106 to `null` and rejects malformed or unsafe responses. The use case chooses the reply for each outcome.
- Use cases call API clients in `adapters/`. Each use case decides which messages to send and to whom, gets the text from its presenter, and sends it through `telegramApiClient`. A use case may send multiple messages to different recipients.
- For media commands, keep retrieval and delivery failures separate. The provider adapter validates the media URL. The use case passes it to the Telegram adapter and requests error text from its presenter only if needed.
- `application/` must never import from `presentation/` except for one temporary exception. Each use case may import only its own presenter. Remove this exception once use cases depend on presenter ports.

## Presenter conventions

- Define one presenter per use case in `src/presentation/<scenario>Presenter.mjs`. For example, `convertCurrencyUseCase` uses the named export `convertCurrencyPresenter` from `convertCurrencyPresenter.mjs`.
- Name methods after business outcomes, such as `converted`, `unknownCurrency`, and `ratesUnavailable`. Methods accept plain data and return only strings.
- Presenters own wording, emoji, number formatting, and layout. They perform no I/O and never call adapters. Keep calculations and business decisions in use cases so the move to presenter ports is mechanical.

## Planned evolution

### Current compromises

- Each use case accepts a Telegram `chatId` and imports `telegramApiClient` directly. A REST endpoint cannot reuse the scenario independently of Telegram delivery.
- Importing a concrete presenter creates a temporary dependency from `application/` to `presentation/`.

### Target architecture

- Define presenter and message delivery ports (interfaces) in `application/`. Implement them in the infrastructure layer. Use cases will depend on these ports, eliminating the `application/` → `presentation/` dependency.
- Replace `chatId` in use case inputs with a channel-neutral `recipientId`.

## Documentation

- [README.md](README.md) lists the bot commands.
- [docs/C4/](docs/C4/) contains the context, container and deployment diagrams.
- Keep one [component diagram](docs/C4/components/) per use case. Match the filename to the business scenario in `docs/use-cases/user/` without the `uc-` prefix.
