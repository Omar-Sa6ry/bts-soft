# Firebase Cloud Messaging (FCM) Channel

The Firebase Channel delivers push notifications to Android, iOS, and Web clients via Google's `firebase-admin` SDK.

---

## Architectural Features

- **Device Token Messaging:** Requires a device registration token in `message.recipientId` (`token`). Sends `{ token, notification: { title: message.title || 'New Notification', body: message.body }, ...channelOptions }` via `admin.messaging().send()`.
- **Platform-Specific Customization:** Pass standard FCM `Message` fields (`data`, `android`, `apns`, `webpush`) in `channelOptions`.

> **Note:** Topic broadcasting (`topic` / `condition`) is not wrapped as a dedicated API; `recipientId` is always required and passed as `token`.

---

## Configuration Reference

Either provide the path to a Firebase service account JSON file **or** set all three inline credential variables:

```env
# Option 1: Path to the Firebase Service Account JSON file
FIREBASE_SERVICE_ACCOUNT_PATH=/var/secrets/firebase-service-account.json

# Option 2: Inline credentials (read directly from process.env)
PROJECT_ID=your-firebase-project-id
CLIENT_EMAIL=firebase-adminsdk@your-firebase-project-id.iam.gserviceaccount.com
PRIVATE_KEY="<YOUR_FIREBASE_PRIVATE_KEY_WITH_ESCAPED_NEWLINES>"
```

> **Note:** Google Application Default Credentials (ADC) are **not** used automatically. If neither `FIREBASE_SERVICE_ACCOUNT_PATH`, all three inline env vars (`PROJECT_ID`, `CLIENT_EMAIL`, `PRIVATE_KEY`), nor an already-initialized `firebase-admin` app (`admin.apps.length > 0`) is present, sending throws `NotificationProviderError('Firebase Admin SDK is not initialized.')`.

---

## Channel Options (`channelOptions`)

All properties in `channelOptions` are spread directly onto the FCM `Message` object:

| Property | Type | Description |
| :--- | :--- | :--- |
| `data` | `Record<string, string>` | Custom key-value payload delivered to the client application. |
| `android` | `object` | Android-specific FCM options (e.g. `notification: { channelId, sound, imageUrl }`). |
| `apns` | `object` | Apple APNs payload (e.g. `payload: { aps: { badge, sound } }`). |
| `webpush` | `object` | Webpush-specific options (e.g. `fcmOptions: { link }`). |

> **Tip:** Set `message.title` (not `message.subject`) for the notification heading — otherwise it defaults to `'New Notification'`. For an image, place `imageUrl` inside `android.notification` / `notification` rather than top-level `channelOptions`.

---

## Code Example

```typescript
import { Injectable } from '@nestjs/common';
import {
  NotificationService,
  ChannelType,
  NotificationCategory,
  NotificationPriority,
} from '@bts-soft/notifications';

@Injectable()
export class PushAlertService {
  constructor(private readonly notificationService: NotificationService) {}

  async sendOrderStatusAlert(deviceToken: string, orderId: string) {
    await this.notificationService.send(ChannelType.FIREBASE_FCM, {
      recipientId: deviceToken,
      category: NotificationCategory.TRANSACTIONAL,
      priority: NotificationPriority.HIGH,
      title: 'Order Out for Delivery',
      body: `Order #${orderId} has been picked up by the courier.`,
      channelOptions: {
        data: {
          orderId,
          action: 'OPEN_TRACKING_SCREEN',
        },
        android: {
          notification: {
            channelId: 'order_status_updates',
            sound: 'default',
            imageUrl: 'https://cdn.yourdomain.com/notifications/delivery-truck.png',
          },
        },
        apns: {
          payload: {
            aps: {
              badge: 1,
              sound: 'default',
            },
          },
        },
      },
    });
  }
}
```
