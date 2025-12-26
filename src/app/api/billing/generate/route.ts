import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  throw new Error(
    "Supabase credentials missing. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.",
  );
}

const supabase = createClient(supabaseUrl, serviceKey);

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  // FIX: Enforce numeric tenant_id
  const tenantId = Number(body?.tenant_id);

  const month = body?.month;

  if (!tenantId || !month) {
    return NextResponse.json(
      { error: "tenant_id and month are required." },
      { status: 400 },
    );
  }

  const normalizedMonth = new Date(month).toISOString().slice(0, 7);
  console.log("DEBUG BILL INPUT:", { tenantId, month, normalizedMonth });

  const { data: usage, error: usageError } = await supabase
    .from("monthly_usage")
    .select("*, tenants(name, flat_no)")
    .eq("tenant_id", tenantId) // Will now work correctly
    .eq("month", normalizedMonth)
    .single();

  if (usageError || !usage) {
    return NextResponse.json(
      {
        error:
          usageError?.message ?? "Usage not found for tenant and month combination.",
      },
      { status: usageError ? 500 : 404 },
    );
  }

  const { data: rate, error: rateError } = await supabase
    .from("utility_rates")
    .select("*")
    .order("applicable_from", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (rateError) {
    return NextResponse.json({ error: rateError.message }, { status: 500 });
  }

  if (!rate) {
    return NextResponse.json(
      { error: "No utility rates configured." },
      { status: 404 },
    );
  }

  const electricityCharge =
    Number(usage.electricity_units ?? 0) *
    Number(rate.electricity_rate ?? 0);
  const waterCharge =
    Number(usage.water_units ?? 0) * Number(rate.water_rate ?? 0);
  const gasCharge = Number(usage.gas_units ?? 0) * Number(rate.gas_rate ?? 0);
  const totalAmount = electricityCharge + waterCharge + gasCharge;

  const { data: bill, error: billError } = await supabase
    .from("bills")
    .insert({
      tenant_id: tenantId,
      month: normalizedMonth,
      total_amount: totalAmount,
      paid_status: "Unpaid",
    })
    .select()
    .maybeSingle();

  if (billError) {
    return NextResponse.json({ error: billError.message }, { status: 500 });
  }

  return NextResponse.json({
    bill,
    breakdown: {
      electricity: electricityCharge,
      water: waterCharge,
      gas: gasCharge,
    },
  });
}
