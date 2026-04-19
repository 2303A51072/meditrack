"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function AdminPage() {
  const [token, setToken] = useState("");
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);

  const completedAppointments = appointments.filter((appointment) => appointment.status === "completed");
  const activeAppointments = appointments.filter((appointment) => appointment.status !== "completed");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const savedToken = localStorage.getItem("meditrack_token");
    const savedUser = localStorage.getItem("meditrack_user");
    if (savedToken) setToken(savedToken);
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    if (!token) return;
    fetchPatients();
    fetchAppointments();
  }, [token]);

  async function fetchPatients() {
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.get(`${API_BASE}/api/admin/patients`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPatients(response.data || []);
    } catch (error) {
      setMessage(error?.response?.data?.message || "Unable to load patients.");
    } finally {
      setLoading(false);
    }
  }

  async function fetchAppointments() {
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.get(`${API_BASE}/api/admin/appointments`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAppointments(response.data || []);
    } catch (error) {
      setMessage(error?.response?.data?.message || "Unable to load appointments.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem("meditrack_token");
    localStorage.removeItem("meditrack_user");
    setToken("");
    setPatients([]);
    setUser(null);
    setMessage("Logged out successfully.");
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Admin dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950">Saved patients</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Admins can review patient details for all appointments booked through MediTrack.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/login" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
              Admin login
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Logout
            </button>
          </div>
        </div>

        {!token ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200">
            <p className="text-sm text-slate-600">You must log in as an admin to view patient details.</p>
            <p className="mt-4 text-sm text-slate-500">Use the login page to authenticate, then return to this page.</p>
            <div className="mt-6">
              <Link href="/login" className="inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
                Go to admin login
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
              <p className="text-sm text-slate-500">Signed in as</p>
              <p className="mt-2 text-lg font-semibold text-slate-900">{user?.name || 'Admin'}</p>
              <p className="text-sm text-slate-600">{user?.email}</p>
            </div>

            {message && <p className="text-sm text-rose-700">{message}</p>}

            <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-lg font-semibold text-slate-900">Patient list</p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={fetchPatients}
                    className="rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                  >
                    Refresh patients
                  </button>
                  <button
                    type="button"
                    onClick={fetchAppointments}
                    className="rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                  >
                    Refresh bookings
                  </button>
                </div>
              </div>

              {loading ? (
                <p className="mt-6 text-sm text-slate-500">Loading data...</p>
              ) : patients.length === 0 ? (
                <p className="mt-6 text-sm text-slate-500">No patients saved yet.</p>
              ) : (
                <div className="mt-6 grid gap-4">
                  {patients.map((patient) => (
                    <div key={patient.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                      <p className="text-lg font-semibold text-slate-900">{patient.User?.name || 'Unnamed patient'}</p>
                      <p className="mt-1 text-sm text-slate-600">{patient.User?.email}</p>
                      <div className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                        <div>
                          <p className="font-semibold text-slate-900">Phone</p>
                          <p>{patient.phone || 'Not provided'}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">Joined</p>
                          <p>{new Date(patient.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-900">Appointment bookings</p>
                  <p className="text-sm text-slate-500">Showing active and completed patient appointments</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">Total: {appointments.length}</span>
                  <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">Completed: {completedAppointments.length}</span>
                </div>
              </div>

              {loading ? (
                <p className="mt-6 text-sm text-slate-500">Loading bookings...</p>
              ) : appointments.length === 0 ? (
                <p className="mt-6 text-sm text-slate-500">No appointments have been booked yet.</p>
              ) : (
                <div className="mt-6 space-y-6">
                  {completedAppointments.length > 0 && (
                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                      <div className="mb-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-lg font-semibold text-slate-900">Completed appointments</p>
                          <p className="text-sm text-slate-500">All finished bookings in the system.</p>
                        </div>
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">{completedAppointments.length} completed</span>
                      </div>
                      <div className="grid gap-4">
                        {completedAppointments.map((appointment) => (
                          <div key={appointment.id} className="rounded-3xl border border-slate-200 bg-white p-5">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                              <div>
                                <p className="text-lg font-semibold text-slate-900">{appointment.Patient?.User?.name || 'Unknown patient'}</p>
                                <p className="text-sm text-slate-600">{appointment.Patient?.User?.email || 'No email'} • {appointment.Patient?.phone || 'No phone'}</p>
                              </div>
                              <div className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">Completed</div>
                            </div>
                            <div className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                              <div>
                                <p className="font-semibold text-slate-900">Doctor</p>
                                <p>{appointment.Doctor?.User?.name ? `Dr. ${appointment.Doctor.User.name}` : appointment.Doctor?.specialty || 'Unknown doctor'}</p>
                              </div>
                              <div>
                                <p className="font-semibold text-slate-900">Date & time</p>
                                <p>{new Date(appointment.datetime).toLocaleString()}</p>
                              </div>
                            </div>
                            <div className="mt-4 text-sm text-slate-700">
                              <p className="font-semibold text-slate-900">Reason</p>
                              <p>{appointment.reason || 'General consultation'}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-semibold text-slate-900">Other appointment bookings</p>
                      <p className="text-sm text-slate-500">Pending and confirmed visits</p>
                    </div>
                    {activeAppointments.length === 0 ? (
                      <p className="mt-6 text-sm text-slate-500">No active bookings at the moment.</p>
                    ) : (
                      <div className="mt-6 grid gap-4">
                        {activeAppointments.map((appointment) => (
                          <div key={appointment.id} className="rounded-3xl border border-slate-200 bg-white p-5">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                              <div>
                                <p className="text-lg font-semibold text-slate-900">{appointment.Patient?.User?.name || 'Unknown patient'}</p>
                                <p className="text-sm text-slate-600">{appointment.Patient?.User?.email || 'No email'} • {appointment.Patient?.phone || 'No phone'}</p>
                              </div>
                              <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">{appointment.status || 'pending'}</div>
                            </div>
                            <div className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                              <div>
                                <p className="font-semibold text-slate-900">Doctor</p>
                                <p>{appointment.Doctor?.User?.name ? `Dr. ${appointment.Doctor.User.name}` : appointment.Doctor?.specialty || 'Unknown doctor'}</p>
                              </div>
                              <div>
                                <p className="font-semibold text-slate-900">Date & time</p>
                                <p>{new Date(appointment.datetime).toLocaleString()}</p>
                              </div>
                            </div>
                            <div className="mt-4 text-sm text-slate-700">
                              <p className="font-semibold text-slate-900">Reason</p>
                              <p>{appointment.reason || 'General consultation'}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
