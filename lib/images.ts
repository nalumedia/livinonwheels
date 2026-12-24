import type { JsonImageList } from "@/lib/types";

export function asImages(images: JsonImageList | undefined): string[] {
  if (!Array.isArray(images)) return [];
  return images.filter((item): item is string => typeof item === "string" && item.length > 0);
}

export function coverImage(images: JsonImageList | undefined): string | null {
  return asImages(images)[0] ?? null;
}

export function publicMediaUrl(path: string) {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return `${base}/storage/v1/object/public/media/${path.replace(/^\/+/, "")}`;
}
