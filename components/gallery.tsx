"use client";

import { useState } from "react";
import { Photo } from "@/components/photo";
import { asImages } from "@/lib/images";
import type { JsonImageList } from "@/lib/types";

export function Gallery({
  images,
  alt,
}: {
  images: JsonImageList;
  alt: string;
}) {
  const list = asImages(images);
  const [active, setActive] = useState(0);

  if (list.length === 0) {
    return (
      <Photo
        alt={alt}
        fallbackLabel="Photos coming soon"
        className="aspect-[16/10] w-full rounded-[1.6rem]"
      />
    );
  }

  return (
    <div className="space-y-3">
      <Photo
        src={list[active]}
        alt={alt}
        priority
        sizes="(max-width: 1024px) 100vw, 70vw"
        className="aspect-[16/10] w-full rounded-[1.6rem]"
      />
      {list.length > 1 ? (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
          {list.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              className={`overflow-hidden rounded-xl ring-offset-2 ring-offset-canvas ${
                index === active ? "ring-2 ring-blue" : "opacity-80 hover:opacity-100"
              }`}
              aria-label={`Show photo ${index + 1}`}
            >
              <Photo
                src={image}
                alt=""
                sizes="120px"
                className="aspect-square w-full"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
