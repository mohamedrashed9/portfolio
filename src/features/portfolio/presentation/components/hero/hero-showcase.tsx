import type { ProjectScreenshot } from "../../../domain/entities/project";
import { BrowserFrame } from "../projects/browser-frame";
import { PhoneFrame } from "../projects/phone-frame";

interface HeroShowcaseProps {
  desktop: ProjectScreenshot;
  phone: ProjectScreenshot;
}

/** A tilted preview of real work (a browser and a phone) that fills the hero's right side. */
export function HeroShowcase({ desktop, phone }: HeroShowcaseProps) {
  return (
    <div className="relative mx-auto w-full max-w-xl" aria-hidden>
      <div className="absolute inset-x-6 top-10 -bottom-6 rounded-[2rem] bg-accent-soft" />
      <div className="relative rotate-[-2deg] pt-4 pe-10">
        <BrowserFrame screenshot={desktop} />
      </div>
      <PhoneFrame
        screenshot={phone}
        className="absolute -bottom-10 end-0 w-[34%] max-w-[190px] rotate-[4deg]"
      />
    </div>
  );
}
