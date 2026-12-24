"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/app/admin/actions";
import { ADMIN_NAV } from "@/lib/admin/entities";

export function AdminChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/admin/login";

  if (isLogin) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-canvas">
      <div className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-deep">CMS</p>
            <Link href="/admin" className="font-serif text-2xl">
              LivinOnWheels Admin
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="text-sm font-medium text-muted hover:text-ink">
              View site
            </Link>
            <form action={signOut}>
              <button type="submit" className="rounded-full border border-line px-4 py-2 text-sm font-medium">
                Sign out
              </button>
            </form>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 pb-4 sm:px-6">
          {ADMIN_NAV.map((entity) => (
            <Link
              key={entity.key}
              href={`/admin/${entity.key}`}
              className="rounded-full bg-canvas px-3 py-1.5 text-sm font-medium"
            >
              {entity.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</div>
    </div>
  );
}
