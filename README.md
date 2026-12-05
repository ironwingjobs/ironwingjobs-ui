# Ironwing Jobs

Recruitment and staffing services website built with React, TypeScript, and Vite.

## Development

Requires Node.js compatible with the installed Vite version.

```sh
npm install
npm run dev
```

Contact form delivery uses EmailJS. Copy `.env.example` to `.env.local` and set
the EmailJS service ID, template ID, and public key.

## EmailJS template

Set **To Email** to your recruiting inbox, **Reply To** to `{{email}}`, and use
a subject such as `New candidate inquiry: {{fullName}}`. Use these variables in
the message content:

```text
New candidate inquiry

Full Name: {{fullName}}
Email: {{email}}
Phone: {{phone}}
Department / Industry: {{department}}
Years of Experience: {{yearsOfExperience}}

Message:
{{message}}
```

Use the EmailJS service's configured sender address for **From Email**; the
applicant's address belongs in **Reply To**.

## Production

```sh
npm run lint
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static hosting provider. EmailJS
configuration values prefixed with `VITE_` are included in the browser build;
use only the EmailJS public key here, never a private credential.
