# Contact Form Setup

The contact form posts to `POST /api/contact` and supports two providers:

- Resend (preferred)
- SendGrid (fallback)

## 1. Add environment variables

Create a local `.env.local` from `.env.example` and set:

- `CONTACT_FROM_EMAIL`
- `CONTACT_TO_EMAIL`
- `RESEND_API_KEY` or `SENDGRID_API_KEY`

## 2. Provider selection

The API route auto-selects providers in this order:

1. `RESEND_API_KEY`
2. `SENDGRID_API_KEY`

If both are missing, the endpoint returns `500`.

## 3. Validation and safeguards

The API enforces:

- Field validation for name/email/subject/message
- Honeypot spam field (`website`)
- In-memory IP rate limit (5 requests / 10 minutes)

## 4. Test locally

Run:

```bash
npm run dev
```

Submit the form at `/contact` and verify message delivery in your provider dashboard.
