# Generic HTTP Webhook Notification Channel

The Generic Webhook Channel delivers outbound HTTP and HTTPS webhook notifications to third-party endpoints, microservices, and automation systems.

---

## Security & Anti-SSRF Defense

1. **DNS Rebinding & TOCTOU Protection:** Validates the target URL (`message.recipientId`) with `SsrfValidator.validateUrl()` and executes requests through `SafeAgentFactory.createAgents()`, which checks resolved IP addresses immediately before opening TCP sockets.
2. **Blocked IP Ranges:** Rejects `localhost`, loopback (`127.0.0.0/8`, `::1`, `::`), RFC 1918 private networks (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), link-local / cloud metadata (`169.254.0.0/16`, `fe80::/10`), IPv6 ULA (`fc00::/7`), CGNAT (`100.64.0.0/10`), and `0.0.0.0/8`.
3. **HMAC SHA-256 Signatures:** When a signing secret is configured (`channelOptions.signingSecret` or `WEBHOOK_DEFAULT_SIGNING_SECRET`), signs the JSON request body and sets `X-Webhook-Signature: <hex_digest>` (raw lowercase hex digest, **without** a `sha256=` prefix).
4. **Distributed Tracing:** Automatically propagates `traceparent`, `tracestate`, and `X-Correlation-Id`.

---

## Configuration Reference

```env
# Default Signing Secret for HMAC SHA-256 signature calculation
WEBHOOK_DEFAULT_SIGNING_SECRET=whsec_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

## Outgoing Payload Format

`WebhookChannel` wraps every notification into a structured JSON envelope:

```json
{
  "event": "notification.sent",
  "timestamp": "2026-12-25T12:00:00.000Z",
  "data": {
    "recipientId": "https://partner.example.com/webhooks/payments",
    "body": "Payment completed",
    "title": "Payment Update",
    "subject": null,
    "context": { "orderId": "ord_123" }
  }
}
```

---

## Channel Options (`channelOptions`)

| Property | Type | Description |
| :--- | :--- | :--- |
| `event` | `string` | Envelope `event` field (default: `'notification.sent'`). |
| `signingSecret` | `string` | Per-tenant HMAC SHA-256 signing secret overriding `WEBHOOK_DEFAULT_SIGNING_SECRET`. |
| `timeout` | `number` | Request timeout in milliseconds (default: `8000`). |
| `allowLocalhost` | `boolean` | Allow loopback targets during local development/testing only. |

> **Important:**
> - Target URL must be passed in `message.recipientId` (`channelOptions.webhookUrl` is not read by `WebhookChannel`).
> - Use `signingSecret` (not `secret`).
> - Custom `channelOptions.headers` are not currently forwarded by `WebhookChannel`.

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
export class PartnerWebhookService {
  constructor(private readonly notificationService: NotificationService) {}

  async dispatchPaymentEvent(
    partnerWebhookUrl: string,
    partnerSecret: string,
    transaction: Record<string, unknown>,
  ) {
    await this.notificationService.send(ChannelType.WEBHOOK, {
      recipientId: partnerWebhookUrl,
      category: NotificationCategory.TRANSACTIONAL,
      title: 'Payment Completed',
      body: 'Payment transaction succeeded.',
      context: transaction,
      channelOptions: {
        event: 'payment.completed',
        signingSecret: partnerSecret,
        timeout: 8000,
      },
    });
  }
}
```
