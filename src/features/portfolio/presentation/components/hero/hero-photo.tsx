import Image from "next/image";
import type { ProfilePhoto } from "../../../domain/entities/profile";

interface HeroPhotoProps {
  photo: ProfilePhoto;
  name: string;
}

/** The owner's round portrait beside the name in the hero, so visitors see who they would hire. */
export function HeroPhoto({ photo, name }: HeroPhotoProps) {
  return (
    <Image
      src={photo.src}
      alt={name}
      width={photo.width}
      height={photo.height}
      sizes="128px"
      priority
      className="size-18 shrink-0 rounded-full border-4 border-surface object-cover shadow-lg ring-1 ring-line sm:size-28 lg:size-32"
    />
  );
}
