import Link from "next/link";
import { revalidatePath } from "next/cache";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { supabase } from "@/lib/supabaseClient";

async function deleteTenant(formData: FormData) {
  "use server";

  const tenantId = formData.get("tenantId");
  if (typeof tenantId !== "string") {
    return;
  }

  await supabase.from("tenants").delete().eq("id", tenantId);
  revalidatePath("/admin/tenants");
}

export default async function TenantsPage() {
  const { data } = await supabase.from("tenants").select("*");
  const tenants = data ?? [];

  return (
    <section className="space-y-8">
      <PageHeader
        title="Tenants"
        description="Manage residents, contact information, and flat assignments."
        actions={
          <Button asChild>
            <Link href="/admin/tenants/new">Add Tenant</Link>
          </Button>
        }
      />

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-full divide-y divide-slate-100 text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Flat</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tenants.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-center text-slate-400" colSpan={5}>
                  No tenants yet.
                </td>
              </tr>
            ) : (
              tenants.map((tenant) => (
                <tr key={tenant.id} className="border-t border-slate-100">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">
                      {tenant.name}
                    </div>
                  </td>
                  <td className="px-4 py-3">{tenant.flat_no}</td>
                  <td className="px-4 py-3">{tenant.email ?? "—"}</td>
                  <td className="px-4 py-3">{tenant.phone ?? "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        className="px-3 py-1 text-sm"
                        asChild
                      >
                        <Link href={`/admin/tenants/${tenant.id}/edit`}>
                          Edit
                        </Link>
                      </Button>
                      <form action={deleteTenant}>
                        <input type="hidden" name="tenantId" value={tenant.id} />
                        <Button
                          variant="ghost"
                          type="submit"
                          className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 hover:text-red-700"
                        >
                          Delete
                        </Button>
                      </form>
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

