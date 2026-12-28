# OneSignal Notification Channel

The OneSignal Channel integrates with the OneSignal REST API (`@onesignal/node-onesignal`) for unified push notification delivery across iOS, Android, macOS, Windows, and web browsers.

---

## Architectural Features

- **Flexible Targeting:** Checks `channelOptions.include_aliases`, `channelOptions.included_segments`, and `channelOptions.include_subscription_ids` in order; when none are provided, defaults to `include_subscription_ids: [message.recipientId]`.
- **Localized Payload:** Sets `contents: { [message.lang || 'en']: message.body }` (and `headings` from `message.title` when present).
- **Deep Linking & Rich Push:** Remaining properties in `channelOptions` are spread directly onto the OneSignal v5 `Notification` payload using OneSignal's **snake_case** field names.

---

## Configuration Reference

```env
# OneSignal App Configuration
ONESIGNAL_APP_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
ONESIGNAL_REST_API_KEY=os_v2_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

## Channel Options (`channelOptions`)

| Property | Type | Description |
| :--- | :--- | :--- |
| `appId` | `string` | Per-message OneSignal App ID override. |
| `restApiKey` | `string` | Per-message OneSignal REST API key override. |
| `include_aliases` | `Record<string, string[]>` | Target by alias (e.g. `{ external_id: [userId] }`). |
| `included_segments` | `string[]` | Target OneSignal segments (e.g. `['Active Users']`). |
| `include_subscription_ids` | `string[]` | Target explicit subscription IDs (default fallback uses `[recipientId]`). |
| `url` | `string` | URL to open when the user clicks the notification. |
| `data` | `Record<string, any>` | Custom key-value payload sent to the client app SDK. |
| `buttons` | `Array<{ id: string; text: string; icon?: string }>` | Interactive action buttons. |
| `big_picture` | `string` | Rich push image URL (OneSignal v5 **snake_case** key). |

> **Tip:** Set `message.title` (not `message.subject`) for the notification heading and `message.lang` (default `'en'`) for the language key in `contents` / `headings`.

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
export class MarketingCampaignService {
  constructor(private readonly notificationService: NotificationService) {}

  async sendPromotionalPush(userId: string, campaignPromoCode: string) {
    await this.notificationService.send(ChannelType.ONESIGNAL, {
      recipientId: userId,
      category: NotificationCategory.MARKETING,
      lang: 'en',
      title: 'Flash Sale: 50% Off Today Only!',
      body: `Use promo code ${campaignPromoCode} at checkout.`,
      channelOptions: {
        include_aliases: { external_id: [userId] },
        url: 'https://yourdomain.com/store/flash-sale',
        data: { promoCode: campaignPromoCode },
        big_picture: 'https://cdn.yourdomain.com/banners/promo-banner.jpg',
      },
    });
  }
}
```
