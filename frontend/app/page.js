"use client";

import { useMemo, useState } from "react";

const doctors = [
  {
    id: "d1",
    name: "Dr. Maya Patel",
    specialty: "Cardiology",
    status: "Available",
    patients: 42,
    schedule: ["09:00 AM", "11:00 AM", "02:00 PM"],
  },
  {
    id: "d2",
    name: "Dr. Aaron Lee",
    specialty: "Orthopedics",
    status: "In Surgery",
    patients: 37,
    schedule: ["08:30 AM", "10:45 AM", "03:00 PM"],
  },
  {
    id: "d3",
    name: "Dr. Nina Romero",
    specialty: "Pediatrics",
    status: "Available",
    patients: 29,
    schedule: ["09:15 AM", "12:00 PM", "04:00 PM"],
  },
];

const patients = [
  {
    id: "PT-1024",
    name: "Sophia Turner",
    department: "Neurology",
    status: "Under Treatment",
    flow: "Arrived",
    time: "08:45 AM",
  },
  {
    id: "PT-1078",
    name: "Liam Johnson",
    department: "Cardiology",
    status: "Discharged",
    flow: "Departed",
    time: "11:20 AM",
  },
  {
    id: "PT-1133",
    name: "Ava Patel",
    department: "Pediatrics",
    status: "Admitted",
    flow: "Arrived",
    time: "09:10 AM",
  },
  {
    id: "PT-1144",
    name: "Noah Brown",
    department: "Orthopedics",
    status: "Waiting",
    flow: "Waiting",
    time: "10:55 AM",
  },
];

const initialAppointments = [
  {
    id: "a1",
    time: "09:00 AM",
    patient: "Ethan Ross",
    doctor: "Dr. Maya Patel",
    session: "Morning",
  },
  {
    id: "a2",
    time: "10:15 AM",
    patient: "Mia Nguyen",
    doctor: "Dr. Aaron Lee",
    session: "Morning",
  },
  {
    id: "a3",
    time: "01:30 PM",
    patient: "Noah Davis",
    doctor: "Dr. Nina Romero",
    session: "Afternoon",
  },
];

const services = [
  { icon: "❤️", title: "Cardiology", subtitle: "Heart & vascular care" },
  { icon: "🧠", title: "Neurology", subtitle: "Brain & nerve disorders" },
  { icon: "👶", title: "Pediatrics", subtitle: "Child healthcare" },
  { icon: "🦴", title: "Orthopedic", subtitle: "Bone & joint care" },
  { icon: "🧪", title: "Laboratory", subtitle: "Diagnostic tests" },
  { icon: "🚑", title: "Emergency", subtitle: "24/7 urgent care" },
];

