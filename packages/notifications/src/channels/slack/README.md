# Slack Notification Channel

The Slack Channel integrates with Slack workspaces via Slack Incoming Webhooks and the official Slack Web API (`chat.postMessage`), supporting standard text, channel overrides, and Block Kit layouts.

---

## Architectural Modes & SSRF Protection

1. **Web API Mode (`SLACK_BOT_TOKEN`):** Takes precedence over `SLACK_WEBHOOK_URL` unless a dynamic `channelOptions.webhookUrl` or URL `message.recipientId` is provided. Dispatches to channels or user conversations via `chat.postMessage`.
2. **Incoming Webhook Mode (`SLACK_WEBHOOK_URL` or dynamic webhook URL):** Posts to a Slack webhook endpoint. Dynamic webhook URLs are checked with `SsrfValidator.validateUrl()`, and all webhook HTTP requests use `SafeAgentFactory.createAgents()`.

---

## Configuration Reference

```env
# Mode 1: Bot Token (takes precedence when no dynamic webhook URL is supplied)
SLACK_BOT_TOKEN=YOUR_SLACK_BOT_TOKEN
SLACK_DEFAULT_CHANNEL=#alerts

# Mode 2: Incoming Webhook (fallback)
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/T00/B00/xxxx
```

---

## Channel Options (`channelOptions`)

The channel constructs `text` from `message.title` (when provided) + `message.body`, and forwards `channelOptions.blocks` when supplied.

| Property | Type | Description |
| :--- | :--- | :--- |
| `channel` | `string` | Target Slack channel (Web API mode, e.g. `#devops`, `C0123456789`, or `U123456`). |
| `blocks` | `Array<object>` | Slack Block Kit UI blocks. |
| `webhookUrl` | `string` | Explicit webhook URL override (forces webhook mode and is SSRF-validated). |
| `token` | `string` | Per-message Slack Bot Token override (Web API mode). |
| `timeout` | `number` | Request timeout in milliseconds (default: `8000`). |
| `allowLocalhost` | `boolean` | Allow loopback targets during local development/testing only. |

> **Note:** Legacy `attachments` and `threadTs` / `thread_ts` are not currently forwarded by `SlackChannel`.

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
export class DeploymentNotificationService {
  constructor(private readonly notificationService: NotificationService) {}

  async notifyReleaseCompleted(environment: string, releaseTag: string) {
    await this.notificationService.send(ChannelType.SLACK, {
      recipientId: '#product-releases',
      category: NotificationCategory.SYSTEM,
      title: 'Deployment Succeeded',
      body: `Release ${releaseTag} successfully deployed to ${environment}`,
      channelOptions: {
        blocks: [
          {
            type: 'header',
            text: {
              type: 'plain_text',
              text: 'Deployment Succeeded',
            },
          },
          {
            type: 'section',
            fields: [
              { type: 'mrkdwn', text: `*Environment:*\n${environment}` },
              { type: 'mrkdwn', text: `*Version:*\n${releaseTag}` },
            ],
          },
        ],
      },
    });
  }
}
```
