import { Card } from "@/components/ui/Card";

const disciplines = [
  {
    number: "01",
    title: "Boxing",
    description: "Footwork, power and conditioning. Hit hard, move smart.",
  },
  {
    number: "02",
    title: "HIIT",
    description: "Short, brutal intervals that leave nothing in the tank.",
  },
  {
    number: "03",
    title: "Yoga",
    description: "Mobility, balance and control to keep you training longer.",
  },
];

export function Disciplines() {
  return (
    <section
      id="disciplines"
      className="mx-auto max-w-275 scroll-mt-24 px-6 py-16 md:py-24"
    >
      <h2 className="mb-12 text-[1.5rem] font-extrabold uppercase text-text md:text-h2">
        Pick your fight
      </h2>

      <div className="grid gap-6 md:grid-cols-3">
        {disciplines.map((d) => (
          <Card
            key={d.title}
            href="/schedule"
            number={d.number}
            title={d.title}
            description={d.description}
            arrow
          />
        ))}
      </div>
    </section>
  );
}