export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl bg-white p-10 shadow-xl shadow-slate-200">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">About MediTrack</p>
          <h1 className="mt-6 text-4xl font-semibold text-slate-950">Your simple patient appointment hub</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            MediTrack helps patients book doctor visits quickly and keep everything in one place. This page explains how the app works, who it helps, and why it is easy for clinics and patients.
          </p>

          <div className="mt-10 space-y-6 text-slate-700">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">What this app does</h2>
              <p className="mt-3">
                MediTrack connects patients with specialist doctors, shows available schedules, and saves appointment requests to the backend. It also supports SMS notification for patient booking confirmations.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Why it helps</h2>
              <p className="mt-3">
                It removes login barriers for patients, displays doctor details clearly, and streamlines the booking flow so patients can reserve visits in just a few clicks.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">How to use it</h2>
              <p className="mt-3">
                Use the main booking page to choose a doctor, enter patient details, select a date and time, and submit the appointment. If Twilio is configured, the patient receives an SMS booking confirmation.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="/" className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
              Back to Home
            </a>
            <a href="#appointments" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
              Book Appointment
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
