"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function GenerateBillPage() {
  const [tenants, setTenants] = useState<any[]>([]);
  const [selectedTenant, setSelectedTenant] = useState("");
  const [billingMonth, setBillingMonth] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Load tenants on page load
  useEffect(() => {
    async function loadTenants() {
      const { data, error } = await supabase
        .from("tenants")
        .select("id, name, flat_no");

      if (error) console.error(error);
      else setTenants(data || []);
    }
    loadTenants();
  }, []);

  // Handle bill creation
  async function createBill() {
    setMessage("");

    if (!selectedTenant || !billingMonth) {
      setMessage("Please select a tenant and billing month.");
      return;
    }

    setLoading(true);

    const res = await fetch("/api/bills/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tenant_id: Number(selectedTenant),
        billing_month: billingMonth,
      }),
    });

    const result = await res.json();
    setLoading(false);

    if (!res.ok) {
      setMessage(result.error || "Something went wrong.");
      return;
    }

    setMessage("Bill created successfully!");
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-slate-900">Generate Bill</h1>
      <p className="text-slate-700 mb-10">
        Create a monthly utility bill for a tenant using usage data.
      </p>

      <div className="bg-white shadow rounded-xl p-8 space-y-6 border">

        {/* Tenant Dropdown */}
        <div>
          <label className="text-slate-800 font-medium">Select Tenant</label>
          <select
            className="w-full mt-2 p-3 border rounded-lg bg-white text-slate-900"
            value={selectedTenant}
            onChange={(e) => setSelectedTenant(e.target.value)}
          >
            <option value="">Choose a tenant</option>
            {tenants.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} — Flat {t.flat_no}
              </option>
            ))}
          </select>
        </div>

        {/* Billing Month */}
        <div>
          <label className="text-slate-800 font-medium">Billing Month</label>
          <input
            type="month"
            className="w-full mt-2 p-3 border rounded-lg text-slate-900"
            value={billingMonth}
            onChange={(e) => setBillingMonth(e.target.value)}
          />
        </div>

        {/* Submit Button */}
        <button
          onClick={createBill}
          disabled={loading}
          className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-lg"
        >
          {loading ? "Creating..." : "Create Bill"}
        </button>

        {/* Message */}
        {message && (
          <p className="text-center text-red-600 font-medium">{message}</p>
        )}
      </div>
    </div>
  );
}
