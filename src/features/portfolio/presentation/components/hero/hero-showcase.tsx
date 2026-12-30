import Image from "next/image";

/** One ready-made picture of real work (a browser and a phone) that fills the hero's right side. */
export function HeroShowcase() {
  return (
    <Image
      src="/projects/hero-showcase.webp"
      alt=""
      width={1617}
      height={1275}
      sizes="(min-width: 1024px) 520px, 100vw"
      priority
      className="mx-auto block h-auto w-full max-w-xl"
    />
  );
}
