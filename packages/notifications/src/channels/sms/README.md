# SMS Notification Channel

The SMS Channel provides text messaging with E.164 phone number normalization (`libphonenumber-js`), alphanumeric sender IDs (on supported gateways), and automatic failover across Twilio SMS, Vonage (formerly Nexmo), and SMS Misr.

---

## Architecture & Gateway Failover

1. **Phone Number Normalization:** `PhoneValidationService.normalizePhoneNumber()` parses and converts the recipient phone number to E.164 format (`+<CountryCode><SubscriberNumber>`) using `libphonenumber-js` (default country: `'EG'`).
2. **Provider Failover Sequence:** Built as `[primaryProvider, ...candidates]` where `candidates = ['twilio', 'vonage', 'smsmisr']` (deduplicated). With default `SMS_PROVIDER=twilio`, the order is:
   - **Twilio SMS (Default)**
   - **Vonage SMS (Secondary)**
   - **SMS Misr (Tertiary / Egypt & Regional)**
3. Errors wrapped as `NotificationClientError` skip failover. Set `channelOptions.disableFallback: true` to force a single provider.

---

## Configuration Reference

```env
# Primary Gateway Selection (default: twilio)
SMS_PROVIDER=twilio             # twilio | vonage | smsmisr

# Twilio SMS
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_SMS_NUMBER=+12025550199

# Vonage (Nexmo)
VONAGE_API_KEY=xxxxxxxx
VONAGE_API_SECRET=xxxxxxxxxxxxxxxx
VONAGE_SENDER=BTSNotify

# SMS Misr (Egypt / Regional Gateway)
SMSMISR_USERNAME=client_account_user
SMSMISR_PASSWORD=client_account_password
SMSMISR_SENDER=BrandName
SMSMISR_ENVIRONMENT=1           # 1 = Live (default), 2 = Test / Sandbox
```

---

## Channel Options (`channelOptions`)

| Property | Type | Supported By | Description |
| :--- | :--- | :--- | :--- |
| `provider` | `string` | All | Override `SMS_PROVIDER` (`'twilio'`, `'vonage'`, `'smsmisr'`). |
| `disableFallback` | `boolean` | All | Disable automatic failover to secondary providers. |
| `from` | `string` | Twilio, Vonage | Sender phone number / ID (`TwilioSmsProvider` reads `from`, **not** `sender`). |
| `sender` | `string` | SMS Misr, Vonage | Alphanumeric sender ID (`SmsMisrProvider` reads `sender`; `VonageSmsProvider` reads `from` or `sender`). |
| `language` | `number \| string` | SMS Misr | Coerced via `Number(language)`. When omitted, auto-detects Arabic (`2`) vs English (`1`). |
| `accountSid` | `string` | Twilio | Per-message Twilio Account SID override. |
| `authToken` | `string` | Twilio | Per-message Twilio Auth Token override. |
| `apiKey` | `string` | Vonage | Per-message Vonage API key override. |
| `apiSecret` | `string` | Vonage | Per-message Vonage API secret override. |
| `username` | `string` | SMS Misr | Per-message SMS Misr username override. |
| `password` | `string` | SMS Misr | Per-message SMS Misr password override. |
| `environment` | `number` | SMS Misr | Per-message environment override (`1` = Live, `2` = Test). |

> **Important:** Do not pass `sender` when routing through Twilio — `TwilioSmsProvider` reads `channelOptions.from` and spreads any remaining keys directly into `twilioClient.messages.create()`.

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
export class AuthService {
  constructor(private readonly notificationService: NotificationService) {}

  async sendVerificationOtp(phoneNumber: string, otpCode: string) {
    await this.notificationService.send(ChannelType.SMS, {
      recipientId: phoneNumber, // Local e.g. 01012345678 or E.164 +201012345678
      category: NotificationCategory.SECURITY,
      priority: NotificationPriority.CRITICAL,
      body: `Your verification code is ${otpCode}. Valid for 5 minutes. Do not share this code.`,
      channelOptions: {
        // Use `from` for Twilio (default) or `sender` for SMS Misr / Vonage
        from: '+12025550199',
      },
    });
  }
}
```
