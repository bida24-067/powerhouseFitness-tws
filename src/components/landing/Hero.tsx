import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-275 items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
      {/* Text side */}
      <div className="flex flex-col items-start gap-8">
        <h1 className="text-[2.75rem] font-extrabold uppercase leading-[0.95] text-text md:text-display">
          Earn your <span className="text-accent">strength.</span>
        </h1>

        <div className="flex flex-wrap items-center gap-6">
          <Button href="/schedule">Find your class</Button>
          <Button href="#disciplines" variant="link">
            How it works
          </Button>
        </div>
      </div>

      <div className="relative aspect-4/5 w-full border border-border">
        <Image
          src="/images/hero.jpg"
          alt="Athlete training at PowerHouse Fitness"
          fill
          priority
          sizes="(min-width: 768px) 550px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute left-0 top-6 border border-border bg-surface px-4 py-3">
          <p className="text-eyebrow font-bold uppercase tracking-[0.14em] text-text">
            No short cuts.
          </p>
        </div>

        <div className="absolute bottom-6 right-0 border border-border bg-surface px-4 py-3">
          <p className="text-eyebrow font-bold uppercase tracking-[0.14em] text-accent">
            01 Show up.
          </p>
        </div>
      </div>
    </section>
  );
}