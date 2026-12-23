import type { ProjectScreenshot } from "../../../domain/entities/project";
import { BrowserFrame } from "./browser-frame";
import { CoverImage } from "./cover-image";
import { PhoneFrame } from "./phone-frame";

interface ProjectGalleryProps {
  screenshots: ProjectScreenshot[];
  /** Class that paints the panel behind the screenshots. */
  backdropClassName?: string;
}

/** Lays out a project's screenshots: its cover alone, a browser with a phone on top, or a row of phones. */
export function ProjectGallery({ screenshots, backdropClassName = "bg-accent-soft" }: ProjectGalleryProps) {
  const cover = screenshots.find((shot) => shot.kind === "cover");
  if (cover) {
    return (
      <div className={`rounded-3xl ${backdropClassName} p-4 sm:p-8`}>
        <CoverImage screenshot={cover} />
      </div>
    );
  }

  const desktop = screenshots.find((shot) => shot.kind === "desktop");
  const phones = screenshots.filter((shot) => shot.kind === "mobile");

  if (!desktop) {
    return (
      <div className={`flex items-end justify-center gap-3 rounded-3xl ${backdropClassName} px-4 pt-10 sm:gap-5 sm:px-8`}>
        {phones.map((shot, index) => (
          <PhoneFrame
            key={shot.src}
            screenshot={shot}
            className={`w-1/3 max-w-[200px] ${index === 1 ? "mb-10" : "mb-0 translate-y-0"}`}
          />
        ))}
      </div>
    );
  }

  const [phone] = phones;
  return (
    <div className={`relative rounded-3xl ${backdropClassName} p-4 sm:p-8`}>
      <BrowserFrame screenshot={desktop} />
      {phone && (
        <PhoneFrame
          screenshot={phone}
          className="absolute bottom-3 end-3 w-[24%] max-w-[160px] sm:bottom-5 sm:end-5"
        />
      )}
    </div>
  );
}
