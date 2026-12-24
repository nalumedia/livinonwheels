"use client";

import { useState } from "react";
import { saveCoverImage, saveImages } from "@/app/admin/actions";
import { Photo } from "@/components/photo";
import { createClient } from "@/lib/supabase/client";
import { publicMediaUrl } from "@/lib/images";

export function ImageManager({
  entityKey,
  recordId,
  folder,
  images,
  coverMode = false,
}: {
  entityKey: string;
  recordId: string;
  folder: string;
  images: string[];
  coverMode?: boolean;
}) {
  const [items, setItems] = useState(images);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function persist(next: string[]) {
    setItems(next);
    if (coverMode) {
      await saveCoverImage(recordId, next[0] ?? null);
    } else {
      await saveImages(entityKey, recordId, next);
    }
  }

  async function onUpload(fileList: FileList | null) {
    if (!fileList?.length) return;
    setPending(true);
    setError(null);
    const supabase = createClient();
    const uploaded: string[] = [];

    try {
      for (const file of Array.from(fileList)) {
        const ext = file.name.split(".").pop() || "jpg";
        const path = `${folder}/${recordId}-${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        const { error: uploadError } = await supabase.storage.from("media").upload(path, file, {
          cacheControl: "3600",
          upsert: false,
        });
        if (uploadError) throw uploadError;
        uploaded.push(publicMediaUrl(path));
      }
      await persist(coverMode ? uploaded.slice(-1) : [...items, ...uploaded]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setPending(false);
    }
  }

  async function move(index: number, direction: -1 | 1) {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= items.length) return;
    const next = [...items];
    [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
    await persist(next);
  }

  async function remove(index: number) {
    const target = items[index];
    const next = items.filter((_, itemIndex) => itemIndex !== index);
    const supabase = createClient();
    const marker = "/storage/v1/object/public/media/";
    const path = target.includes(marker) ? target.split(marker)[1] : null;
    if (path) {
      await supabase.storage.from("media").remove([path]);
    }
    await persist(next);
  }

  return (
    <div className="space-y-4 rounded-[1.4rem] border border-line bg-paper p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-serif text-2xl">{coverMode ? "Cover image" : "Photos"}</h2>
        <label className="cursor-pointer rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white">
          {pending ? "Uploading…" : "Upload"}
          <input
            type="file"
            accept="image/*"
            multiple={!coverMode}
            className="hidden"
            onChange={(event) => onUpload(event.target.files)}
          />
        </label>
      </div>
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((image, index) => (
          <div key={image} className="overflow-hidden rounded-2xl border border-line">
            <Photo src={image} alt="" className="aspect-[4/3] w-full" />
            <div className="flex gap-2 p-3 text-sm">
              {!coverMode ? (
                <>
                  <button type="button" onClick={() => move(index, -1)} className="rounded-full bg-canvas px-3 py-1">
                    Up
                  </button>
                  <button type="button" onClick={() => move(index, 1)} className="rounded-full bg-canvas px-3 py-1">
                    Down
                  </button>
                </>
              ) : null}
              <button type="button" onClick={() => remove(index)} className="rounded-full bg-canvas px-3 py-1">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
