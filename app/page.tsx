import { GreetingCard } from "@/components/GreetingCard";
import { Memories } from "@/components/Memories";
import { MusicToggle } from "@/components/MusicToggle";
import { Reveal } from "@/components/Reveal";
import { birthday } from "@/lib/birthday";

export default function Home() {
  return (
    <div className="min-h-dvh">
      <header className="flex items-start justify-between px-5 pt-6 sm:px-10 lg:px-16">
        <div>
          <p className="text-[11px] tracking-[0.24em] text-[var(--accent)] uppercase">{birthday.dateLabel}</p>
          <p className="mt-1 font-serif text-lg text-[var(--ink)]">{birthday.recipientName}</p>
        </div>
        <MusicToggle />
      </header>

      <main>
        <section id="awal" className="px-5 pt-20 pb-24 sm:px-10 sm:pt-28 sm:pb-32 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-[11px] tracking-[0.24em] text-[var(--muted)] uppercase">{birthday.introEyebrow}</p>
            <h1 className="mt-6 max-w-4xl font-serif text-[clamp(3.6rem,12vw,8.5rem)] leading-[0.86] tracking-[-0.03em] text-[var(--ink)]">
              <Reveal>Happy</Reveal>
              <Reveal delay={90}>Birthday</Reveal>
            </h1>
            <div className="mt-12 grid gap-8 border-t border-[var(--line)] pt-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)]">
              <p className="max-w-md text-base leading-8 text-[var(--muted)] sm:text-lg">{birthday.introBody}</p>
              <p className="max-w-sm text-sm leading-7 text-[var(--ink)] sm:justify-self-end sm:text-right">
                {birthday.birthdayBody}
              </p>
            </div>
          </div>
        </section>

        <Memories />
        <GreetingCard />

        <section id="penutup" className="px-5 pt-10 pb-24 sm:px-10 sm:pb-32 lg:px-16">
          <div className="mx-auto max-w-6xl border-t border-[var(--line)] pt-12">
            <p className="text-[11px] tracking-[0.24em] text-[var(--accent)] uppercase">{birthday.dateLabel}</p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-[0.95] sm:text-6xl">
              <Reveal>{birthday.closingTitle}</Reveal>
            </h2>
            <p className="mt-6 max-w-md text-base leading-8 text-[var(--muted)]">{birthday.closingBody}</p>
          </div>
        </section>
      </main>
    </div>
  );
}
