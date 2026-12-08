"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  loginAndGetRsvpList,
  addAdminGuest,
  saveAdminRsvpList,
  type RsvpGuest,
} from "../actions";

export default function CoupleAdminPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");
  const [actionError, setActionError] = useState("");
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [guestList, setGuestList] = useState<RsvpGuest[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "All" | RsvpGuest["attending"]
  >("All");

  const [newGuestForm, setNewGuestForm] = useState({
    guestName: "",
    attending: "Pending" as RsvpGuest["attending"],
    guestCount: 1,
    dietaryNotes: "",
  });

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setLoading(true);

    const res = await loginAndGetRsvpList(username, password);
    setLoading(false);

    if (res.ok && res.guests) {
      setGuestList(res.guests);
      setAuthenticated(true);
    } else {
      setAuthError(res.error || "Invalid username or password.");
    }
  };

  const handleAddManual = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError("");

    const res = await addAdminGuest(username, password, newGuestForm);
    if (res.ok && res.guests) {
      setGuestList(res.guests);
      setNewGuestForm({
        guestName: "",
        attending: "Pending",
        guestCount: 1,
        dietaryNotes: "",
      });
    } else {
      setActionError(res.error || "Could not add guest.");
    }
  };

  const handleStatusChange = async (
    id: number,
    newStatus: RsvpGuest["attending"]
  ) => {
    setActionError("");
    const updated = guestList.map((g) =>
      g.id === id
        ? {
            ...g,
            attending: newStatus,
            guestCount:
              newStatus === "Declined"
                ? 0
                : g.guestCount === 0
                ? 1
                : g.guestCount,
          }
        : g
    );
    setGuestList(updated);
    await saveAdminRsvpList(username, password, updated);
  };

  const handleDelete = async (id: number, name: string) => {
    if (!window.confirm(`Remove "${name}" from the guest list?`)) return;
    setActionError("");
    const updated = guestList.filter((g) => g.id !== id);
    setGuestList(updated);
    await saveAdminRsvpList(username, password, updated);
  };

  const handleRefresh = async () => {
    setActionError("");
    setRefreshing(true);
    const res = await loginAndGetRsvpList(username, password);
    setRefreshing(false);
    if (res.ok && res.guests) {
      setGuestList(res.guests);
    }
  };

  const getStatusBadgeStyle = (status: RsvpGuest["attending"]) => {
    switch (status) {
      case "Attending":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Declined":
        return "bg-rose-50 text-rose-700 border-rose-200";
      default:
        return "bg-amber-50 text-amber-700 border-amber-200";
    }
  };

  // --- LOGIN SCREEN ---
  if (!authenticated) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-stone-50 via-rose-50/30 to-stone-100 py-12 px-4 flex items-center justify-center">
        <div
          className={`w-full max-w-md transition-all duration-1000 ease-out transform ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="mb-4">
            <Link
              href="/rsvp"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-rose-700 transition-colors"
            >
              <span>←</span> Back to RSVP Form
            </Link>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl shadow-stone-200/60 border border-stone-200/80 overflow-hidden">
            <div className="h-1.5 w-full bg-gradient-to-r from-rose-300 via-rose-700 to-rose-300" />

            <div className="p-6 sm:p-8">
              <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-100 text-rose-700 flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>

              <p className="text-xs uppercase tracking-[0.2em] text-rose-700 font-semibold mb-1">
                Private Dashboard
              </p>
              <h1 className="text-2xl sm:text-3xl font-serif text-stone-800 mb-2">
                Couple &amp; Admin Login
              </h1>
              <p className="text-stone-500 text-sm mb-6">
                Sign in to view responses, manage seat counts, and update your
                wedding guest list.
              </p>

              <form onSubmit={handleLogin} className="space-y-4">
                {authError && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2">
                    <span className="font-bold">!</span>
                    <span>{authError}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="admin-username"
                    className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5"
                  >
                    Username
                  </label>
                  <input
                    id="admin-username"
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-stone-50/70 border border-stone-200 text-stone-800 placeholder:text-stone-400 text-sm focus:outline-none focus:bg-white focus:border-rose-600 focus:ring-2 focus:ring-rose-600/15 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5"
                  >
                    Password
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-stone-50/70 border border-stone-200 text-stone-800 placeholder:text-stone-400 text-sm focus:outline-none focus:bg-white focus:border-rose-600 focus:ring-2 focus:ring-rose-600/15 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 bg-rose-700 hover:bg-rose-800 disabled:bg-rose-400 text-white font-medium rounded-full shadow-md shadow-rose-700/20 transition-all duration-300 text-sm tracking-wide cursor-pointer mt-2"
                >
                  {loading ? "Signing in..." : "Unlock Guest List"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // --- DASHBOARD CALCULATIONS ---
  const totalAttending = guestList
    .filter((g) => g.attending === "Attending")
    .reduce((sum, g) => sum + g.guestCount, 0);
  const totalDeclined = guestList.filter(
    (g) => g.attending === "Declined"
  ).length;
  const totalPending = guestList.filter(
    (g) => g.attending === "Pending"
  ).length;

  const filteredGuests = guestList.filter((g) => {
    const matchesStatus =
      statusFilter === "All" || g.attending === statusFilter;
    const matchesSearch =
      g.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.dietaryNotes.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // --- ADMIN DASHBOARD ---
  return (
    <main className="min-h-screen bg-gradient-to-b from-stone-50 via-rose-50/20 to-stone-100 py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Top Header Card */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-sm border border-stone-200/80 overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-rose-300 via-rose-700 to-rose-300" />
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-rose-700 font-semibold mb-1">
                Couple &amp; Organizer Portal
              </p>
              <h1 className="text-2xl sm:text-3xl font-serif text-stone-800">
                Wedding Guest List
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
             
              <button
                type="button"
                onClick={handleRefresh}
                disabled={refreshing}
                className="px-4 py-2 text-xs font-medium text-stone-700 bg-white hover:bg-stone-50 border border-stone-200 rounded-full transition-colors cursor-pointer disabled:opacity-50"
              >
                {refreshing ? "Refreshing..." : "Refresh"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthenticated(false);
                  setUsername("");
                  setPassword("");
                  setGuestList([]);
                }}
                className="px-4 py-2 text-xs font-medium text-white bg-rose-700 hover:bg-rose-800 rounded-full shadow-sm transition-colors cursor-pointer"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Summary Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm">
            <span className="text-xs uppercase tracking-wider font-semibold text-emerald-700">
              Confirmed Seats
            </span>
            <p className="text-3xl font-serif text-stone-800 mt-1">
              {totalAttending}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm">
            <span className="text-xs uppercase tracking-wider font-semibold text-amber-700">
              Pending Replies
            </span>
            <p className="text-3xl font-serif text-stone-800 mt-1">
              {totalPending}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm">
            <span className="text-xs uppercase tracking-wider font-semibold text-rose-700">
              Declined
            </span>
            <p className="text-3xl font-serif text-stone-800 mt-1">
              {totalDeclined}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm">
            <span className="text-xs uppercase tracking-wider font-semibold text-stone-500">
              Total Entries
            </span>
            <p className="text-3xl font-serif text-stone-800 mt-1">
              {guestList.length}
            </p>
          </div>
        </div>

        {/* Manual Add Entry Card */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-700 mb-4">
            Add Guest Manually
          </h2>

          {actionError && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2">
              <span className="font-bold">!</span>
              <span>{actionError}</span>
            </div>
          )}

          <form
            onSubmit={handleAddManual}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3"
          >
            <input
              type="text"
              placeholder="Guest or Family Name *"
              value={newGuestForm.guestName}
              onChange={(e) =>
                setNewGuestForm({ ...newGuestForm, guestName: e.target.value })
              }
              required
              className="sm:col-span-4 px-4 py-2.5 rounded-xl bg-stone-50/70 border border-stone-200 text-stone-800 placeholder:text-stone-400 text-sm focus:outline-none focus:bg-white focus:border-rose-600"
            />

            <select
              value={newGuestForm.attending}
              onChange={(e) =>
                setNewGuestForm({
                  ...newGuestForm,
                  attending: e.target.value as RsvpGuest["attending"],
                })
              }
              className="sm:col-span-2 px-3 py-2.5 rounded-xl bg-stone-50/70 border border-stone-200 text-stone-800 text-sm focus:outline-none focus:bg-white focus:border-rose-600"
            >
              <option value="Pending">Pending</option>
              <option value="Attending">Attending</option>
              <option value="Declined">Declined</option>
            </select>

            <input
              type="number"
              min={1}
              max={15}
              title="Number of seats"
              value={newGuestForm.guestCount}
              disabled={newGuestForm.attending === "Declined"}
              onChange={(e) =>
                setNewGuestForm({
                  ...newGuestForm,
                  guestCount: Math.max(1, Number(e.target.value)),
                })
              }
              className="sm:col-span-1 px-3 py-2.5 rounded-xl bg-stone-50/70 border border-stone-200 text-stone-800 text-sm text-center disabled:opacity-40 focus:outline-none focus:bg-white focus:border-rose-600"
            />

            <input
              type="text"
              placeholder="Dietary / Notes (optional)"
              value={newGuestForm.dietaryNotes}
              onChange={(e) =>
                setNewGuestForm({
                  ...newGuestForm,
                  dietaryNotes: e.target.value,
                })
              }
              className="sm:col-span-3 px-4 py-2.5 rounded-xl bg-stone-50/70 border border-stone-200 text-stone-800 placeholder:text-stone-400 text-sm focus:outline-none focus:bg-white focus:border-rose-600"
            />

            <button
              type="submit"
              className="sm:col-span-2 py-2.5 px-4 bg-rose-700 hover:bg-rose-800 text-white font-medium rounded-xl text-sm transition-colors cursor-pointer"
            >
              + Add Entry
            </button>
          </form>
        </div>

        {/* Guest Table Card */}
        <div className="bg-white rounded-3xl border border-stone-200/80 shadow-sm overflow-hidden">
          {/* Search & Filter Toolbar */}
          <div className="p-5 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <input
              type="text"
              placeholder="Search guest name or notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-72 px-4 py-2 rounded-full bg-stone-50 border border-stone-200 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:bg-white focus:border-rose-600"
            />

            <div className="flex flex-wrap gap-1.5">
              {(["All", "Attending", "Pending", "Declined"] as const).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setStatusFilter(tab)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      statusFilter === tab
                        ? "bg-stone-800 text-white"
                        : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Responsive Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-stone-50/80 border-b border-stone-200/80 text-xs uppercase tracking-wider text-stone-500">
                  <th className="py-3.5 px-5 font-semibold">Guest Name</th>
                  <th className="py-3.5 px-4 font-semibold">Status</th>
                  <th className="py-3.5 px-4 font-semibold text-center">
                    Seats
                  </th>
                  <th className="py-3.5 px-4 font-semibold">
                    Dietary / Notes
                  </th>
                  <th className="py-3.5 px-5 font-semibold text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-sm">
                {filteredGuests.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-10 px-4 text-center text-stone-400"
                    >
                      {guestList.length === 0
                        ? "No RSVPs recorded yet."
                        : "No matching guests found."}
                    </td>
                  </tr>
                ) : (
                  filteredGuests.map((guest) => (
                    <tr
                      key={guest.id}
                      className="hover:bg-stone-50/60 transition-colors"
                    >
                      <td className="py-3.5 px-5 font-medium text-stone-800">
                        {guest.guestName}
                      </td>
                      <td className="py-3.5 px-4">
                        <select
                          value={guest.attending}
                          onChange={(e) =>
                            handleStatusChange(
                              guest.id,
                              e.target.value as RsvpGuest["attending"]
                            )
                          }
                          className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer focus:outline-none ${getStatusBadgeStyle(
                            guest.attending
                          )}`}
                        >
                          <option value="Attending">Attending</option>
                          <option value="Pending">Pending</option>
                          <option value="Declined">Declined</option>
                        </select>
                      </td>
                      <td className="py-3.5 px-4 text-center font-medium text-stone-700">
                        {guest.guestCount}
                      </td>
                      <td className="py-3.5 px-4 text-stone-500 max-w-xs truncate">
                        {guest.dietaryNotes || "—"}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(guest.id, guest.guestName)
                          }
                          className="px-3 py-1 text-xs font-medium text-rose-700 hover:bg-rose-50 rounded-full transition-colors cursor-pointer"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}