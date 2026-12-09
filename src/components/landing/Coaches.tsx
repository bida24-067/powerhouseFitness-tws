import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { SEED_USERS } from "@/data/mockData"; // CHECK 1

const coachMeta: Record<string, { discipline: string; photo: string }> = {
  Kabelo: { discipline: "Boxing", photo: "/images/coach-boxing.jpg" },
  Thabo: { discipline: "HIIT", photo: "/images/coach-hiit.jpg" },
  Lesego: { discipline: "Yoga", photo: "/images/coach-yoga.jpg" },
};

export function Coaches() {
  const trainers = SEED_USERS.filter((u) => u.role === "trainer");

  return (
    <section className="mx-auto max-w-275 px-6 py-16 md:py-24">
      <h2 className="mb-12 text-[1.5rem] font-extrabold uppercase text-text md:text-h2">
        Meet your coaches
      </h2>

      <div className="grid gap-6 md:grid-cols-3">
        {trainers.map((trainer) => {
          const meta = coachMeta[trainer.name];
          if (!meta) return null;

          return (
            <Card
              key={trainer.id}
              title={trainer.name}
              description={meta.discipline}
            >
              <div className="relative order-first aspect-3/4 w-full border border-border">
                <Image
                  src={meta.photo}
                  alt={`${trainer.name}, ${meta.discipline} coach`}
                  fill
                  sizes="(min-width: 768px) 350px, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/30" />
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}