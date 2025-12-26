"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/tenants", label: "Tenants" },
  { href: "/admin/usage", label: "Usage" },
  { href: "/admin/rates", label: "Rates" },
  { href: "/admin/bills", label: "Bills" },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
      <div className="flex flex-wrap items-center gap-3">
        {navItems.map((item) => {
          const isActive = pathname?.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md px-3 py-2 font-medium transition ${
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
      <Button
        variant="secondary"
        className="px-3 py-1 text-sm"
        onClick={handleLogout}
      >
        Logout
      </Button>
    </nav>
  );
}


