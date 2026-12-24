export function formatDate(value: string | null | undefined) {
  if (!value) return null;
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function formatDateRange(
  start: string | null | undefined,
  end: string | null | undefined,
) {
  const startLabel = formatDate(start);
  const endLabel = formatDate(end);
  if (startLabel && endLabel && startLabel !== endLabel) {
    return `${startLabel} – ${endLabel}`;
  }
  return startLabel ?? endLabel;
}

export function formatMoney(value: number | null | undefined) {
  if (value == null || Number.isNaN(Number(value))) return null;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: Number(value) % 1 === 0 ? 0 : 2,
  }).format(Number(value));
}

export function formatNumber(value: number | null | undefined, digits = 0) {
  if (value == null || Number.isNaN(Number(value))) return null;
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: digits,
  }).format(Number(value));
}

export function formatAddress(parts: {
  street?: string | null;
  city?: string | null;
  state?: string | null;
  zip?: string | null;
}) {
  const cityState = [parts.city, parts.state].filter(Boolean).join(", ");
  return [parts.street, cityState, parts.zip].filter(Boolean).join(" · ") || null;
}

export function mapsUrl(parts: {
  latitude?: number | null;
  longitude?: number | null;
  street?: string | null;
  city?: string | null;
  state?: string | null;
  zip?: string | null;
  name?: string | null;
}) {
  if (parts.latitude != null && parts.longitude != null) {
    return `https://www.google.com/maps/search/?api=1&query=${parts.latitude},${parts.longitude}`;
  }
  const query = [parts.name, parts.street, parts.city, parts.state, parts.zip]
    .filter(Boolean)
    .join(", ");
  if (!query) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function formatDays(value: number | null | undefined) {
  if (value == null || Number.isNaN(Number(value))) return null;
  const amount = Number(value);
  const label = formatNumber(amount, amount % 1 === 0 ? 0 : 1);
  return `${label} ${amount === 1 ? "day" : "days"}`;
}

export function excerpt(value: string | null | undefined, length = 160) {
  if (!value) return null;
  const clean = value.replace(/\s+/g, " ").trim();
  if (clean.length <= length) return clean;
  return `${clean.slice(0, length).trim()}…`;
}
