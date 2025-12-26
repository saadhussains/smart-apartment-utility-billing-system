import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { Button } from "@/components/ui/button";
import { FormShell } from "@/components/ui/form-shell";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { supabase } from "@/lib/supabaseClient";

async function createUsage(formData: FormData) {
  "use server";

  const tenantId = formData.get("tenant_id");
  const month = formData.get("month");
  const electricity = Number(formData.get("electricity_units") ?? 0);
  const water = Number(formData.get("water_units") ?? 0);
  const gas = Number(formData.get("gas_units") ?? 0);

  if (typeof tenantId !== "string" || typeof month !== "string") {
    throw new Error("Tenant and month are required.");
  }

  await supabase.from("monthly_usage").insert({
    tenant_id: tenantId,
    month,
    electricity_units: electricity,
    water_units: water,
    gas_units: gas,
  });

  revalidatePath("/admin/usage");
  redirect("/admin/usage");
}

export default async function NewUsagePage() {
  const { data: tenants = [] } = await supabase
    .from("tenants")
    .select("id, name, flat_no")
    .order("name", { ascending: true });

  return (
    <section className="space-y-8">
      <PageHeader
        title="Add Usage"
        description="Record a tenant's consumption for a specific billing month."
        actions={
          <Button variant="ghost" asChild>
            <Link href="/admin/usage">Back to usage</Link>
          </Button>
        }
      />

      <FormShell
        title="Usage details"
        description="All values are stored in the Supabase monthly_usage table."
        footer={<Button type="submit">Save Usage</Button>}
        action={createUsage}
      >
        <label className="flex flex-col gap-2 text-sm text-slate-600">
          <span className="font-medium text-slate-900">Tenant</span>
          <select
            name="tenant_id"
            required
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            defaultValue=""
          >
            <option value="" disabled>
              Select tenant
            </option>
            {tenants.map((tenant) => (
              <option key={tenant.id} value={tenant.id}>
                {tenant.name} · Flat {tenant.flat_no}
              </option>
            ))}
          </select>
        </label>

        <Input
          label="Billing Month"
          name="month"
          type="month"
          required
          description="Stored as YYYY-MM (text) for easy grouping."
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <Input
            label="Electricity Units"
            name="electricity_units"
            type="number"
            min={0}
            step="0.01"
            required
          />
          <Input
            label="Water Units"
            name="water_units"
            type="number"
            min={0}
            step="0.01"
            required
          />
          <Input
            label="Gas Units"
            name="gas_units"
            type="number"
            min={0}
            step="0.01"
            required
          />
        </div>
      </FormShell>
    </section>
  );
}

