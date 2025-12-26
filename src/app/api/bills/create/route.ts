import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { tenant_id, billing_month } = body;

    if (!tenant_id || !billing_month) {
      return NextResponse.json(
        { error: "Missing tenant_id or billing_month" },
        { status: 400 }
      );
    }

    // 1) Fetch usage
    const { data: usage, error: usageErr } = await supabase
      .from("monthly_usage")
      .select("*")
      .eq("tenant_id", tenant_id)
      .eq("month", billing_month)
      .maybeSingle();

    if (usageErr) return NextResponse.json({ error: usageErr.message }, { status: 500 });
    if (!usage) return NextResponse.json(
      { error: "No usage data found for this tenant & month" },
      { status: 404 }
    );

    // 2) Fetch rates
    const { data: rates, error: rateErr } = await supabase
      .from("utility_rates")
      .select("*")
      .maybeSingle();

    if (rateErr) return NextResponse.json({ error: rateErr.message }, { status: 500 });
    if (!rates) return NextResponse.json(
      { error: "No rates configured" },
      { status: 500 }
    );

    // 3) Calculate bill
    const total_amount =
      usage.electricity_units * rates.electricity_rate +
      usage.water_units * rates.water_rate +
      usage.gas_units * rates.gas_rate;

    // 4) Insert bill
    const { data: bill, error: billErr } = await supabase
      .from("bills")
      .insert({
        tenant_id,
        month: billing_month,
        total_amount,
        paid_status: "Unpaid",
      })
      .select()
      .single();

    if (billErr) return NextResponse.json({ error: billErr.message }, { status: 500 });

    return NextResponse.json({ bill });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Server crashed: " + err.message },
      { status: 500 }
    );
  }
}
