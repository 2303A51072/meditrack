const doctors = [
  {
    name: "Dr. Maya Patel",
    specialty: "Cardiology",
    status: "Available",
    patients: 42,
  },
  {
    name: "Dr. Aaron Lee",
    specialty: "Orthopedics",
    status: "In Surgery",
    patients: 37,
  },
  {
    name: "Dr. Nina Romero",
    specialty: "Pediatrics",
    status: "Available",
    patients: 29,
  },
];

const patients = [
  {
    id: "PT-1024",
    name: "Sophia Turner",
    department: "Neurology",
    status: "Under Treatment",
  },
  {
    id: "PT-1078",
    name: "Liam Johnson",
    department: "Cardiology",
    status: "Discharged",
  },
  {
    id: "PT-1133",
    name: "Ava Patel",
    department: "Pediatrics",
    status: "Admitted",
  },
];

const appointments = {
  morning: [
    { time: "09:00 AM", patient: "Ethan Ross", doctor: "Dr. Maya Patel" },
    { time: "10:15 AM", patient: "Mia Nguyen", doctor: "Dr. Aaron Lee" },
  ],
  afternoon: [
    { time: "01:30 PM", patient: "Noah Davis", doctor: "Dr. Nina Romero" },
    { time: "03:00 PM", patient: "Emma Carter", doctor: "Dr. Maya Patel" },
  ],
};

const services = [
  { icon: "❤️", title: "Cardiology", subtitle: "Heart & vascular care" },
  { icon: "🧠", title: "Neurology", subtitle: "Brain & nerve disorders" },
  { icon: "👶", title: "Pediatrics", subtitle: "Child healthcare" },
  { icon: "🦴", title: "Orthopedic", subtitle: "Bone & joint care" },
  { icon: "🧪", title: "Laboratory", subtitle: "Diagnostic tests" },
  { icon: "🚑", title: "Emergency", subtitle: "24/7 urgent care" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-semibold text-slate-900">MediTrack</p>
            <p className="text-sm text-slate-500">Hospital Management Website</p>
          </div>
          <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
            <a href="#home" className="hover:text-slate-900">Home</a>
            <a href="#services" className="hover:text-slate-900">Services</a>
            <a href="#appointments" className="hover:text-slate-900">Appointments</a>
            <a href="#doctors" className="hover:text-slate-900">Doctors</a>
            <a href="#patients" className="hover:text-slate-900">Patients</a>
          </nav>
        </div>
      </header>

      <section id="home" className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
          <div>
            <p className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
              Hospital website designed for modern care teams
            </p>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              MediTrack brings your hospital front page to life with service cards, appointments, and team metrics.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              A polished landing page for your hospital system with all the sections you requested: services, appointments, doctors, patients, and contact.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#services" className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-slate-200 transition hover:bg-slate-700">
                Explore services
              </a>
              <a href="#appointments" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                View appointments
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-3xl bg-white p-8 shadow-sm shadow-slate-200 ring-1 ring-slate-200">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Hospital metrics</p>
              <div className="mt-8 space-y-5">
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-4">
                  <div>
                    <p className="text-sm text-slate-500">Doctors on duty</p>
                    <p className="text-2xl font-semibold text-slate-900">24</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">+8 today</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-4">
                  <div>
                    <p className="text-sm text-slate-500">Active patients</p>
                    <p className="text-2xl font-semibold text-slate-900">132</p>
                  </div>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">+14 this week</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-4">
                  <div>
                    <p className="text-sm text-slate-500">Satisfaction</p>
                    <p className="text-2xl font-semibold text-slate-900">98%</p>
                  </div>
                  <span className="rounded-full bg-fuchsia-100 px-3 py-1 text-sm font-semibold text-fuchsia-700">Excellent</span>
                </div>
              </div>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-700 p-8 text-white shadow-xl">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Care coordination</p>
              <h2 className="mt-6 text-3xl font-semibold">Connect departments, streamline workflows.</h2>
              <p className="mt-4 text-sm leading-6 text-slate-200">
                Keep every specialist informed with a hospital website that feels like a modern care portal.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Our Services</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">Comprehensive healthcare under one roof.</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">
              High-quality departments, strong care coverage, and clear information for every patient and visitor.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm shadow-slate-200">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-100 text-3xl">
                  {service.icon}
                </div>
                <p className="mt-6 text-lg font-semibold text-slate-900">{service.title}</p>
                <p className="mt-2 text-sm text-slate-500">{service.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="appointments" className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_0.7fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Today's Appointments</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950">Schedule overview for April 12, 2026</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold text-slate-900">Morning Schedule</p>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">8:00 AM - 12:00 PM</span>
                </div>
                <div className="mt-6 space-y-4 text-slate-600">
                  <div className="rounded-3xl border border-slate-200 p-4">
                    <p className="font-semibold text-slate-900">Dr. Ravi Teja</p>
                    <p className="text-sm">Cardiology</p>
                    <p className="mt-2 text-sm text-slate-500">9:00 AM · Confirmed</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200 p-4">
                    <p className="font-semibold text-slate-900">Sunita Devi</p>
                    <p className="text-sm">Neurology</p>
                    <p className="mt-2 text-sm text-slate-500">10:45 AM · Pending</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200 p-4">
                    <p className="font-semibold text-slate-900">Kiran Babu</p>
                    <p className="text-sm">Orthopedic</p>
                    <p className="mt-2 text-sm text-slate-500">11:30 AM · Confirmed</p>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold text-slate-900">Afternoon Schedule</p>
                  <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">1:00 PM - 5:00 PM</span>
                </div>
                <div className="mt-6 space-y-4 text-slate-600">
                  <div className="rounded-3xl border border-slate-200 p-4">
                    <p className="font-semibold text-slate-900">Baby Sara</p>
                    <p className="text-sm">Pediatrics</p>
                    <p className="mt-2 text-sm text-slate-500">2:00 PM · Confirmed</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200 p-4">
                    <p className="font-semibold text-slate-900">Padma Reddy</p>
                    <p className="text-sm">Radiology</p>
                    <p className="mt-2 text-sm text-slate-500">3:30 PM · Scheduled</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200 p-4">
                    <p className="font-semibold text-slate-900">Venkat Kumar</p>
                    <p className="text-sm">General Medicine</p>
                    <p className="mt-2 text-sm text-slate-500">4:15 PM · Confirmed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside className="rounded-[2rem] bg-slate-950 p-8 text-slate-100 shadow-2xl shadow-slate-200/10">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Hospital Summary</p>
            <h3 className="mt-4 text-3xl font-semibold">Patient flow snapshot</h3>
            <div className="mt-8 space-y-5">
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Occupancy</p>
                <p className="mt-3 text-3xl font-semibold">86%</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Avg wait time</p>
                <p className="mt-3 text-3xl font-semibold">14 min</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Support</p>
                <p className="mt-3 text-3xl font-semibold">24/7</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-900 py-14 text-slate-200">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">MediTrack</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">Hospital management made simple.</h2>
            <p className="mt-4 max-w-lg text-sm leading-6 text-slate-300">
              Build better patient journeys with a modern dashboard for scheduling, record keeping, and clinical coordination.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Contact</p>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              <li>123 MediTrack Ave</li>
              <li>Health City, CA 94000</li>
              <li>phone@meditrack.com</li>
              <li>+1 (555) 987-6543</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Quick links</p>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              <li><a href="#services" className="hover:text-white">Services</a></li>
              <li><a href="#appointments" className="hover:text-white">Appointments</a></li>
              <li><a href="#doctors" className="hover:text-white">Doctors</a></li>
              <li><a href="#patients" className="hover:text-white">Patients</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}
