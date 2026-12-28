# Telegram Notification Channel

The Telegram Channel integrates with the Telegram Bot API (`node-telegram-bot-api`), supporting direct user alerts, Markdown/HTML formatting, and interactive user account linking through `TelegramModule`, `TelegramService`, and `TelegramController`.

---

## Capabilities & Architecture

- **Direct Chat & Group Delivery:** Sends notifications to individual users (`chat_id`), groups, or channels.
- **Account Linking & Token Verification:** Ships `TelegramModule`, `TelegramService`, `TelegramController`, `TELEGRAM_USER_REPOSITORY`, and webhook DTOs (`TelegramWebhookDto`, `TelegramMessageDto`, `TelegramChatDto`) allowing end-users to link their application profile to Telegram by sending a short-lived authorization token to the bot.
- **Telegram Formatting Options:** Defaults to `parse_mode: 'Markdown'`, and spreads all remaining `channelOptions` directly into `bot.sendMessage()` using standard Telegram Bot API **snake_case** keys.

---

## Configuration Reference

```env
# Bot token generated via @BotFather
TELEGRAM_BOT_TOKEN=123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ
```

---

## Channel Options (`channelOptions`)

| Property | Type | Description |
| :--- | :--- | :--- |
| `botToken` | `string` | Per-message Telegram Bot API token override. |
| `parse_mode` | `'HTML' \| 'Markdown' \| 'MarkdownV2'` | Text formatting parse mode (default: `'Markdown'`). Must use **snake_case**. |
| `disable_web_page_preview` | `boolean` | Disables automatic link previews for URLs in the body (forwarded to Telegram Bot API). |
| `disable_notification` | `boolean` | Sends the message silently without triggering a sound (forwarded to Telegram Bot API). |

> **Important:** `TelegramChannel` passes `...restOptions` straight to `bot.sendMessage(chatId, body, { parse_mode: 'Markdown', ...restOptions })`. Use Telegram's **snake_case** names (`parse_mode`, `disable_web_page_preview`, `disable_notification`), not camelCase.

---

## Code Example: Sending Notifications

```typescript
import { Injectable } from '@nestjs/common';
import {
  NotificationService,
  ChannelType,
  NotificationCategory,
} from '@bts-soft/notifications';

@Injectable()
export class ServerMonitorService {
  constructor(private readonly notificationService: NotificationService) {}

  async reportDeployment(chatId: string, version: string) {
    await this.notificationService.send(ChannelType.TELEGRAM, {
      recipientId: chatId,
      category: NotificationCategory.SYSTEM,
      body: `<b>Production Release Deployed</b>\nVersion: <code>${version}</code>\nStatus: <i>Healthy</i>`,
      channelOptions: {
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      },
    });
  }
}
```

---

## User Account Linking via Webhooks (`TelegramModule`)

`TelegramController` exposes two routes:
- `GET /telegram/webhook` — Webhook health / verification endpoint.
- `POST /telegram/webhook` — Processes incoming Telegram updates (`TelegramWebhookDto`).

Integration requirements:
1. Import `TelegramModule` and provide your implementation of `ITelegramUserRepository` using the `TELEGRAM_USER_REPOSITORY` token (or register via `TelegramService.setUserRepository()`).
2. Optionally call `TelegramService.setUserResponseClass()` to wrap responses.
3. Ensure your `nestjs-i18n` translations include the key `'user.TELEGRAM_SAVE'`, used by `TelegramService` when saving the linked chat ID.

When a user messages the bot with a linking token, the controller extracts the token, validates it via `TelegramService.findUserByTelegramLinkToken()`, persists the `chat_id` via `updateTelegramChatId()`, and confirms the link to the user.
