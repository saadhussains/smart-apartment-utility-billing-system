import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/lib/supabaseClient";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export default async function AdminDashboardPage() {
  const [tenantsCountRes, unpaidBillsCountRes, paidRevenueRes] =
    await Promise.all([
      supabase.from("tenants").select("id", { count: "exact", head: true }),
      supabase
        .from("bills")
        .select("id", { count: "exact", head: true })
        .eq("paid_status", "Unpaid"),
      supabase.from("bills").select("total_amount").eq("paid_status", "Paid"),
    ]);

  const totalTenants = tenantsCountRes.count ?? 0;
  const unpaidBills = unpaidBillsCountRes.count ?? 0;
  const totalRevenue = (paidRevenueRes.data ?? []).reduce(
    (sum, bill) => sum + (bill.total_amount ?? 0),
    0
  );

  return (
    <section className="space-y-10">

      {/* 🌿 BEAUTIFUL SOFT HEADER */}
      <div className="rounded-2xl p-8 shadow-sm bg-gradient-to-br from-slate-100 to-slate-200 border border-slate-300">
        <h1 className="text-3xl font-bold text-slate-800">Admin Dashboard</h1>
        <p className="text-base text-slate-600 mt-1">
          Operational overview of tenants, billing, and revenue.
        </p>
      </div>

      {/* 🌿 STAT CARDS */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Total Tenants"
          value={totalTenants.toString()}
          bg="from-blue-50 to-blue-100"
          text="text-blue-700"
        />
        <StatCard
          label="Pending Bills"
          value={unpaidBills.toString()}
          bg="from-amber-50 to-amber-100"
          text="text-amber-700"
        />
        <StatCard
          label="Total Revenue"
          value={currency.format(totalRevenue)}
          bg="from-green-50 to-green-100"
          text="text-green-700"
        />
      </div>

      {/* 🌿 BILLING WORKFLOW — STATIC REPLACEMENT FOR RECENT BILLS */}
      <Card className="border border-slate-200 shadow-sm">
        <CardHeader className="bg-slate-50 border-b border-slate-200">
          <CardTitle className="text-slate-700">Billing Workflow</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4 text-slate-600">
          <p className="leading-relaxed">
            This system follows a simple and efficient workflow to generate monthly
            utility bills. Complete each step to ensure accurate billing.
          </p>

          <ol className="list-decimal pl-6 space-y-2 text-slate-700">
            <li>Add or update tenant records.</li>
            <li>Enter monthly usage data (electricity, water, gas).</li>
            <li>Update utility rates when needed.</li>
            <li>Generate monthly bills automatically.</li>
            <li>Track payments and update billing status.</li>
          </ol>

          <p className="text-slate-500 text-sm pt-2">
            Tip: Keep tenant and usage data updated for smooth monthly billing.
          </p>
        </CardContent>
      </Card>

    </section>
  );
}

/* 🌿 Beautiful Soft Stat Cards */
function StatCard({
  label,
  value,
  bg,
  text,
}: {
  label: string;
  value: string;
  bg: string;
  text: string;
}) {
  return (
    <Card className="border-0 shadow-sm bg-gradient-to-br p-[1px] rounded-xl">
      <div
        className={`rounded-xl p-6 bg-gradient-to-br ${bg} border border-slate-200`}
      >
        <p className={`text-sm font-medium ${text}`}>{label}</p>
        <p className={`text-3xl font-bold mt-2 ${text}`}>{value}</p>
      </div>
    </Card>
  );
}
