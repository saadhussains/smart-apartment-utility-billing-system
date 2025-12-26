import { revalidatePath } from "next/cache";
import { Button } from "@/components/ui/button";
import { FormShell } from "@/components/ui/form-shell";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/lib/supabaseClient";

async function createRate(formData: FormData) {
  "use server";

  const electricity = Number(formData.get("electricity_rate") ?? 0);
  const water = Number(formData.get("water_rate") ?? 0);
  const gas = Number(formData.get("gas_rate") ?? 0);

  await supabase.from("utility_rates").insert({
    electricity_rate: electricity,
    water_rate: water,
    gas_rate: gas,
    applicable_from: new Date().toISOString().slice(0, 10),
  });

  revalidatePath("/admin/rates");
}

export default async function RatesPage() {
  const [{ data: latest }, { data: history = [] }] = await Promise.all([
    supabase
      .from("utility_rates")
      .select("*")
      .order("applicable_from", { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("utility_rates")
      .select("*")
      .order("applicable_from", { ascending: false }),
  ]);

  return (
    <section className="space-y-8">
      <PageHeader
        title="Utility Rates"
        description="Capture each rate change as a new historical entry."
      />

      <FormShell
        title="Set current rates"
        description="Saving creates a new record; past rates remain for auditing."
        footer={<Button type="submit">Save Rates</Button>}
        action={createRate}
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <Input
            label="Electricity Rate"
            name="electricity_rate"
            type="number"
            min={0}
            step="0.01"
            defaultValue={latest?.electricity_rate ?? ""}
            required
          />
          <Input
            label="Water Rate"
            name="water_rate"
            type="number"
            min={0}
            step="0.01"
            defaultValue={latest?.water_rate ?? ""}
            required
          />
          <Input
            label="Gas Rate"
            name="gas_rate"
            type="number"
            min={0}
            step="0.01"
            defaultValue={latest?.gas_rate ?? ""}
            required
          />
        </div>
      </FormShell>

      <Card>
        <CardHeader>
          <CardTitle>Rate history</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-lg border border-slate-200">
            <table className="w-full divide-y divide-slate-100 text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">Effective</th>
                  <th className="px-4 py-3">Electricity</th>
                  <th className="px-4 py-3">Water</th>
                  <th className="px-4 py-3">Gas</th>
                </tr>
              </thead>
              <tbody>
                {history.length === 0 ? (
                  <tr>
                    <td
                      className="px-4 py-6 text-center text-slate-400"
                      colSpan={4}
                    >
                      No rates recorded yet.
                    </td>
                  </tr>
                ) : (
                  history.map((rate) => (
                    <tr key={rate.id} className="border-t border-slate-100">
                      <td className="px-4 py-3">
                        {new Date(rate.applicable_from).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">{rate.electricity_rate}</td>
                      <td className="px-4 py-3">{rate.water_rate}</td>
                      <td className="px-4 py-3">{rate.gas_rate}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

