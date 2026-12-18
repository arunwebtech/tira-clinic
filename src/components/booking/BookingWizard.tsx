"use client";

import { Button } from "@/components/ui/Button";
import { clinic } from "@/data/clinic";
import {
  getAllTreatments,
  getTreatmentById,
  services,
} from "@/data/services";
import { submitAppointment } from "@/lib/booking";
import {
  formatDisplayDate,
  getBookableDays,
  getTimeSlotsForDay,
  getWeekdayNameFromIso,
} from "@/lib/hours";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { AppointmentRequest } from "@/types/appointment";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

type Step = 1 | 2 | 3 | 4;

type BookingWizardProps = {
  initialTreatmentId?: string;
};

const stepLabels = ["Treatment", "Schedule", "Details", "Review"];

export function BookingWizard({ initialTreatmentId }: BookingWizardProps) {
  const reduceMotion = usePrefersReducedMotion();
  const treatments = getAllTreatments();
  const bookableDays = useMemo(() => getBookableDays(), []);

  const initialTreatment =
    (initialTreatmentId && getTreatmentById(initialTreatmentId)?.id) ||
    "general-consultation";

  const [step, setStep] = useState<Step>(1);
  const [treatmentId, setTreatmentId] = useState(initialTreatment);
  const [preferredDate, setPreferredDate] = useState(bookableDays[0] ?? "");
  const [preferredTime, setPreferredTime] = useState("");
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);

  const weekday = preferredDate ? getWeekdayNameFromIso(preferredDate) : "";
  const timeSlots = weekday ? getTimeSlotsForDay(weekday) : [];
  const selectedTreatment =
    getTreatmentById(treatmentId) ?? treatments[0];

  const departmentForTreatment = services.find((service) =>
    service.treatments.some((treatment) => treatment.id === treatmentId),
  );

  function goNext() {
    setError(null);

    if (step === 1 && !treatmentId) {
      setError("Please choose a treatment or consultation.");
      return;
    }

    if (step === 2) {
      if (!preferredDate || !preferredTime) {
        setError("Please choose a preferred day and time.");
        return;
      }
    }

    if (step === 3) {
      if (!patientName.trim() || !phone.trim()) {
        setError("Please enter your name and phone number.");
        return;
      }
      if (phone.replace(/\D/g, "").length < 10) {
        setError("Please enter a valid phone number.");
        return;
      }
    }

    setStep((current) => Math.min(4, current + 1) as Step);
  }

  function goBack() {
    setError(null);
    setStep((current) => Math.max(1, current - 1) as Step);
  }

  function handleSubmit() {
    const request: AppointmentRequest = {
      treatmentId: selectedTreatment.id,
      treatmentName: selectedTreatment.name,
      preferredDate: formatDisplayDate(preferredDate),
      preferredTime,
      patientName: patientName.trim(),
      phone: phone.trim(),
      note: note.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    const result = submitAppointment(request);
    if (result.url) {
      window.open(result.url, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <div className="rounded-[2rem] border border-blush-deep/30 bg-white/80 p-6 shadow-soft backdrop-blur-sm sm:p-8">
      <div className="mb-8 flex flex-wrap gap-2">
        {stepLabels.map((label, index) => {
          const number = (index + 1) as Step;
          const active = step === number;
          const complete = step > number;
          return (
            <div
              key={label}
              className={`rounded-full px-3 py-1.5 text-xs tracking-wide ${
                active
                  ? "bg-espresso text-ivory"
                  : complete
                    ? "bg-blush text-espresso"
                    : "bg-ivory-deep text-espresso/45"
              }`}
            >
              {number}. {label}
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={reduceMotion ? false : { opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, x: -18 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {step === 1 && (
            <div>
              <h2 className="font-display text-3xl text-espresso">
                What would you like to book?
              </h2>
              <p className="mt-2 text-sm text-espresso/65">
                Choose a specific treatment or a general consultation.
              </p>

              <div className="mt-6 space-y-5">
                <button
                  type="button"
                  onClick={() => setTreatmentId("general-consultation")}
                  className={`w-full rounded-2xl border px-4 py-4 text-left transition-colors ${
                    treatmentId === "general-consultation"
                      ? "border-gold bg-blush/40"
                      : "border-blush-deep/30 hover:border-gold/50"
                  }`}
                >
                  <span className="font-medium text-espresso">
                    General consultation
                  </span>
                  <span className="mt-1 block text-sm text-espresso/60">
                    Discuss your concern with the clinic team
                  </span>
                </button>

                {services.map((service) => (
                  <div key={service.slug}>
                    <p className="mb-2 text-xs uppercase tracking-[0.18em] text-gold-deep">
                      {service.title}
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {service.treatments.map((treatment) => (
                        <button
                          key={treatment.id}
                          type="button"
                          onClick={() => setTreatmentId(treatment.id)}
                          className={`rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${
                            treatmentId === treatment.id
                              ? "border-gold bg-blush/40 text-espresso"
                              : "border-blush-deep/30 text-espresso/80 hover:border-gold/50"
                          }`}
                        >
                          {treatment.name}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="font-display text-3xl text-espresso">
                Preferred day & time
              </h2>
              <p className="mt-2 text-sm text-espresso/65">
                Slots follow the clinic hours for that day, including Thursday
                9:31 AM open and Saturday 7:01 PM close.
              </p>

              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <div>
                  <p className="mb-3 text-xs uppercase tracking-[0.18em] text-gold-deep">
                    Day
                  </p>
                  <div className="grid max-h-72 gap-2 overflow-y-auto pr-1">
                    {bookableDays.map((day) => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => {
                          setPreferredDate(day);
                          setPreferredTime("");
                        }}
                        className={`rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${
                          preferredDate === day
                            ? "border-gold bg-blush/40"
                            : "border-blush-deep/30 hover:border-gold/50"
                        }`}
                      >
                        {formatDisplayDate(day)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-xs uppercase tracking-[0.18em] text-gold-deep">
                    Time
                  </p>
                  <div className="grid max-h-72 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setPreferredTime(slot)}
                        className={`rounded-2xl border px-3 py-3 text-sm transition-colors ${
                          preferredTime === slot
                            ? "border-gold bg-blush/40"
                            : "border-blush-deep/30 hover:border-gold/50"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="font-display text-3xl text-espresso">
                Your details
              </h2>
              <p className="mt-2 text-sm text-espresso/65">
                We use these details in your appointment request message.
              </p>

              <div className="mt-6 space-y-4">
                <label className="block">
                  <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-gold-deep">
                    Full name
                  </span>
                  <input
                    type="text"
                    value={patientName}
                    onChange={(event) => setPatientName(event.target.value)}
                    className="w-full rounded-2xl border border-blush-deep/40 bg-ivory px-4 py-3 text-espresso outline-none transition-colors focus:border-gold"
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-gold-deep">
                    Phone
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    className="w-full rounded-2xl border border-blush-deep/40 bg-ivory px-4 py-3 text-espresso outline-none transition-colors focus:border-gold"
                    placeholder="+91 ..."
                    autoComplete="tel"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-gold-deep">
                    Note (optional)
                  </span>
                  <textarea
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    rows={4}
                    className="w-full resize-y rounded-2xl border border-blush-deep/40 bg-ivory px-4 py-3 text-espresso outline-none transition-colors focus:border-gold"
                    placeholder="Anything the clinic should know"
                  />
                </label>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="font-display text-3xl text-espresso">
                Review & send
              </h2>
              <p className="mt-2 text-sm text-espresso/65">
                Confirm the details, then continue on WhatsApp. You can also call
                either clinic number.
              </p>

              <dl className="mt-6 space-y-3 rounded-[1.5rem] bg-ivory-deep/70 p-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-espresso/55">Treatment</dt>
                  <dd className="text-right font-medium text-espresso">
                    {selectedTreatment.name}
                    {departmentForTreatment
                      ? ` · ${departmentForTreatment.shortTitle}`
                      : ""}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-espresso/55">Preferred day</dt>
                  <dd className="text-right text-espresso">
                    {formatDisplayDate(preferredDate)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-espresso/55">Preferred time</dt>
                  <dd className="text-right text-espresso">{preferredTime}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-espresso/55">Name</dt>
                  <dd className="text-right text-espresso">{patientName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-espresso/55">Phone</dt>
                  <dd className="text-right text-espresso">{phone}</dd>
                </div>
                {note.trim() && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-espresso/55">Note</dt>
                    <dd className="max-w-[16rem] text-right text-espresso">
                      {note}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                {clinic.phones.map((entry) => (
                  <Button
                    key={entry.e164}
                    href={`tel:${entry.e164}`}
                    variant="secondary"
                  >
                    Call {entry.display}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {error && (
        <p className="mt-5 rounded-2xl bg-blush/60 px-4 py-3 text-sm text-espresso">
          {error}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <Button
          type="button"
          variant="ghost"
          onClick={goBack}
          disabled={step === 1}
        >
          Back
        </Button>

        {step < 4 ? (
          <Button type="button" variant="gold" onClick={goNext}>
            Continue
          </Button>
        ) : (
          <Button type="button" variant="gold" onClick={handleSubmit}>
            Send on WhatsApp
          </Button>
        )}
      </div>
    </div>
  );
}
