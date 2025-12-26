import { createClient } from "@supabase/supabase-js";

export default async function BillDetailsPage(props: any) {
  // ⛔ params is a Promise — MUST await it
  const { id: rawId } = await props.params;

  const id = Number(rawId);

  if (Number.isNaN(id)) {
    return (
      <div className="p-8">
        <h1 className="text-red-600 text-2xl font-semibold">Bill not found</h1>
        <p className="text-slate-500 mt-2">Invalid bill ID.</p>
      </div>
    );
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { data: bill, error } = await supabase
    .from("bills")
    .select("*, tenants(name, flat_no)")
    .eq("id", id)
    .single();

  if (error || !bill) {
    return (
      <div className="p-8">
        <h1 className="text-red-600 text-2xl font-semibold">Bill not found</h1>
        <p className="text-slate-500 mt-2">{error?.message}</p>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-semibold text-slate-900">Bill #{bill.id}</h1>

      <div className="grid grid-cols-2 gap-6">
        <div className="p-6 bg-white border rounded-xl shadow">
          <h3 className="text-sm text-slate-500">Tenant</h3>
          <p className="text-lg font-medium text-slate-900">
            {bill.tenants?.name} — Flat {bill.tenants?.flat_no}
          </p>
        </div>

        <div className="p-6 bg-white border rounded-xl shadow">
          <h3 className="text-sm text-slate-500">Billing Month</h3>
          <p className="text-lg font-medium text-slate-900">{bill.month}</p>
        </div>

        <div className="p-6 bg-white border rounded-xl shadow">
          <h3 className="text-sm text-slate-500">Total Amount</h3>
          <p className="text-2xl font-bold text-slate-900">₹{bill.total_amount}</p>
        </div>

        <div className="p-6 bg-white border rounded-xl shadow">
          <h3 className="text-sm text-slate-500">Paid Status</h3>
          <p className="text-lg font-medium text-slate-900">{bill.paid_status}</p>
        </div>

        <div className="p-6 bg-white border rounded-xl shadow col-span-2">
          <h3 className="text-sm text-slate-500">Paid Date</h3>
          <p className="text-lg font-medium text-slate-900">{bill.paid_date ?? "—"}</p>
        </div>
      </div>
    </div>
  );
}

