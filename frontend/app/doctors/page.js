"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [doctorSearch, setDoctorSearch] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  const specialties = useMemo(
    () => [...new Set(doctors.map((doctor) => doctor.specialty || doctor.Department?.name).filter(Boolean))],
    [doctors]
  );

  useEffect(() => {
    async function loadDoctors() {
      try {
        const response = await axios.get(`${API_BASE}/api/doctors`);
        setDoctors(response.data || []);
      } catch (err) {
        console.error(err);
        setError("Unable to load doctors. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    loadDoctors();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 rounded-3xl bg-white p-10 shadow-xl shadow-slate-200">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Doctors</p>
          <h1 className="mt-6 text-4xl font-semibold text-slate-950">Find the right specialist for your care</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Browse doctor specialties, available schedules, and contact details. Choose a specialist and then return to the booking page to reserve your appointment.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/" className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
              Back to Home
            </Link>
            <Link href="/#appointments" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
              Book appointment
            </Link>
          </div>
        </div>

        {loading && <p className="text-slate-600">Loading doctors...</p>}
        {error && <p className="text-red-600">{error}</p>}

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Doctor directory</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950">Search by name or specialty.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Search</label>
              <input
                type="search"
                value={doctorSearch}
                onChange={(event) => setDoctorSearch(event.target.value)}
                placeholder="Search by name or specialty"
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Specialty</label>
              <select
                value={specialtyFilter}
                onChange={(event) => setSpecialtyFilter(event.target.value)}
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
              >
                <option value="">All specialties</option>
                {specialties.map((specialty) => (
                  <option key={specialty} value={specialty}>
                    {specialty}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {filteredDoctors.length === 0 && !loading && (
            <div className="col-span-full rounded-3xl border border-slate-200 bg-slate-50 p-8 text-slate-600">
              No doctors match your current search. Clear the filters or search again.
            </div>
          )}
          {filteredDoctors.map((doctor) => (
            <div key={doctor.id} className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xl font-semibold text-slate-900">{doctor.User?.name || doctor.name || 'Doctor'}</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-500">{doctor.specialty || doctor.Department?.name || 'General'}</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                  {doctor.status || 'Available'}
                </span>
              </div>

              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <p><span className="font-semibold text-slate-900">Email:</span> {doctor.User?.email || doctor.email || 'Not available'}</p>
                <p><span className="font-semibold text-slate-900">Patients:</span> {doctor.patients ?? '—'}</p>
                <p><span className="font-semibold text-slate-900">License:</span> {doctor.licenseNumber || 'Not assigned'}</p>
                <p><span className="font-semibold text-slate-900">Department:</span> {doctor.department || doctor.Department?.name || 'General Medicine'}</p>
                <p><span className="font-semibold text-slate-900">Availability:</span></p>
                <div className="flex flex-wrap gap-2">
                  {(doctor.schedule || []).length > 0 ? (
                    doctor.schedule.map((slot, index) => (
                      <span key={index} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                        {slot}
                      </span>
                    ))
                  ) : (
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">No schedule available</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
