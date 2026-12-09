import { Hero } from "@/components/landing/Hero";
import { Disciplines } from "@/components/landing/Disciplines";
import { Coaches } from "@/components/landing/Coaches";

export default function Home() {
  return (
    <>
      <Hero />
      <Disciplines />
      <Coaches />
    </>
  );
}