# Facebook Messenger Notification Channel

The Facebook Messenger Channel sends direct messages to Facebook users through the Meta Graph Send API (default version `v18.0`).

---

## Capabilities & Architectural Flow

- **Page-Scoped User ID (PSID) Targeting:** Addresses messages to PSIDs acquired via Facebook Login or user-initiated conversations.
- **Direct Graph API Payload:** Posts `{ recipient: { id: message.recipientId }, message: { text: message.body }, ...message.channelOptions }` directly to `https://graph.facebook.com/${version}/me/messages`.

---

## Configuration Reference

```env
# Meta Graph API Page Credentials
FB_PAGE_ACCESS_TOKEN=EAAGxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
FB_GRAPH_API_VERSION=v18.0      # Default: v18.0
```

---

## Channel Options (`channelOptions`)

Because `channelOptions` is spread at the **top level** of the Graph API request body, use Meta Graph API's **snake_case** field names:

| Property | Type | Description |
| :--- | :--- | :--- |
| `messaging_type` | `'RESPONSE' \| 'UPDATE' \| 'MESSAGE_TAG'` | Meta messaging type flag (top-level snake_case key). |
| `tag` | `string` | Meta message tag when `messaging_type` is `'MESSAGE_TAG'` (e.g. `'POST_PURCHASE_UPDATE'`). |
| `message` | `object` | Overrides the default `{ text: body }` object (required when attaching `quick_replies` or `attachment`, since Meta expects them nested inside `message`). |

> **Important:** Do **not** pass `messagingType`, `quickReplies`, or top-level `attachment` — Meta Graph API expects `messaging_type` at the top level and `quick_replies` / `attachment` nested inside `message`.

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
export class OrderBotService {
  constructor(private readonly notificationService: NotificationService) {}

  async notifyOrderShipped(
    userPsid: string,
    orderNumber: string,
    trackingNumber: string,
  ) {
    const body = `Your order #${orderNumber} has shipped! Tracking number: ${trackingNumber}`;

    await this.notificationService.send(ChannelType.MESSENGER, {
      recipientId: userPsid, // Page-Scoped ID (PSID)
      category: NotificationCategory.TRANSACTIONAL,
      body,
      channelOptions: {
        messaging_type: 'MESSAGE_TAG',
        tag: 'POST_PURCHASE_UPDATE',
        message: {
          text: body,
          quick_replies: [
            {
              content_type: 'text',
              title: 'Track Shipment',
              payload: `TRACK_${orderNumber}`,
            },
          ],
        },
      },
    });
  }
}
```
