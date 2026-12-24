import { Suspense } from "react";
import { LoginForm } from "@/components/admin/login-form";

export const metadata = {
  title: "Admin sign in",
};

export default function AdminLoginPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center">
      <div className="rounded-[1.6rem] border border-line bg-paper p-6 shadow-[var(--shadow)]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-deep">Admin</p>
        <h1 className="mt-2 font-serif text-3xl">Sign in</h1>
        <p className="mt-2 mb-6 text-sm text-muted">
          Use the LivinOnWheels editor account. Public sign-up is disabled.
        </p>
        <Suspense fallback={<p className="text-sm text-muted">Loading sign-in…</p>}>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
