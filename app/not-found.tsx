import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <div className="mb-4 flex gap-3">
        <span className="h-4 w-4 rounded-full bg-green" />
        <span className="h-4 w-4 rounded-full bg-blue" />
      </div>
      <h1 className="font-serif text-4xl">This road doesn&apos;t go through</h1>
      <p className="mt-3 text-muted">The page you wanted is unpublished or no longer here.</p>
      <Link href="/" className="mt-6 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">
        Back home
      </Link>
    </main>
  );
}
