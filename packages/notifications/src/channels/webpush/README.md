# Native Web Push Channel

The Web Push Channel delivers encrypted push messages directly to modern web browsers (Chrome, Firefox, Edge, Safari, Opera) conforming to VAPID (RFC 8292) and Web Push Message Encryption (RFC 8291) via `web-push`.

---

## Architectural Mechanics

Communicates directly with the browser's push service (Google FCM Web endpoints, Mozilla Push Service, APNs Web Push) using ECDSA P-256 VAPID keys.

When a subscription expires or is revoked, the push server returns HTTP `404` or `410`. The channel wraps that condition as `NotificationClientError` so BullMQ skips useless retries and your application can prune stale subscription records.

The target `PushSubscription` can be supplied either in `channelOptions.subscription` **or** as a JSON-stringified `PushSubscription` in `message.recipientId`.

---

## Configuration Reference

```env
# VAPID Public & Private Keys (Generated via: npx web-push generate-vapid-keys)
WEB_PUSH_PUBLIC_KEY=Bxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
WEB_PUSH_PRIVATE_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
WEB_PUSH_SUBJECT=mailto:security@yourdomain.com
```

---

## Channel Options (`channelOptions`)

| Property | Type | Description |
| :--- | :--- | :--- |
| `subscription` | `PushSubscription` | Web Push API subscription object (`endpoint`, `keys: { p256dh, auth }`). Optional if `recipientId` is JSON-stringified. |
| `icon` | `string` | Icon URL displayed on the notification popup. |
| `badge` | `string` | Monochrome badge icon URL for mobile status bars. |
| `data` | `any` | Arbitrary JSON payload passed to the service worker `push` event. |
| `actions` | `Array<{ action: string; title: string; icon?: string }>` | Interactive notification action buttons. |
| `ttl` | `number` | Time-to-live in seconds (`options.TTL`). Omitted unless explicitly provided (no default set by this channel). |
| `vapidDetails` | `{ subject: string; publicKey: string; privateKey: string }` | Per-message VAPID credentials override. |
| `headers` | `Record<string, string>` | Additional HTTP headers passed to `web-push` request options. |

> **Tip:** Set `message.title` (not `message.subject`) — `WebPushChannel` reads `message.title` (defaults to `''` when omitted).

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
export class BrowserAlertService {
  constructor(private readonly notificationService: NotificationService) {}

  async notifyBrowserSubscriber(userSubscription: any, messageText: string) {
    await this.notificationService.send(ChannelType.WEB_PUSH, {
      recipientId: userSubscription.endpoint,
      category: NotificationCategory.COMMUNITY,
      title: 'New Team Message',
      body: messageText,
      channelOptions: {
        subscription: userSubscription, // { endpoint, keys: { p256dh, auth } }
        icon: 'https://cdn.yourdomain.com/icons/chat.png',
        ttl: 86400,
        data: {
          url: '/app/inbox',
        },
        actions: [
          { action: 'open_chat', title: 'Open Chat' },
          { action: 'mark_read', title: 'Dismiss' },
        ],
      },
    });
  }
}
```
