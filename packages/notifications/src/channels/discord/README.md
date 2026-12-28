# Discord Webhook Notification Channel

The Discord Channel delivers text notifications to Discord channels using the Discord Webhooks API.

---

## Architectural Protections & SSRF Defense

- **Dynamic URL Validation:** When a dynamic webhook URL is passed (`channelOptions.webhookUrl` or a URL in `message.recipientId`), it is validated using `SsrfValidator.validateUrl()`.
- **Safe HTTP Agent:** All outbound requests use `SafeAgentFactory.createAgents()`, which inspects resolved DNS IP addresses immediately before TCP socket creation to block loopback (`127.0.0.0/8`, `::1`), RFC 1918 private ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), link-local / cloud metadata (`169.254.0.0/16`), CGNAT (`100.64.0.0/10`), and unspecified/broadcast ranges (`0.0.0.0/8`).
- **Trace Propagation:** Propagates W3C distributed trace headers (`traceparent`, `tracestate`, `X-Correlation-Id`).

---

## Configuration Reference

```env
# Default Discord Webhook URL
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/1234567890/ABCdefGhIJKlmNoPQRsTUVwxyZ
```

---

## Payload Behavior & Channel Options (`channelOptions`)

The channel currently posts `{ content: message.body }` to the target webhook URL.

| Property | Type | Description |
| :--- | :--- | :--- |
| `webhookUrl` | `string` | Custom target Discord webhook URL overriding `DISCORD_WEBHOOK_URL` (validated by `SsrfValidator`). |
| `timeout` | `number` | Request timeout in milliseconds (default: `8000`). |
| `allowLocalhost` | `boolean` | Allow loopback targets during local development/testing only. |

> **Note:** Rich embeds, `username`, `avatarUrl`, and `tts` are not currently forwarded by `DiscordChannel` — only `{ content: body }` is sent.

---

## Code Example

```typescript
import { Injectable } from '@nestjs/common';
import {
  NotificationService,
  ChannelType,
  NotificationCategory,
} from '@bts-soft/notifications';

@Injectable()
export class DevOpsAlertService {
  constructor(private readonly notificationService: NotificationService) {}

  async alertCriticalFailure(serviceName: string, errorMessage: string) {
    await this.notificationService.send(ChannelType.DISCORD, {
      recipientId: 'ops-alerts-channel', // Or pass a custom Discord webhook URL
      category: NotificationCategory.SYSTEM,
      body: `**Critical Incident in ${serviceName}**\n${errorMessage}`,
      channelOptions: {
        timeout: 8000,
      },
    });
  }
}
```
