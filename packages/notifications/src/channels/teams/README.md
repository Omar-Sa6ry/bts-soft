# Microsoft Teams Notification Channel

The Microsoft Teams Channel posts text alerts to Microsoft Teams channels via Office 365 / Power Automate Incoming Webhook connectors.

---

## Architectural Features

- **SSRF Hardening:** Dynamic webhook URLs (`channelOptions.webhookUrl` or URL `message.recipientId`) are validated with `SsrfValidator.validateUrl()`, and all outbound requests use `SafeAgentFactory.createAgents()`.
- **Trace Propagation:** Outgoing HTTP requests propagate `traceparent`, `tracestate`, and `X-Correlation-Id` headers.

---

## Configuration Reference

```env
# Default Microsoft Teams Incoming Webhook Connector URL
TEAMS_WEBHOOK_URL=https://outlook.office.com/webhook/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx@xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/IncomingWebhook/xxxxxxxx/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

---

## Payload Behavior & Channel Options (`channelOptions`)

The channel currently posts `{ text: message.body }` to the target webhook URL.

| Property | Type | Description |
| :--- | :--- | :--- |
| `webhookUrl` | `string` | Target Teams incoming webhook URL overriding `TEAMS_WEBHOOK_URL` (SSRF-validated). |
| `timeout` | `number` | Request timeout in milliseconds (default: `8000`). |
| `allowLocalhost` | `boolean` | Allow loopback targets during local development/testing only. |

> **Note:** `message.title`, `message.subject`, Adaptive Cards, `themeColor`, `sections`, and `potentialAction` are not currently forwarded by `TeamsChannel` — only `{ text: body }` is sent.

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
export class IncidentAlertService {
  constructor(private readonly notificationService: NotificationService) {}

  async reportDatabaseFailover(clusterId: string, primaryNode: string) {
    await this.notificationService.send(ChannelType.TEAMS, {
      recipientId: 'sre-channel',
      category: NotificationCategory.SYSTEM,
      body: `Cluster Failover Alert: Primary node failover completed on cluster ${clusterId}. New primary: ${primaryNode}.`,
      channelOptions: {
        timeout: 8000,
      },
    });
  }
}
```
