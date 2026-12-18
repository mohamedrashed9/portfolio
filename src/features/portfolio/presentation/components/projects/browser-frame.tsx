import Image from "next/image";
import type { ProjectScreenshot } from "../../../domain/entities/project";

interface BrowserFrameProps {
  screenshot: ProjectScreenshot;
}

/** Shows a desktop screenshot inside a minimal browser window. */
export function BrowserFrame({ screenshot }: BrowserFrameProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_30px_60px_-30px_rgb(20_23_22/0.35)]">
      <div className="flex h-8 items-center gap-1.5 border-b border-line px-3" aria-hidden>
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
      </div>
      <Image
        src={screenshot.src}
        alt={screenshot.alt}
        width={screenshot.width}
        height={screenshot.height}
        sizes="(min-width: 1024px) 640px, 100vw"
        className="block h-auto w-full"
      />
    </div>
  );
}
