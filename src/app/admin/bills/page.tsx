import Link from "next/link";
import { revalidatePath } from "next/cache";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { supabase } from "@/lib/supabaseClient";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

async function markBillPaid(formData: FormData) {
  "use server";

  const billId = formData.get("billId");
  if (typeof billId !== "string") return;

  await fetch(`${baseUrl}/api/bills/updateStatus`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ bill_id: billId }),
  });

  revalidatePath("/admin/bills");
}

export default async function BillsPage() {
  const { data } = await supabase
    .from("bills")
    .select("*, tenants(name, flat_no)")
    .order("id", { ascending: false });

  const bills = data ?? [];

  return (
    <section className="space-y-8 p-8">
      <PageHeader
        title="Bills"
        description="Generate and track monthly invoices."
        actions={
          <Button asChild>
            <Link href="/admin/bills/new">Generate Bill</Link>
          </Button>
        }
      />

      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 text-slate-900">Tenant</th>
              <th className="px-4 py-3 text-slate-900">Month</th>
              <th className="px-4 py-3 text-slate-900">Amount</th>
              <th className="px-4 py-3 text-slate-900">Status</th>
              <th className="px-4 py-3 text-slate-900">Paid Date</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {bills.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-slate-400">
                  No bills generated yet.
                </td>
              </tr>
            ) : (
              bills.map((bill) => (
                <tr key={bill.id} className="border-t">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">{bill.tenants?.name}</div>
                    <p className="text-xs text-slate-700">
                      Flat {bill.tenants?.flat_no}
                    </p>
                  </td>

                  <td className="px-4 py-3 text-slate-900">{bill.month}</td>

                  <td className="px-4 py-3 text-slate-900">
                    {currency.format(bill.total_amount ?? 0)}
                  </td>

                  <td className="px-4 py-3 text-slate-900">
                    <span
                      className={`px-2 py-1 rounded-full text-xs text-slate-900 ${
                        bill.paid_status === "Paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {bill.paid_status}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-slate-900">
                    {bill.paid_date
                      ? new Date(bill.paid_date).toLocaleDateString()
                      : "—"}
                  </td>

                  <td className="px-4 py-3 text-right text-slate-900 ">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" asChild className="px-3 py-1 text-sm">
                        <Link href={`/admin/bills/${Number(bill.id)}`}>Details</Link>
                      </Button>

                      {bill.paid_status !== "Paid" && (
                        <form action={markBillPaid}>
                          <input type="hidden" name="billId" value={bill.id} />
                          <Button type="submit" className="px-3 py-1 text-sm">
                            Mark Paid
                          </Button>
                        </form>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
