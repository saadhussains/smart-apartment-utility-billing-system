import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { Button } from "@/components/ui/button";
import { FormShell } from "@/components/ui/form-shell";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { supabase } from "@/lib/supabaseClient";

async function createTenant(formData: FormData) {
  "use server";

  const name = formData.get("name");
  const phone = formData.get("phone");
  const email = formData.get("email");
  const flatNo = formData.get("flat_no");

  await supabase.from("tenants").insert({
    name: typeof name === "string" ? name : "",
    phone: typeof phone === "string" ? phone : null,
    email: typeof email === "string" ? email : null,
    flat_no: typeof flatNo === "string" ? flatNo : "",
  });

  revalidatePath("/admin/tenants");
  redirect("/admin/tenants");
}

export default function NewTenantPage() {
  return (
    <section className="space-y-8">
      <PageHeader
        title="Add Tenant"
        description="Capture tenant profile details for billing."
        actions={
          <Button variant="ghost" asChild>
            <Link href="/admin/tenants">Back to tenants</Link>
          </Button>
        }
      />

      <FormShell
        title="Tenant details"
        description="All fields feed directly into the Supabase tenants table."
        footer={<Button type="submit">Save Tenant</Button>}
        action={createTenant}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Full Name"
            name="name"
            placeholder="Jane Resident"
            required
          />
          <Input label="Flat No." name="flat_no" placeholder="A-302" required />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="jane@example.com"
          />
          <Input label="Phone" name="phone" placeholder="+1 555 555 5555" />
        </div>
      </FormShell>
    </section>
  );
}

