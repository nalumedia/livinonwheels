import { Suspense } from "react";
import { AdminChrome } from "@/components/admin/admin-chrome";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-canvas" />}>
      <AdminChrome>{children}</AdminChrome>
    </Suspense>
  );
}
