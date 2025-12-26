-- Smart Apartment Utility Billing schema
create extension if not exists "pgcrypto";

create table if not exists tenants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text unique,
  flat_no text not null,
  inserted_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists utility_rates (
  id uuid primary key default gen_random_uuid(),
  electricity_rate numeric not null,
  water_rate numeric not null,
  gas_rate numeric not null,
  applicable_from date not null,
  inserted_at timestamptz default now()
);

create table if not exists monthly_usage (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references tenants(id) on delete cascade,
  month text not null,
  electricity_units numeric not null default 0,
  water_units numeric not null default 0,
  gas_units numeric not null default 0,
  inserted_at timestamptz default now(),
  unique (tenant_id, month)
);

create table if not exists bills (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references tenants(id) on delete cascade,
  month text not null,
  total_amount numeric not null default 0,
  paid_status text not null default 'Unpaid',
  paid_date date,
  inserted_at timestamptz default now(),
  unique (tenant_id, month)
);

comment on table tenants is 'Directory of apartment tenants for billing.';
comment on table utility_rates is 'Historical archive of per-unit utility rates.';
comment on table monthly_usage is 'Utility consumption snapshots captured per tenant/month.';
comment on table bills is 'Generated invoices with payment status tracking.';

