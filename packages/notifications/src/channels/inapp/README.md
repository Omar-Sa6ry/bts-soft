# In-App Notification Channel (Pusher)

The In-App Channel delivers real-time alerts to web and mobile clients over WebSockets using Pusher Channels (`pusher`).

---

## Architectural Mechanics

- **Channel Targeting:** `PusherInAppProvider` triggers events directly on the Pusher channel named by `message.recipientId` (no `private-user-` prefix is added automatically — pass `private-user-${userId}` yourself if you use private channels).
- **Default Event Name:** `'notification'` (overridable via `channelOptions.eventName` or `channelOptions.event`).
- **Event Payload:** `{ title, body, context, timestamp, ...(channelOptions?.payload || {}) }`.

---

## Configuration Reference

```env
IN_APP_PROVIDER=pusher          # Default: pusher
PUSHER_APP_ID=123456
PUSHER_KEY=xxxxxxxxxxxxxxxxxxxx
PUSHER_SECRET=xxxxxxxxxxxxxxxxxxxx
PUSHER_CLUSTER=eu               # e.g. eu, us2, ap1
```

---

## Channel Options (`channelOptions`)

| Property | Type | Description |
| :--- | :--- | :--- |
| `provider` | `string` | Override `IN_APP_PROVIDER` (default: `'pusher'`). |
| `eventName` | `string` | Pusher event name listened to on the client (default: `'notification'`). Alias: `event`. |
| `event` | `string` | Alias for `eventName`. |
| `payload` | `Record<string, any>` | Extra structured properties merged into the event payload. |
| `appId` | `string` | Per-message Pusher App ID override. |
| `key` | `string` | Per-message Pusher Key override. |
| `secret` | `string` | Per-message Pusher Secret override. |
| `cluster` | `string` | Per-message Pusher Cluster override. |

> **Tip:** Set `message.title` (not `message.subject`) for the notification title, and pass the exact Pusher channel name in `message.recipientId` (no `channelName` option is read).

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
export class CollaborationService {
  constructor(private readonly notificationService: NotificationService) {}

  async notifyDocumentShared(
    recipientUserId: string,
    documentId: string,
    sharedByName: string,
  ) {
    await this.notificationService.send(ChannelType.IN_APP, {
      recipientId: `private-user-${recipientUserId}`,
      category: NotificationCategory.COMMUNITY,
      title: 'Document Shared',
      body: `${sharedByName} shared a new document with you.`,
      channelOptions: {
        eventName: 'document:shared',
        payload: {
          documentId,
          sharedBy: sharedByName,
          sharedAt: new Date().toISOString(),
        },
      },
    });
  }
}
```
