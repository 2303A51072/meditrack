"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const services = [
  { icon: "❤️", title: "Cardiology", subtitle: "Heart & vascular care" },
  { icon: "🧠", title: "Neurology", subtitle: "Brain & nerve disorders" },
  { icon: "👶", title: "Pediatrics", subtitle: "Child healthcare" },
  { icon: "🦴", title: "Orthopedic", subtitle: "Bone & joint care" },
  { icon: "🧪", title: "Laboratory", subtitle: "Diagnostic tests" },
  { icon: "🚑", title: "Emergency", subtitle: "24/7 urgent care" },
];

export default function Home() {
  const [patientName, setPatientName] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [doctorSearch, setDoctorSearch] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const filteredDoctors = useMemo(() => {
    const search = doctorSearch.trim().toLowerCase();

    return doctors.filter((doctor) => {
      const text = `${doctor.User?.name || doctor.name || ""} ${doctor.specialty || doctor.Department?.name || ""}`.toLowerCase();
      const matchesSearch = search === "" || text.includes(search);
      const matchesSpecialty =
        specialtyFilter === "" ||
        (doctor.specialty || doctor.Department?.name || "").toLowerCase() === specialtyFilter.toLowerCase();
      return matchesSearch && matchesSpecialty;
    });
  }, [doctors, doctorSearch, specialtyFilter]);

  const minDate = useMemo(() => new Date().toISOString().split("T")[0], []);

  const selectedDoctor = useMemo(
    () => doctors.find((doctor) => doctor.id === selectedDoctorId) || doctors[0] || null,
    [doctors, selectedDoctorId]
  );

  const totalDoctors = doctors.length;
  const upcomingAppointments = appointments.length;

  useEffect(() => {
    fetchDoctors();
    fetchAppointments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchDoctors() {
    try {
      const response = await axios.get(`${API_BASE}/api/doctors`);
      setDoctors(response.data || []);
      if (!selectedDoctorId && response.data?.length) {
        setSelectedDoctorId(response.data[0].id);
      }
    } catch (error) {
      console.error(error);
      setMessage("Unable to load doctors. Is the backend running?");
    }
  }

  async function fetchAppointments() {
    try {
      const response = await axios.get(`${API_BASE}/api/appointments`);
      setAppointments(response.data || []);
    } catch (error) {
      console.error(error);
      setMessage("Unable to load appointments.");
    }
  }

  function formatDatetime(datetime) {
    if (!datetime) return "No date selected";
    const parsed = new Date(datetime);
    if (Number.isNaN(parsed.getTime())) return datetime;
    return parsed.toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  async function handleBooking(event) {
    event.preventDefault();
    setMessage("");
    setMessageType("");

    if (!patientName || !patientEmail || !selectedDoctorId || !date || !time) {
      setMessage("Please provide your name, email, doctor, date, and time.");
      setMessageType("error");
      return;
    }

    if (!phone) {
      setMessage("Phone number is required so SMS appointment confirmation can be sent.");
      setMessageType("error");
      return;
    }

    const datetime = `${date}T${time}:00`;
    const appointmentTime = new Date(datetime);
    if (Number.isNaN(appointmentTime.getTime())) {
      setMessage("Please choose a valid appointment date and time.");
      setMessageType("error");
      return;
    }

    if (appointmentTime < new Date()) {
      setMessage("Appointment must be scheduled for a future date and time.");
      setMessageType("error");
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API_BASE}/api/appointments`, {
        doctorId: selectedDoctorId,
        datetime,
        reason,
        patientName,
        patientEmail,
        phone,
      });
      setMessage("Appointment booked successfully.");
      setMessageType("success");
      setReason("");
      setDate("");
      setTime("");
      setPatientName("");
      setPatientEmail("");
      setPhone("");
      fetchAppointments();
    } catch (error) {
      console.error(error);
      setMessage(error?.response?.data?.message || "Booking failed.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-semibold text-slate-900">MediTrack</p>
            <p className="text-sm text-slate-500">Patient appointment booking portal</p>
          </div>
          <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
            <a href="#home" className="hover:text-slate-900">Home</a>
            <a href="#appointments" className="hover:text-slate-900">Book</a>
            <Link href="/doctors" className="hover:text-slate-900">Doctors</Link>
            <Link href="/patients" className="hover:text-slate-900">Patients</Link>
            <Link href="/hospital" className="hover:text-slate-900">Hospital</Link>
            <Link href="/about" className="hover:text-slate-900">About</Link>
            <Link href="/login" className="hover:text-slate-900">Admin</Link>
          </nav>
        </div>
      </header>

      <section id="home" className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">
          <div>
            <p className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
              Hospital booking with a patient-first vision
            </p>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              MediTrack makes doctor appointments fast, clear, and accessible.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              A complete project-ready hospital booking app that delivers doctor details, patient-friendly scheduling, and public access without login friction.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#appointments" className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-slate-200 transition hover:bg-slate-700">
                Start booking
              </a>
              <Link href="/doctors" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                Browse doctors
              </Link>
              <Link href="/patients" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                Patient portal
              </Link>
              <Link href="/hospital" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                Hospital overview
              </Link>
              <Link href="/about" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                About MediTrack
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-8 text-white shadow-xl">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Project vision</p>
              <h2 className="text-3xl font-semibold">A polished healthcare booking project</h2>
              <p className="text-sm leading-6 text-slate-300">
                Designed as a practical hospital management prototype, MediTrack lets patients book appointments, view doctor profiles, and track booking status in one polished interface.
              </p>
              <div className="grid gap-4 text-sm text-slate-300 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-900 p-4">
                  <p className="font-semibold">Fast booking</p>
                  <p className="mt-2 text-slate-400">Schedule without signing in.</p>
                </div>
                <div className="rounded-3xl bg-slate-900 p-4">
                  <p className="font-semibold">Patient-first</p>
                  <p className="mt-2 text-slate-400">Simple form for every appointment.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="appointments" className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 xl:grid-cols-[0.9fr_0.7fr]">
          <div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Patient booking</p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-950">Choose the right specialist for your visit.</h2>
              </div>
                    <div className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">No login required</div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold text-slate-900">Your appointments</p>
                  <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">{upcomingAppointments} booked</span>
                </div>
                <div className="mt-6 space-y-4 text-slate-600">
                  {appointments.map((item) => (
                    <div key={item.id} className="rounded-3xl border border-slate-200 p-4">
                      <p className="font-semibold text-slate-900">
                        {item.Doctor?.User?.name
                          ? `Dr. ${item.Doctor.User.name}`
                          : item.Doctor?.specialty
                          ? `Dr. ${item.Doctor.specialty}`
                          : item.doctor || "Doctor"}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        {item.Doctor?.specialty ? item.Doctor.specialty : "Specialist"} • {formatDatetime(item.datetime)}
                      </p>
                      <p className="mt-2 text-sm text-slate-500">Status: {item.status || "pending"}</p>
                    </div>
                  ))}
                  {appointments.length === 0 && <p className="text-sm text-slate-500">No appointments booked yet.</p>}
                </div>
              </div>

              <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold text-slate-900">Book a new appointment</p>
                </div>
                <form onSubmit={handleBooking} className="mt-6 space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Patient name</label>
                    <input
                      type="text"
                      value={patientName}
                      onChange={(event) => setPatientName(event.target.value)}
                      className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700">Email</label>
                    <input
                      type="email"
                      value={patientEmail}
                      onChange={(event) => setPatientEmail(event.target.value)}
                      className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                      placeholder="patient@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700">Phone</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                      placeholder="Phone number"
                      required
                    />
                    <p className="mt-2 text-sm text-slate-500">Enter a mobile number so appointment SMS confirmation can be sent.</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700">Choose doctor</label>
                    <select
                      value={selectedDoctorId || ""}
                      onChange={(event) => setSelectedDoctorId(Number(event.target.value))}
                      className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                    >
                      <option value="" disabled>
                        {filteredDoctors.length ? 'Select a doctor' : 'No doctors available'}
                      </option>
                      {filteredDoctors.map((doctor) => (
                        <option key={doctor.id} value={doctor.id}>
                          {doctor.User?.name || doctor.name || 'Doctor'} — {doctor.specialty || doctor.Department?.name || 'General'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Date</label>
                      <input
                        type="date"
                        min={minDate}
                        value={date}
                        onChange={(event) => setDate(event.target.value)}
                        className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Time</label>
                      <input
                        type="time"
                        value={time}
                        onChange={(event) => setTime(event.target.value)}
                        className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700">Appointment reason</label>
                    <input
                      type="text"
                      value={reason}
                      onChange={(event) => setReason(event.target.value)}
                      className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                      placeholder="e.g. consultation, follow-up"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Saving..." : "Book appointment"}
                  </button>
                  {message && (
                    <p className={`text-sm ${messageType === 'success' ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {message}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="doctors" className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Doctors</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">Choose the right specialist for your visit.</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">
              Patients can compare available doctors, specialties, and time slots before booking.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-700">Search doctors</label>
              <input
                type="search"
                value={doctorSearch}
                onChange={(event) => setDoctorSearch(event.target.value)}
                placeholder="Search by name or specialty"
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
              />
            </div>
            <div className="w-full sm:w-auto">
              <label className="block text-sm font-medium text-slate-700">Filter specialty</label>
              <select
                value={specialtyFilter}
                onChange={(event) => setSpecialtyFilter(event.target.value)}
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
              >
                <option value="">All specialties</option>
                {[...new Set(doctors.map((doctor) => doctor.specialty || doctor.Department?.name).filter(Boolean))].map((specialty) => (
                  <option key={specialty} value={specialty}>
                    {specialty}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {filteredDoctors.length === 0 && (
              <div className="col-span-full rounded-3xl border border-slate-200 bg-slate-50 p-8 text-slate-600">
                No doctors match your search. Try a different name or clear the filter.
              </div>
            )}
            {filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-xl font-semibold text-slate-900">{doctor.User?.name || doctor.name || 'Doctor'}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-500">{doctor.specialty || doctor.Department?.name || 'General'}</p>
                <div className="mt-5 space-y-3 rounded-3xl bg-slate-100 p-4 text-sm text-slate-700">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Email</span>
                    <span>{doctor.User?.email || doctor.email || '—'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Department</span>
                    <span>{doctor.department || doctor.Department?.name || 'General'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">License</span>
                    <span>{doctor.licenseNumber || 'Not assigned'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Status</span>
                    <span>{doctor.status || 'Available'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Current load</span>
                    <span>{doctor.patients ?? 'N/A'}</span>
                  </div>
                  <div>
                    <p className="font-semibold">Available slots</p>
                    <p className="mt-2 text-xs text-slate-600">{doctor.schedule?.join(' • ') || 'Not available'}</p>
                  </div>
                </div>
                <div className="mt-4 rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
                  <p className="font-semibold">About</p>
                  <p className="mt-2 text-sm text-slate-600">{doctor.bio || 'Expert care tailored to patient needs.'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="guide" className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">How it works</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950">Patient booking made simple.</h2>
          </div>
          <div className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">Fast access</div>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Step 1</p>
            <h3 className="mt-4 text-xl font-semibold text-slate-900">Enter your details</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">Provide your patient information and prepare to book your visit.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Step 2</p>
            <h3 className="mt-4 text-xl font-semibold text-slate-900">Pick a doctor</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">Browse doctors by specialty and availability.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Step 3</p>
            <h3 className="mt-4 text-xl font-semibold text-slate-900">Book the appointment</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">Choose a time, add reason, and confirm your visit.</p>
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
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#appointments" className="hover:text-white">Appointments</a></li>
              <li><a href="#doctors" className="hover:text-white">Doctors</a></li>
              <li><a href="#guide" className="hover:text-white">Guide</a></li>
              <li><Link href="/admin" className="hover:text-white">Admin dashboard</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}
