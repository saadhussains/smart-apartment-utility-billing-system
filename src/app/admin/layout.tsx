import type { PropsWithChildren } from "react";
import { AdminNav } from "@/components/AdminNav";

export default function AdminLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500">
              Smart Apartment
            </p>
            <p className="text-lg font-semibold text-slate-900">
              Utility Billing Admin
            </p>
          </div>
          <span className="text-xs text-slate-400">
            Placeholder toolbar · Auth wiring pending
          </span>
        </div>
      </header>
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl">
          <AdminNav />
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-10">{children}</div>
    </div>
  );
}

