import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { supabase } from "@/lib/supabaseClient";

export default async function UsagePage() {
  const { data } = await supabase
    .from("monthly_usage")
    .select("*, tenants(name, flat_no)")
    .order("id", { ascending: false });
  const usageEntries = data ?? [];

  return (
    <section className="space-y-8">
      <PageHeader
        title="Monthly Usage"
        description="Historical log of captured utility consumption per tenant."
        actions={
          <Button asChild>
            <Link href="/admin/usage/new">Add Usage</Link>
          </Button>
        }
      />

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-full divide-y divide-slate-100 text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Tenant</th>
              <th className="px-4 py-3">Month</th>
              <th className="px-4 py-3">Electricity</th>
              <th className="px-4 py-3">Water</th>
              <th className="px-4 py-3">Gas</th>
            </tr>
          </thead>
          <tbody>
            {usageEntries.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-center text-slate-400" colSpan={5}>
                  No usage entries captured yet.
                </td>
              </tr>
            ) : (
              usageEntries.map((usage) => (
                <tr key={usage.id} className="border-t border-slate-100">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">
                      {usage.tenants?.name ?? "Unknown tenant"}
                    </div>
                    <p className="text-xs text-slate-500">
                      Flat {usage.tenants?.flat_no ?? "—"}
                    </p>
                  </td>
                  <td className="px-4 py-3">{usage.month}</td>
                  <td className="px-4 py-3">{usage.electricity_units}</td>
                  <td className="px-4 py-3">{usage.water_units}</td>
                  <td className="px-4 py-3">{usage.gas_units}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

