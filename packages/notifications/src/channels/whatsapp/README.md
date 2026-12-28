# WhatsApp Notification Channel

The WhatsApp Channel delivers high-priority conversational messages and media notifications using the Twilio Messaging API for WhatsApp. Dispatched logs record `provider: 'whatsapp_twilio'`.

---

## Architectural Workflow

1. **Recipient Formatting:** `PhoneValidationService.normalizePhoneNumber()` converts phone numbers to canonical E.164 format via `libphonenumber-js` (default country: `'EG'`) and ensures the `whatsapp:` URI prefix is present (e.g. `whatsapp:+201012345678`).
2. **Sender Identification:** Defaults to `TWILIO_WHATSAPP_NUMBER` (auto-prefixed with `whatsapp:` if omitted), or `channelOptions.from`.
3. **Rich Media Delivery:** Supports attachments (JPEG, PNG, PDF) via public HTTPS URLs using `mediaUrl` (passed through `...restOptions` to Twilio `messages.create()`).

---

## Configuration Reference

```env
# Twilio Authentication
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Registered WhatsApp Business Number (or Twilio Sandbox Number)
TWILIO_WHATSAPP_NUMBER=+14155238886
```

---

## Channel Options (`channelOptions`)

| Property | Type | Description |
| :--- | :--- | :--- |
| `from` | `string` | Custom approved WhatsApp sender number (overrides `TWILIO_WHATSAPP_NUMBER`). |
| `accountSid` | `string` | Per-message Twilio Account SID override. |
| `authToken` | `string` | Per-message Twilio Auth Token override. |
| `mediaUrl` | `string \| string[]` | Public URL(s) pointing to media files (JPEG, PNG, PDF) to attach (forwarded to Twilio). |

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
export class DeliveryService {
  constructor(private readonly notificationService: NotificationService) {}

  async notifyDriverDispatched(
    customerPhone: string,
    trackingUrl: string,
    orderReceiptUrl: string,
  ) {
    await this.notificationService.send(ChannelType.WHATSAPP, {
      recipientId: customerPhone,
      category: NotificationCategory.TRANSACTIONAL,
      body: `Your delivery is on its way! Track driver location live: ${trackingUrl}`,
      channelOptions: {
        mediaUrl: [orderReceiptUrl],
      },
    });
  }
}
```
