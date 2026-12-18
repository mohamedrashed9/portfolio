import Image from "next/image";
import type { ProjectScreenshot } from "../../../domain/entities/project";

interface PhoneFrameProps {
  screenshot: ProjectScreenshot;
  className?: string;
}

/** Shows a mobile screenshot inside a rounded phone outline. */
export function PhoneFrame({ screenshot, className = "" }: PhoneFrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-[1.75rem] border-[6px] border-ink bg-ink shadow-[0_30px_60px_-25px_rgb(20_23_22/0.45)] ${className}`}
    >
      <Image
        src={screenshot.src}
        alt={screenshot.alt}
        width={screenshot.width}
        height={screenshot.height}
        sizes="220px"
        className="block h-auto w-full rounded-[1.3rem]"
      />
    </div>
  );
}
