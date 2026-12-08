"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { submitGuestRsvp } from "./actions";

export default function GuestRsvpPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [formData, setFormData] = useState({
    guestName: "",
    attending: "Attending" as "Attending" | "Declined",
    guestCount: 1,
    dietaryNotes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Trigger entrance animations on mount
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const updateSeatCount = (delta: number) => {
    setFormData((prev) => ({
      ...prev,
      guestCount: Math.min(15, Math.max(1, prev.guestCount + delta)),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    const res = await submitGuestRsvp(formData);
    setSubmitting(false);

    if (res.ok) {
      setSubmitted(true);
      setFormData({
        guestName: "",
        attending: "Attending",
        guestCount: 1,
        dietaryNotes: "",
      });
    } else {
      setErrorMsg(res.error || "Something went wrong. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-stone-50 via-rose-50/30 to-stone-100 py-12 px-4 flex flex-col justify-between">
      {/* Main RSVP Card Container */}
      <div
        className={`w-full max-w-lg mx-auto transition-all duration-1000 ease-out transform ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl shadow-stone-200/60 border border-stone-200/80 overflow-hidden">
          {/* Decorative Top Accent Bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-rose-300 via-rose-700 to-rose-300" />

          <div className="p-6 sm:p-10">
            {/* Top Header Row */}
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-rose-700 font-semibold mb-1">
                  Kindly Respond
                </p>
                <h1 className="text-3xl sm:text-4xl font-serif text-stone-800 tracking-tight">
                  Wedding RSVP
                </h1>
              </div>

              <Link
                href="/rsvp/admin"
                title="Couple & Organizer Login"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-500 bg-stone-50 hover:bg-stone-100 hover:text-stone-800 border border-stone-200 rounded-full transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-3.5 h-3.5 text-stone-400"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z"
                    clipRule="evenodd"
                  />
                </svg>
                Admin
              </Link>
            </div>

            <p className="text-stone-500 text-sm leading-relaxed mb-8">
              We would be honored to have you celebrate this special day with
              us. Please confirm your attendance below.
            </p>

            {submitted ? (
              /* Confirmation State */
              <div className="text-center py-8 px-4 bg-stone-50/80 rounded-2xl border border-stone-200/70">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                </div>

                <h2 className="text-2xl font-serif text-stone-800 mb-2">
                  Thank You!
                </h2>
                <p className="text-stone-600 text-sm max-w-xs mx-auto mb-6">
                  Your response has been saved. We can&apos;t wait to celebrate
                  together!
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 text-xs font-medium text-rose-700 bg-white hover:bg-rose-50 border border-rose-200 rounded-full transition-colors cursor-pointer"
                >
                  Submit Another Response
                </button>
              </div>
            ) : (
              /* Guest Form */
              <form onSubmit={handleSubmit} className="space-y-5">
                {errorMsg && (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2.5">
                    <span className="font-bold">!</span>
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Full Name Input */}
                <div>
                  <label
                    htmlFor="guestName"
                    className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-2"
                  >
                    Full Name / Family Name{" "}
                    <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="guestName"
                    type="text"
                    name="guestName"
                    placeholder="e.g. Juan Dela Cruz"
                    value={formData.guestName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-stone-50/70 border border-stone-200 text-stone-800 placeholder:text-stone-400 text-sm focus:outline-none focus:bg-white focus:border-rose-600 focus:ring-2 focus:ring-rose-600/15 transition-all"
                  />
                </div>

                {/* Attendance Toggle Buttons */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-2">
                    Will You Attend?
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          attending: "Attending",
                        }))
                      }
                      className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                        formData.attending === "Attending"
                          ? "bg-rose-700 text-white border-rose-700 shadow-sm"
                          : "bg-stone-50/70 text-stone-700 border-stone-200 hover:bg-stone-100"
                      }`}
                    >
                      Joyfully Accepts
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          attending: "Declined",
                        }))
                      }
                      className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                        formData.attending === "Declined"
                          ? "bg-stone-800 text-white border-stone-800 shadow-sm"
                          : "bg-stone-50/70 text-stone-700 border-stone-200 hover:bg-stone-100"
                      }`}
                    >
                      Regretfully Declines
                    </button>
                  </div>
                </div>

                {/* Seat Counter (Shown only if Attending) */}
                {formData.attending === "Attending" && (
                  <div className="p-4 rounded-xl bg-stone-50/80 border border-stone-200/80 flex items-center justify-between">
                    <div>
                      <span className="block text-sm font-medium text-stone-800">
                        Number of Seats
                      </span>
                      <span className="text-xs text-stone-500">
                        Including yourself
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => updateSeatCount(-1)}
                        disabled={formData.guestCount <= 1}
                        className="w-8 h-8 rounded-full bg-white border border-stone-200 text-stone-700 font-semibold flex items-center justify-center hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-6 text-center font-semibold text-stone-800">
                        {formData.guestCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateSeatCount(1)}
                        disabled={formData.guestCount >= 15}
                        className="w-8 h-8 rounded-full bg-white border border-stone-200 text-stone-700 font-semibold flex items-center justify-center hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                )}

                {/* Dietary Notes / Message */}
                <div>
                  <label
                    htmlFor="dietaryNotes"
                    className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-2"
                  >
                    Dietary Restrictions or Note{" "}
                    <span className="text-stone-400 font-normal">
                      (Optional)
                    </span>
                  </label>
                  <textarea
                    id="dietaryNotes"
                    name="dietaryNotes"
                    rows={2}
                    placeholder="e.g. Vegetarian, food allergies, or a wish for the couple"
                    value={formData.dietaryNotes}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-stone-50/70 border border-stone-200 text-stone-800 placeholder:text-stone-400 text-sm focus:outline-none focus:bg-white focus:border-rose-600 focus:ring-2 focus:ring-rose-600/15 transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 bg-rose-700 hover:bg-rose-800 disabled:bg-rose-400 text-white font-medium rounded-full shadow-md shadow-rose-700/20 transition-all duration-300 text-sm tracking-wide cursor-pointer"
                >
                  {submitting ? "Sending Response..." : "Confirm RSVP"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Buttons - Delayed 700ms */}
      <nav
        aria-label="Wedding pages"
        className={`mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-2xl mx-auto transition-all duration-1000 delay-700 ease-out transform ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <Link
          href="/"
          className="px-6 py-2.5 bg-white text-stone-700 font-medium rounded-full border border-stone-200 shadow-sm hover:bg-stone-50 transition-all duration-300 min-w-[130px] text-sm text-center flex items-center justify-center gap-1.5"
        >
          <span>←</span> Home
        </Link>

        <Link
          href="/invitation"
          className="px-6 py-2.5 bg-white text-stone-700 font-medium rounded-full border border-stone-200 shadow-sm hover:bg-stone-50 transition-all duration-300 min-w-[130px] text-sm text-center"
        >
          Invitation
        </Link>

        <Link
          href="/psv"
          className="px-6 py-2.5 bg-rose-700 text-white font-medium rounded-full shadow-md hover:bg-rose-800 transition-all duration-300 min-w-[130px] text-sm text-center"
        >
          RSVP
        </Link>

        <Link
          href="/theday"
          className="px-6 py-2.5 bg-white text-stone-700 font-medium rounded-full border border-stone-200 shadow-sm hover:bg-stone-50 transition-all duration-300 min-w-[130px] text-sm text-center"
        >
          The Day
        </Link>
      </nav>
    </main>
  );
}