import Link from "next/link";

export default function PatientsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl bg-white p-10 shadow-xl shadow-slate-200">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Patient portal</p>
          <h1 className="mt-6 text-4xl font-semibold text-slate-950">Everything patients need in one place</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            View past appointments, manage contact details, and book new visits with trusted specialists. MediTrack makes it simple for patients to stay on top of care.
          </p>

          <div className="mt-10 space-y-6 text-slate-700">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Patient features</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
                <li>Book appointments without signing in</li>
                <li>Receive SMS reminders when Twilio is configured</li>
                <li>Keep doctor and appointment details in one place</li>
                <li>Update contact and phone information for faster communication</li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">How to use the portal</h2>
              <p className="mt-3 text-slate-600">
                Select a doctor, enter your name, email and phone, choose a date and time, and submit the booking form. After booking, return to the home page to view your appointment list.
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
