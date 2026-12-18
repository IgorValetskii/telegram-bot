# Telegram Bot Architecture Guidelines for Agents

Use `../01-03-layered-architecture` as the reference when extending the bot. Follow a lightweight three-layer architecture with clear responsibilities and names drawn from Clean Architecture. `../01-01-simplest-bot` serves as a minimal example.

## Layer responsibilities

| Layer | Current module | Responsibility |
| --- | --- | --- |
| `presentation/` | `telegramPollingServer.mjs` | Starts polling, tracks the update offset, extracts input from incoming updates, and invokes application use cases. |
| `application/` | `echoMessageUseCase.mjs` | Implements bot behavior, such as composing the echo response, using the inputs required by the use case. |
| `adapters/` | `telegramApiClient.mjs` | Sends HTTP requests to Telegram, builds Bot API parameters, and checks API responses. |

## Development rules

- Add use cases to `application/`, incoming update handling to `presentation/`, and external API integrations to `adapters/`.
- Create each object directly as an object literal in its own module and use a named export. Match the filename to the object name and use the `UseCase` suffix for use cases.
- Import concrete objects directly. Presentation may call application use cases and fetch updates through the Telegram adapter. Application use cases may call the adapter to send messages. Pass only the data the receiving layer needs, such as `chatId` and `text`.
- Keep the design to three layers. Avoid classes, factories, dependency inversion, separate entities, and interfaces.
- Keep `index.mjs` as the entry point that imports and starts `telegramPollingServer`.
