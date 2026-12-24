export const BRAND = {
  name: "LivinOnWheels",
  tagline: "It's a beautiful world. Get out there!",
  logo: "https://edxuqilfcwrbivwntrns.supabase.co/storage/v1/object/public/media/brand/logo.png",
  favicon:
    "https://edxuqilfcwrbivwntrns.supabase.co/storage/v1/object/public/media/brand/favicon.png",
  instagram: "https://www.instagram.com/livin.on.wheels/",
  siteUrl: "https://livinonwheels.com",
} as const;

export const NAV_LINKS = [
  { href: "/trips", label: "Trips" },
  { href: "/stops", label: "Stops" },
  { href: "/gear", label: "Gear" },
  { href: "/rigs", label: "Rigs" },
  { href: "/guide", label: "Guide" },
  { href: "/journal", label: "Journal" },
] as const;
