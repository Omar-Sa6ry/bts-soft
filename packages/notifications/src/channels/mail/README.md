# Email Notification Channel

The Email Channel provides multi-provider email delivery for NestJS applications with automatic failover across Nodemailer (SMTP), Amazon Simple Email Service (AWS SES), and Twilio SendGrid.

---

## Architecture & Failover Mechanics

The fallback chain is built as `[primaryProvider, ...candidates]` where `candidates = ['ses', 'twilio', 'nodemailer']` (deduplicated).

- **Default (`EMAIL_PROVIDER=nodemailer`):** `nodemailer` -> `ses` -> `twilio` (SendGrid)
- **With `EMAIL_PROVIDER=ses`:** `ses` -> `twilio` (SendGrid) -> `nodemailer`
- **With `EMAIL_PROVIDER=sendgrid` (or `twilio`):** `twilio` (SendGrid) -> `ses` -> `nodemailer`

Accepted `EMAIL_PROVIDER` / `channelOptions.provider` values:
- AWS SES: `'ses'`, `'aws'`, `'aws-ses'`
- SendGrid REST API: `'sendgrid'`, `'twilio'`
- Nodemailer SMTP: `'nodemailer'` (default fallback for any other value)

Errors wrapped as `NotificationClientError` (such as invalid email addresses or non-retryable 4xx client errors; AWS SES `ThrottlingException` is excluded) do **not** trigger fallback providers. Set `channelOptions.disableFallback: true` to force a single provider.

---

## Configuration Reference

Configure the environment variables for your active provider(s):

```env
# Primary Provider Selection (default: nodemailer)
EMAIL_PROVIDER=nodemailer       # nodemailer | ses | sendgrid | twilio
EMAIL_SENDER=notifications@yourdomain.com  # Falls back to EMAIL_USER if unset

# Nodemailer / Standard SMTP
EMAIL_HOST=smtp.mailgun.org
EMAIL_PORT=587
EMAIL_USER=postmaster@yourdomain.com
EMAIL_PASS=smtp_secret_password
EMAIL_SERVICE=                  # Optional: gmail | hotmail | etc.

# AWS Simple Email Service (SES)
AWS_SES_ACCESS_KEY_ID=AKIAxxxxxxxxxxxx
AWS_SES_SECRET_ACCESS_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
AWS_SES_REGION=us-east-1

# Twilio SendGrid (v3 REST API — not SMTP)
SENDGRID_API_KEY=SG.xxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

## Top-Level `NotificationMessage` Fields for Email

Pass recipient routing fields and attachments at the **top level** of `NotificationMessage` (so all three providers — Nodemailer, AWS SES, and SendGrid — receive them consistently):

| Property | Type | Description |
| :--- | :--- | :--- |
| `recipientId` | `string` | Primary recipient email address (`to`). |
| `subject` | `string` | Email subject line. |
| `body` | `string` | Plain-text body (or template string / i18n key). |
| `cc` | `string \| string[]` | Carbon copy recipient address(es). |
| `bcc` | `string \| string[]` | Blind carbon copy recipient address(es). |
| `replyTo` | `string` | Reply-To email address. |
| `attachments` | `NotificationAttachment[]` | Objects with `{ filename, content?, path?, contentType?, encoding?, disposition?, cid? }`. |

## Channel Options (`channelOptions`)

| Property | Type | Supported By | Description |
| :--- | :--- | :--- | :--- |
| `provider` | `string` | All | Override `EMAIL_PROVIDER` (`'nodemailer'`, `'ses'`, `'aws'`, `'aws-ses'`, `'sendgrid'`, `'twilio'`). |
| `disableFallback` | `boolean` | All | Disable automatic failover to secondary providers. |
| `htmlTemplate` | `string` | All | Custom HTML body string (overrides plain-text HTML wrapper when provided). |
| `from` | `string` | All | Override default `EMAIL_SENDER`. |
| `smtpConfig` | `object` | Nodemailer | Per-message Nodemailer transport config override. |
| `apiKey` | `string` | SendGrid | Per-message SendGrid API key override. |
| `sendgridOptions` | `object` | SendGrid | Extra fields passed to the SendGrid v3 REST payload. |
| `awsAccessKeyId` | `string` | AWS SES | Per-message AWS access key override. |
| `awsSecretAccessKey` | `string` | AWS SES | Per-message AWS secret key override. |
| `awsRegion` | `string` | AWS SES | Per-message AWS region override. |
| `headers` | `Record<string, string>` | Nodemailer only | Extra SMTP options/headers passed via `...restOptions` (ignored by SES and SendGrid providers). |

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
export class AccountService {
  constructor(private readonly notificationService: NotificationService) {}

  async sendInvoice(userEmail: string, invoicePdfBuffer: Buffer) {
    await this.notificationService.send(ChannelType.EMAIL, {
      recipientId: userEmail,
      category: NotificationCategory.TRANSACTIONAL,
      priority: NotificationPriority.HIGH,
      subject: 'Your Monthly Invoice (#INV-2026-11)',
      body: 'Thank you for your business. Please find your invoice attached.',
      replyTo: 'billing@yourdomain.com',
      attachments: [
        {
          filename: 'invoice-2026-11.pdf',
          content: invoicePdfBuffer,
          contentType: 'application/pdf',
        },
      ],
      channelOptions: {
        htmlTemplate: '<p>Thank you for your business. Please find your invoice attached.</p>',
      },
    });
  }
}
```

---

## Delivery Receipts & Webhook Handling

External bounce, open, and delivery notifications from AWS SES (via SNS/HTTPS) or SendGrid Event Webhooks (`TwilioMailProvider` records `provider: 'sendgrid'`) can be ingested with `NotificationDeliveryReceiptService`:

```typescript
@Post('webhooks/email/sendgrid')
async handleSendgridEvents(@Body() events: Array<any>) {
  const statusMap: Record<string, 'delivered' | 'bounced' | 'opened' | 'failed'> = {
    delivered: 'delivered',
    bounce: 'bounced',
    open: 'opened',
  };

  for (const event of events) {
    await this.dlrService.processReceipt({
      provider: 'sendgrid',
      providerMessageId: event.sg_message_id,
      status: statusMap[event.event] ?? 'failed',
      reason: event.reason,
      timestamp: new Date(event.timestamp * 1000),
      rawPayload: event,
    });
  }
  return { status: 'ok' };
}
```
