import Image from "next/image";
import type { ProjectScreenshot } from "../../../domain/entities/project";

interface PhoneFrameProps {
  screenshot: ProjectScreenshot;
  /** Adds a strip with the camera above the screenshot, so the round corners never cut a web page's header. */
  hasStatusBar?: boolean;
  className?: string;
}

/** Shows a mobile screenshot inside a phone outline that keeps its proportions at any width. */
export function PhoneFrame({ screenshot, hasStatusBar = false, className = "" }: PhoneFrameProps) {
  return (
    <div className={`@container ${className}`}>
      <div className="phone-bezel">
        <div className="phone-screen">
          {hasStatusBar && (
            <div className="phone-status-bar" aria-hidden>
              <span className="phone-camera" />
            </div>
          )}
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            sizes="220px"
            className="block h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}
