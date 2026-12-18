# Telegram Bot Architecture Guidelines for Agents

The bot runs as a Node.js HTTP server with Hono. The entry point, `src/index.mjs`, starts the server and registers the Telegram webhook through `telegramApiClient`.

## Layer responsibilities

| Layer | Modules | Responsibility |
| --- | --- | --- |
| `src/presentation/` | `httpApp.mjs`, `telegramWebhookRoutes.mjs` | Mounts the webhook routes on the main Hono app. The Telegram route validates the webhook secret, extracts input from incoming updates, and dispatches to use cases. |
| `src/application/` | Command and message use cases | Implements bot behavior, composes replies, and calls adapters for external data and message delivery. |
| `src/adapters/` | `telegramApiClient.mjs`, `weatherApiClient.mjs`, `frankfurterApiClient.mjs` | Builds HTTP requests to external APIs and validates their responses. |

## Development rules

- Add use cases to `src/application/`, incoming update handling to `src/presentation/`, and external API integrations to `src/adapters/`.
- Define each use case and API client as an object literal in its own module with a named export. Match the filename to the object name and use the `UseCase` suffix for use cases.
- Import concrete objects directly. Webhook handlers call application use cases and pass only the inputs they need, such as `chatId` and `city`. Use cases send replies through `telegramApiClient`.
- Route plain text, unknown commands and non-text messages to `unrecognizedMessageUseCase`. Show only `/convert` and `/weather` in the help message.
- Keep the design to three layers. Avoid classes, factories, dependency inversion, separate entities, and interfaces.

## Documentation

- [README.md](README.md) lists the bot commands.
- [docs/C4/](docs/C4/) contains the context, container, component, and deployment diagrams.
