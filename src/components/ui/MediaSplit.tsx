import type { ComponentProps, ReactNode } from "react";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";

interface MediaSplitProps {
  photoCaption: string;
  photoTone?: ComponentProps<typeof PhotoPlaceholder>["tone"];
  /** Height classes for the photo. */
  photoClassName?: string;
  /** Put the photo on the left from lg up. */
  reverse?: boolean;
  /** The text side. */
  children: ReactNode;
  className?: string;
}

export function MediaSplit({
  photoCaption,
  photoTone,
  photoClassName = "h-80 lg:h-[480px]",
  reverse = false,
  children,
  className = "",
}: MediaSplitProps) {
  return (
    <div
      className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${className}`}
    >
      <div className={reverse ? "lg:order-2" : ""}>{children}</div>
      <PhotoPlaceholder
        caption={photoCaption}
        tone={photoTone}
        className={`${photoClassName} ${reverse ? "lg:order-1" : ""}`}
      />
    </div>
  );
}
