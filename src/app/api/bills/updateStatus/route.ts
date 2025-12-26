import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const billId = body?.bill_id;

  if (!billId) {
    return NextResponse.json(
      { error: "bill_id is required." },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("bills")
    .update({
      paid_status: "Paid",
      paid_date: new Date().toISOString().slice(0, 10),
    })
    .eq("id", billId)
    .select()
    .maybeSingle();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!data) return NextResponse.json({ error: "Bill not found." }, { status: 404 });

  return NextResponse.json({ bill: data });
}
