# Alien’s Aileen

**Korean communication training based on relationship and social context.**

## The problem

Most language products answer:

> “Is this sentence grammatically correct?”

Alien’s Aileen focuses on:

> “Is this the right Korean for this person?”

Korean changes according to hierarchy, intimacy, distance, and social role.
A sentence that is technically correct can still feel cold, overly familiar,
or socially miscalibrated when it is addressed to the wrong person.

## How it works

The product models communication as an intention plus relationship and context.

One intention:

> “Can you help me?”

Possible relationships:

- friend
- manager
- professor

The underlying goal remains the same, but the expression changes for each
relationship. The production system is called the **Multiplier System**.

This repository demonstrates that architecture with one deliberately small,
synthetic lesson. It does not contain the full proprietary curriculum or
relationship dataset.

## Product

- Live product: [aliensaileenapp.xyz](https://aliensaileenapp.xyz)
- Company: [aliensaileen.xyz](https://aliensaileen.xyz)
- YouTube: [@aliensaileen](https://www.youtube.com/@aliensaileen)

## Current stack

- Next.js
- TypeScript
- Tailwind CSS
- Supabase
- Vercel
- OpenAI
- GA4

## What I built

I designed the product architecture, curriculum system, relationship model,
user flow, and content structure, and built and operate the current MVP using
Next.js, TypeScript, Supabase, Vercel, OpenAI tools, and AI coding assistants.

This showcase focuses on the engineering boundaries behind the product:
typed lesson content, relationship-aware rendering, server-side AI access,
authentication, validation, rate limiting, and row-level data isolation.

## Architecture

```text
User
 ↓
Next.js UI
 ↓
Relationship / Context Layer
 ↓
Lesson Engine
 ↓
Authenticated + rate-limited AI Feedback API
 ↓
OpenAI

Authentication / example progress
 ↓
Supabase
```

The UI consumes a typed lesson contract rather than hard-coding lesson
sections. AI requests pass through an authenticated server endpoint with
request validation, length limits, allowed roles, generic errors, and a
replaceable rate-limit interface. Supabase is accessed with public
anon/publishable configuration plus server-verified sessions.

Proprietary content datasets and production prompts are intentionally excluded.

## Repository scope

> This is a sanitized public engineering showcase. The production repository,
> proprietary curriculum, complete relationship datasets, production prompts,
> user data, and production database configuration remain private.

Included:

- one synthetic relationship-based lesson;
- a reduced three-relationship example;
- reusable UI and typed content contracts;
- safe OAuth redirect handling;
- an authenticated, validated, rate-limited AI route example;
- Supabase browser/server client patterns;
- a simplified RLS migration;
- tests, CI, and dependency automation.

Not included:

- production lesson content or audio;
- complete Multiplier mappings or tone-calibration data;
- production prompt engineering;
- user, interview, waitlist, or analytics data;
- internal strategy, deployment, or investor documents;
- production database schema or credentials.

## Running locally

Requirements:

- Node.js 20.9 or newer
- npm

```bash
git clone https://github.com/vineyardgr0-sudo/aliensaileen-public.git
cd aliensaileen-public
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The landing page, sample lesson, tests, and production build do not require
external credentials. Supabase authentication and AI feedback remain disabled
until their environment variables are configured.

Environment variables:

```env
# Public browser configuration
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_GA_ID=

# Server-only configuration
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
```

The public Supabase migration is a simplified example of ownership-based RLS.
It is not the full production schema and should be reviewed for the target
project before use.

## Verification

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm audit
```

## Security

- Secrets are read only by server code; no production credentials are present.
- Browser-exposed Supabase configuration is limited to public URL and
  anon/publishable key names.
- The example AI endpoint requires a verified user, validates request shape and
  size, restricts message roles, rate-limits calls, and returns generic errors.
- The example database migration enables RLS and scopes rows to `auth.uid()`.
- The in-memory limiter is illustrative; a production serverless deployment
  should inject a distributed durable implementation.

Please follow [SECURITY.md](SECURITY.md) for private vulnerability disclosure.

## License

No reuse license has been selected for this showcase yet. Visibility on GitHub
does not by itself grant permission to copy, modify, or redistribute the code.