export default function Home() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0].id);
  const [selectedDoctorId, setSelectedDoctorId] = useState(doctors[0].id);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  const selectedPatient = useMemo(
    () => patients.find((patient) => patient.id === selectedPatientId) || patients[0],
    [selectedPatientId]
  );

  const selectedDoctor = useMemo(
    () => doctors.find((doctor) => doctor.id === selectedDoctorId) || doctors[0],
    [selectedDoctorId]
  );

  const totalDoctors = doctors.length;
  const totalPatients = patients.length;
  const upcomingAppointments = appointments.length;

  const bookAppointment = (event) => {
    event.preventDefault();

    if (!date || !time) {
      setMessage("Please select both date and time before booking.");
      return;
    }

    const formattedTime = `${time} ${date}`;
    const newAppointment = {
      id: `a${appointments.length + 1}`,
      time: formattedTime,
      patient: selectedPatient.name,
      doctor: selectedDoctor.name,
      session: time < "12:00" ? "Morning" : "Afternoon",
    };

    setAppointments([newAppointment, ...appointments]);
    setMessage(`Appointment booked for ${selectedPatient.name} with ${selectedDoctor.name}.`);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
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
            <a href="#flow" className="hover:text-slate-900">Daily flow</a>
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
              A polished landing page for your hospital system with the new appointment booking workflow and patient details.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#services" className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-slate-200 transition hover:bg-slate-700">
                Explore services
              </a>
              <a href="#appointments" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                Book appointments
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-3xl bg-white p-8 shadow-sm shadow-slate-200 ring-1 ring-slate-200">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Hospital metrics</p>
              <div className="mt-8 space-y-5">
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-4">
                  <div>
                    <p className="text-sm text-slate-500">Total doctors</p>
                    <p className="text-2xl font-semibold text-slate-900">{totalDoctors}</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">Reviewed</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-4">
                  <div>
                    <p className="text-sm text-slate-500">Registered patients</p>
                    <p className="text-2xl font-semibold text-slate-900">{totalPatients}</p>
                  </div>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">Updated</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-4">
                  <div>
                    <p className="text-sm text-slate-500">Upcoming appointments</p>
                    <p className="text-2xl font-semibold text-slate-900">{upcomingAppointments}</p>
                  </div>
                  <span className="rounded-full bg-fuchsia-100 px-3 py-1 text-sm font-semibold text-fuchsia-700">Live</span>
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
        <div className="grid gap-10 xl:grid-cols-[0.9fr_0.7fr]">
          <div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Today's Appointments</p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-950">Schedule overview for April 12, 2026</h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-slate-600">
                Book appointments directly with doctors and review patient details before confirming.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold text-slate-900">Morning Schedule</p>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">8:00 AM - 12:00 PM</span>
                </div>
                <div className="mt-6 space-y-4 text-slate-600">
                  {appointments.filter((item) => item.session === "Morning").map((item) => (
                    <div key={item.id} className="rounded-3xl border border-slate-200 p-4">
                      <p className="font-semibold text-slate-900">{item.patient}</p>
                      <p className="text-sm">{item.doctor}</p>
                      <p className="mt-2 text-sm text-slate-500">{item.time}</p>
                    </div>
                  ))}
                  {appointments.filter((item) => item.session === "Morning").length === 0 && (
                    <p className="text-sm text-slate-500">No morning appointments yet.</p>
                  )}
                </div>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold text-slate-900">Afternoon Schedule</p>
                  <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">1:00 PM - 5:00 PM</span>
                </div>
                <div className="mt-6 space-y-4 text-slate-600">
                  {appointments.filter((item) => item.session === "Afternoon").map((item) => (
                    <div key={item.id} className="rounded-3xl border border-slate-200 p-4">
                      <p className="font-semibold text-slate-900">{item.patient}</p>
                      <p className="text-sm">{item.doctor}</p>
                      <p className="mt-2 text-sm text-slate-500">{item.time}</p>
                    </div>
                  ))}
                  {appointments.filter((item) => item.session === "Afternoon").length === 0 && (
                    <p className="text-sm text-slate-500">No afternoon appointments yet.</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <aside className="rounded-[2rem] bg-slate-950 p-8 text-slate-100 shadow-2xl shadow-slate-200/10">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Patient booking</p>
            <h3 className="mt-4 text-3xl font-semibold">Book a new appointment</h3>
            <form onSubmit={bookAppointment} className="mt-8 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-300">Select patient</label>
                <select
                  value={selectedPatientId}
                  onChange={(event) => setSelectedPatientId(event.target.value)}
                  className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                >
                  {patients.map((patient) => (
                    <option key={patient.id} value={patient.id} className="bg-white text-slate-900">
                      {patient.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300">Patient details</label>
                <div className="mt-3 rounded-3xl border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
                  <p className="font-semibold text-white">{selectedPatient.name}</p>
                  <p>ID: {selectedPatient.id}</p>
                  <p>Department: {selectedPatient.department}</p>
                  <p>Status: {selectedPatient.status}</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300">Choose doctor</label>
                <select
                  value={selectedDoctorId}
                  onChange={(event) => setSelectedDoctorId(event.target.value)}
                  className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                >
                  {doctors.map((doctor) => (
                    <option key={doctor.id} value={doctor.id} className="bg-white text-slate-900">
                      {doctor.name} – {doctor.specialty}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300">Doctor availability</label>
                <div className="mt-3 rounded-3xl border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
                  <p className="font-semibold text-white">{selectedDoctor.name}</p>
                  <p>Specialty: {selectedDoctor.specialty}</p>
                  <p>Status: {selectedDoctor.status}</p>
                  <p>Current patient load: {selectedDoctor.patients}</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-300">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300">Time</label>
                  <input
                    type="time"
                    value={time}
                    onChange={(event) => setTime(event.target.value)}
                    className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
              >
                Book Appointment
              </button>
              {message && <p className="text-sm text-slate-200">{message}</p>}
            </form>
          </aside>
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
              <div key={doctor.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-xl font-semibold text-slate-900">{doctor.name}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-500">{doctor.specialty}</p>
                <div className="mt-5 space-y-3 rounded-3xl bg-slate-100 p-4 text-sm text-slate-700">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Status</span>
                    <span>{doctor.status}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Patients</span>
                    <span>{doctor.patients}</span>
                  </div>
                  <div>
                    <p className="font-semibold">Today’s slots</p>
                    <p className="mt-2 text-xs text-slate-600">{doctor.schedule.join(" • ")}</p>
                  </div>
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
                <th className="px-6 py-4 font-semibold">Flow</th>
                <th className="px-6 py-4 font-semibold">Time</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">{patient.id}</td>
                  <td className="px-6 py-4">{patient.name}</td>
                  <td className="px-6 py-4">{patient.department}</td>
                  <td className="px-6 py-4 text-slate-600">{patient.status}</td>
                  <td className="px-6 py-4 text-slate-600">{patient.flow}</td>
                  <td className="px-6 py-4 text-slate-600">{patient.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="flow" className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Daily patient flow</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">Who is coming, going, and waiting today</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">
              See daily patient flow alongside doctor availability and appointment bookings.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {patients.map((patient) => (
              <div key={patient.id} className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
                <p className="text-sm text-slate-500">{patient.flow}</p>
                <p className="mt-3 text-xl font-semibold text-slate-900">{patient.name}</p>
                <p className="mt-2 text-sm text-slate-600">{patient.department}</p>
                <p className="mt-4 text-sm text-slate-500">Updated at {patient.time}</p>
              </div>
            ))}
          </div>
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
              <li><a href="#flow" className="hover:text-white">Daily flow</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}
