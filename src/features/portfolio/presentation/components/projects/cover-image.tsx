import Image from "next/image";
import type { ProjectScreenshot } from "../../../domain/entities/project";

interface CoverImageProps {
  screenshot: ProjectScreenshot;
}

/** Shows a ready-made project cover as is, since it already has its own background and framing. */
export function CoverImage({ screenshot }: CoverImageProps) {
  return (
    <Image
      src={screenshot.src}
      alt={screenshot.alt}
      width={screenshot.width}
      height={screenshot.height}
      sizes="(min-width: 1024px) 640px, 100vw"
      className="block h-auto w-full rounded-2xl shadow-lift"
    />
  );
}
