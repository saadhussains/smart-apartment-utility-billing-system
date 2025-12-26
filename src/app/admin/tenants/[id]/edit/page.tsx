"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { FormShell } from "@/components/ui/form-shell";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { supabase } from "@/lib/supabaseClient";

type Tenant = {
  id: string;
  name: string | null;
  phone: string | null;
  email: string | null;
  flat_no: string | null;
};

export default function EditTenantPage() {
  const params = useParams<{ id: string }>();
  const [tenant, setTenant] = useState<Tenant | null>(null);

  useEffect(() => {
    const tenantId = params?.id;
    if (!tenantId) return;

    const fetchTenant = async () => {
      const { data } = await supabase
        .from("tenants")
        .select("*")
        .eq("id", tenantId)
        .maybeSingle();
      setTenant(data);
    };

    fetchTenant();
  }, [params?.id]);

  return (
    <section className="space-y-8">
      <PageHeader
        title={`Edit Tenant ${tenant?.name ?? ""}`}
        description="Update tenant details below."
        actions={
          <Button variant="ghost" asChild>
            <Link href="/admin/tenants">Back to tenants</Link>
          </Button>
        }
      />

      <FormShell
        title="Tenant details"
        footer={<Button type="submit">Update Tenant</Button>}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Full Name"
            name="name"
            placeholder="Jane Resident"
            defaultValue={tenant?.name ?? ""}
          />
          <Input
            label="Flat No."
            name="flat_no"
            placeholder="A-302"
            defaultValue={tenant?.flat_no ?? ""}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="jane@example.com"
            defaultValue={tenant?.email ?? ""}
          />
          <Input
            label="Phone"
            name="phone"
            placeholder="+1 555 555 5555"
            defaultValue={tenant?.phone ?? ""}
          />
        </div>
      </FormShell>
    </section>
  );
}

