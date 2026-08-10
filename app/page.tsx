import Link from "next/link";
import { RelationshipExample } from "@/components/RelationshipExample";
import { Nav } from "@/components/ui/Nav";

const stack = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "OpenAI",
  "Vercel",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-s0/80">
      <Nav
        right={
          <Link
            href="https://aliensaileenapp.xyz"
            className="rounded-full bg-violet px-4 py-2 text-xs font-semibold text-s0"
          >
            Live product
          </Link>
        }
      />

      <div className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
        <section className="mb-14">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-violet">
            Public engineering showcase
          </p>
          <h1 className="mb-6 max-w-3xl font-syne text-4xl font-semibold leading-tight sm:text-6xl">
            Korean changes with the person in front of you.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-t200">
            Alien&apos;s Aileen is Korean communication training based on
            relationship and social context—not grammar alone.
          </p>
        </section>

        <RelationshipExample />

        <section className="mt-14 grid gap-5 sm:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-s1 p-6">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-mint">
              Architecture
            </p>
            <p className="leading-7 text-t200">
              Typed lesson contracts separate reusable UI and lesson-engine
              behavior from private curriculum data.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-s1 p-6">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-mint">
              Security
            </p>
            <p className="leading-7 text-t200">
              Authentication, validation, rate limiting, and server-only AI
              access are explicit boundaries in the public example.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-t400">
            Current stack
          </p>
          <div className="flex flex-wrap gap-2">
            {stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-t200"
              >
                {item}
              </span>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

