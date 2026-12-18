# Telegram Bot Architecture Guidelines for Agents

The bot runs as a Node.js HTTP server with Hono. The entry point, `src/index.mjs`, starts the server and registers the Telegram webhook through `telegramApiClient`.

## Layer responsibilities

| Layer | Modules | Responsibility |
| --- | --- | --- |
| `src/presentation/` | `httpApp.mjs`, `telegramWebhookRoutes.mjs`, presenters | Mounts the webhook routes on the main Hono app. The Telegram route validates the webhook secret, extracts input from incoming updates, and dispatches to use cases. Presenters format user-facing text. |
| `src/application/` | Command and message use cases | Applies business rules, fetches external data through adapters, and decides which messages to send and to whom. |
| `src/adapters/` | `telegramApiClient.mjs`, `weatherApiClient.mjs`, `frankfurterApiClient.mjs` | Builds HTTP requests to external APIs and validates their responses. |

## Development rules

- Add use cases to `src/application/`, webhook handlers and presenters to `src/presentation/`, and external API integrations to `src/adapters/`.
- Define each use case, presenter, and API client as an object literal in its own module with a named export. Match the filename to the object name and use the `UseCase` suffix for use cases and `Presenter` for presenters.
- Import concrete objects directly. Webhook handlers call application use cases and pass only the inputs they need, such as `chatId` and `city`.
- Each use case calls its presenter directly to get text and sends it through `telegramApiClient`. A use case may send multiple messages to different recipients. Keep delivery decisions out of the router.
- Presenters return strings and own wording, emoji, number formatting and layout. Keep calculations and business decisions in use cases. Presenters never call adapters.
- Route plain text, unknown commands and non-text messages to `unrecognizedMessageUseCase`. Show only `/convert` and `/weather` in the help message.
- Keep the design to three layers. Avoid classes, factories, dependency inversion, separate entities, and interfaces.

## Documentation

- [README.md](README.md) lists the bot commands.
- [docs/C4/](docs/C4/) contains the context, container and deployment diagrams.
- Keep one [component diagram](docs/C4/components/) per use case. Match the filename to the business scenario in `docs/use-cases/user/` without the `uc-` prefix.
