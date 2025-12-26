export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-16 text-center">
      <div className="max-w-xl space-y-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
          Smart Apartment Utility Billing
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Admin workspace scaffolded. Head to the secure portal to begin.
        </h1>
        <p className="text-base text-slate-600">
          All application development will happen inside the admin namespace.
          Use the button below to open the Supabase-backed login experience.
        </p>
        <div className="flex items-center justify-center">
          <a
            className="inline-flex items-center rounded-md bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            href="/admin/login"
          >
            Go to Admin Login
          </a>
        </div>
      </div>
    </main>
  );
}
