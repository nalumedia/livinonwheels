import Image from "next/image";
import { coverImage } from "@/lib/images";
import type { JsonImageList } from "@/lib/types";

type PhotoProps = {
  src?: string | null;
  images?: JsonImageList;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fallbackLabel?: string;
};

export function Photo({
  src,
  images,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  fallbackLabel,
}: PhotoProps) {
  const imageSrc = src ?? coverImage(images);

  if (!imageSrc) {
    return (
      <div
        className={`relative overflow-hidden bg-[linear-gradient(135deg,#efe4d2,#dceaf1_55%,#dcead8)] ${className}`}
        aria-hidden={!fallbackLabel}
      >
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_20%_20%,rgba(94,161,90,0.35),transparent_28%),radial-gradient(circle_at_80%_70%,rgba(74,160,204,0.35),transparent_30%)]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="flex items-center gap-3">
            <span className="h-4 w-4 rounded-full bg-green shadow-sm" />
            <span className="h-4 w-4 rounded-full bg-blue shadow-sm" />
          </div>
          {fallbackLabel ? (
            <p className="max-w-[16rem] text-sm font-medium text-ink/70">
              {fallbackLabel}
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#eadfce] ${className}`}>
      <Image
        src={imageSrc}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
