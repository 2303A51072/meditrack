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
  "Emergency Care",
  "Laboratory Services",
  "Radiology",
  "Pharmacy",
  "Outpatient Clinics",
  "Surgical Suites",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-lg font-semibold text-slate-900">MediTrack</p>
            <p className="text-sm text-slate-500">Hospital Management System</p>
          </div>
          <nav className="flex items-center gap-6 text-sm text-slate-600">
            <a href="#home" className="hover:text-slate-900">Home</a>
            <a href="#doctors" className="hover:text-slate-900">Doctors</a>
            <a href="#patients" className="hover:text-slate-900">Patients</a>
            <a href="#appointments" className="hover:text-slate-900">Appointments</a>
            <a href="#services" className="hover:text-slate-900">Services</a>
            <a href="#contact" className="rounded-full bg-slate-900 px-4 py-2 text-white hover:bg-slate-700">Contact</a>
          </nav>
        </div>
      </header>

      <section id="home" className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
              Trusted hospital operations for your care team
            </p>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              MediTrack Hospital Management — streamlined care from reception to recovery.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Manage doctors, patients, appointments, and departments with one polished dashboard, built for fast coordination and better outcomes.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#appointments" className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-slate-200 transition hover:bg-slate-700">
                View Appointments
              </a>
              <a href="#services" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                Explore Services
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-3xl bg-white p-8 shadow-sm shadow-slate-200 ring-1 ring-slate-200">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Live hospital stats</p>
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
              <h2 className="mt-6 text-3xl font-semibold">Faster handoffs, clearer records, safer care.</h2>
              <p className="mt-4 text-sm leading-6 text-slate-200">
                Bring scheduling, patient tracking, and service delivery together in one easy system for every role in the hospital.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="doctors" className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Doctors</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">Your medical team at a glance.</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">
              Our specialists are ready across cardiology, orthopedics, pediatrics, and more — with live availability updates and patient load tracking.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {doctors.map((doctor) => (
              <div key={doctor.name} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-xl font-semibold text-slate-900">{doctor.name}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-500">{doctor.specialty}</p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">{doctor.status}</span>
                  <span className="text-sm text-slate-600">{doctor.patients} patients</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="patients" className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Patient records</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950">Critical patient data all in one table.</h2>
          </div>
          <div className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">Live status overview</div>
        </div>
        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full border-collapse text-left text-sm text-slate-700">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-900">
              <tr>
                <th className="px-6 py-4 font-semibold">Patient ID</th>
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Department</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">{patient.id}</td>
                  <td className="px-6 py-4">{patient.name}</td>
                  <td className="px-6 py-4">{patient.department}</td>
                  <td className="px-6 py-4 text-slate-600">{patient.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="appointments" className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Today's appointments</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">Care schedules by session.</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">
              Keep the day moving with an organized view of morning and afternoon exams, consultations, and follow-ups.
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
              <h3 className="text-xl font-semibold text-slate-900">Morning</h3>
              <ul className="mt-6 space-y-4">
                {appointments.morning.map((item) => (
                  <li key={item.time} className="rounded-2xl border border-slate-200 px-4 py-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-base font-semibold text-slate-900">{item.time}</p>
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">Confirmed</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-600">{item.patient} with {item.doctor}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
              <h3 className="text-xl font-semibold text-slate-900">Afternoon</h3>
              <ul className="mt-6 space-y-4">
                {appointments.afternoon.map((item) => (
                  <li key={item.time} className="rounded-2xl border border-slate-200 px-4 py-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-base font-semibold text-slate-900">{item.time}</p>
                      <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">Scheduled</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-600">{item.patient} with {item.doctor}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Services</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950">Every department supported with precision.</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-600">
            From emergency care to outpatient clinics, manage each department's flow with confidence.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-lg font-semibold text-slate-900">{service}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Fast, reliable hospital services designed for patients, providers, and operations.
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className="border-t border-slate-200 bg-slate-900 py-14 text-slate-200">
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
              <li><a href="#doctors" className="hover:text-white">Doctors</a></li>
              <li><a href="#patients" className="hover:text-white">Patients</a></li>
              <li><a href="#appointments" className="hover:text-white">Appointments</a></li>
              <li><a href="#services" className="hover:text-white">Services</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}
