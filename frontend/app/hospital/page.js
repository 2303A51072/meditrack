import Link from "next/link";

export default function HospitalPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl bg-white p-10 shadow-xl shadow-slate-200">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Hospital overview</p>
          <h1 className="mt-6 text-4xl font-semibold text-slate-950">Hospital operations and clinical care</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            See how the hospital can manage doctors, departments, and patient workflows in one unified app. MediTrack is designed to grow into a full hospital management system.
          </p>

          <div className="mt-10 space-y-6 text-slate-700">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Hospital features</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
                <li>Doctor directory and department management</li>
                <li>Patient appointment tracking and status updates</li>
                <li>Billing, medical records, and admin analytics</li>
                <li>Role-based staff access for doctors and administrators</li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Growth-ready platform</h2>
              <p className="mt-3 text-slate-600">
                Add more workflows over time: room management, insurance support, referral tracking, and hospital reports. This app is structured to evolve with real healthcare needs.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/" className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
              Back to Home
            </Link>
            <Link href="/#appointments" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
              Book appointment
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
