"use client";

import { ChangeEvent, FocusEvent, FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard, { PassData } from "./components/PassCard";
import {
  FormValues,
  emptyValues,
  validate,
  ROUTES,
  SLOTS,
  FEE_PER_MONTH,
} from "./validate";

type Touched = Partial<Record<keyof FormValues, boolean>>;

const STORAGE_KEY = "aiub-transport-last-pass";

// Every field name, used to mark all fields as touched on submit
const ALL_FIELDS = Object.keys(emptyValues) as (keyof FormValues)[];

// Full input class names, picked from an object (never built with ${ })
const inputStyles = {
  normal:
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200",
  error:
    "w-full rounded-lg border-2 border-red-500 bg-red-50 px-3 py-2 text-slate-800 outline-none focus:ring-2 focus:ring-red-200",
  valid:
    "w-full rounded-lg border-2 border-green-500 bg-green-50 px-3 py-2 text-slate-800 outline-none focus:ring-2 focus:ring-green-200",
};

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [touched, setTouched] = useState<Touched>({});
  const [submitted, setSubmitted] = useState<PassData | null>(null);
  const [lastPass, setLastPass] = useState<PassData | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Errors are always calculated from the current values
  const errors = validate(values);
  const errorCount = Object.keys(errors).length;
  // The "N fields need attention" line appears once the student has left at least one field
  const anyTouched = Object.keys(touched).length > 0;

  // Bonus: show the last saved application after the page loads
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setLastPass(JSON.parse(saved));
    }
  }, []);

  // onChange: update the value; the error updates live because errors are recalculated each render
  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value, type } = e.target;
    const newValue = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setValues({ ...values, [name]: newValue });
  }

  // onBlur: mark the field as touched so its error can be shown
  function handleBlur(e: FocusEvent<HTMLInputElement | HTMLSelectElement>) {
    setTouched({ ...touched, [e.target.name]: true });
  }

  // Error message to display: only for touched fields
  function shownError(field: keyof FormValues) {
    return touched[field] ? errors[field] : undefined;
  }

  // Pick the input style: normal (untouched), error, or valid
  function inputClass(field: keyof FormValues) {
    if (!touched[field]) return inputStyles.normal;
    return errors[field] ? inputStyles.error : inputStyles.valid;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Mark every field as touched
    const allTouched: Touched = {};
    ALL_FIELDS.forEach((f) => (allTouched[f] = true));
    setTouched(allTouched);

    // Validate again
    const result = validate(values);
    if (Object.keys(result).length > 0) return;

    const pass: PassData = {
      fullName: values.fullName.trim(),
      studentId: values.studentId.trim(),
      route: values.route,
      slot: values.slot,
      months: Number(values.months),
    };
    setSubmitted(pass);

    // Bonus: save the last application
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pass));
    setLastPass(pass);
  }

  // Apply again: reset everything
  function handleReset() {
    setValues(emptyValues);
    setTouched({});
    setSubmitted(null);
    setShowPassword(false);
    setShowConfirm(false);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 px-4 py-10 flex flex-col items-center">
      <div className="w-full max-w-3xl mb-6 flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">AIUB Transport Pass</h1>
        <Link href="/" className="text-sm text-blue-700 hover:underline">
          ← Home
        </Link>
      </div>

      {submitted ? (
        <PassCard data={submitted} onReset={handleReset} />
      ) : (
        <>
          {lastPass && (
            <div className="w-full max-w-3xl mb-4 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-slate-700">
              <p className="font-semibold text-blue-800 mb-1">Your last application</p>
              <p>
                {lastPass.fullName} ({lastPass.studentId}) · {lastPass.route} · {lastPass.slot} ·{" "}
                {lastPass.months} month(s) · {FEE_PER_MONTH * lastPass.months} Tk
              </p>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full max-w-3xl rounded-2xl bg-white p-6 md:p-8 shadow-lg"
          >
            <p className="mb-6 text-sm text-slate-500">Apply for a monthly bus pass. All fields are required.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <FormField label="Full Name" htmlFor="fullName" error={shownError("fullName")}>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={values.fullName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={inputClass("fullName")}
                  placeholder="Rahim Uddin"
                />
              </FormField>

              <FormField label="Student ID" htmlFor="studentId" error={shownError("studentId")}>
                <input
                  id="studentId"
                  name="studentId"
                  type="text"
                  value={values.studentId}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={inputClass("studentId")}
                  placeholder="23-51234-1"
                />
              </FormField>

              <FormField label="AIUB Email" htmlFor="email" error={shownError("email")}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={inputClass("email")}
                  placeholder="23-51234-1@student.aiub.edu"
                />
              </FormField>

              <FormField label="Mobile" htmlFor="mobile" error={shownError("mobile")}>
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  value={values.mobile}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={inputClass("mobile")}
                  placeholder="01712345678"
                />
              </FormField>

              <FormField label="Route" htmlFor="route" error={shownError("route")}>
                <select
                  id="route"
                  name="route"
                  value={values.route}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={inputClass("route")}
                >
                  <option value="">-- Select a route --</option>
                  {ROUTES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Months" htmlFor="months" error={shownError("months")}>
                <input
                  id="months"
                  name="months"
                  type="number"
                  min={1}
                  max={6}
                  step={1}
                  value={values.months}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={inputClass("months")}
                  placeholder="1 to 6"
                />
              </FormField>

              <FormField label="Pickup Slot" error={shownError("slot")} full>
                <div className="flex flex-wrap gap-3">
                  {SLOTS.map((s) => (
                    <label
                      key={s}
                      className={
                        values.slot === s
                          ? "flex items-center gap-2 rounded-lg border-2 border-blue-500 bg-blue-50 px-4 py-2 cursor-pointer"
                          : "flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 cursor-pointer"
                      }
                    >
                      <input
                        type="radio"
                        name="slot"
                        value={s}
                        checked={values.slot === s}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="accent-blue-600"
                      />
                      <span className="text-sm text-slate-700">{s}</span>
                    </label>
                  ))}
                </div>
              </FormField>

              <FormField label="Password" htmlFor="password" error={shownError("password")}>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={inputClass("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-600"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                <StrengthMeter password={values.password} />
              </FormField>

              <FormField label="Confirm Password" htmlFor="confirmPassword" error={shownError("confirmPassword")}>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirm ? "text" : "password"}
                    value={values.confirmPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={inputClass("confirmPassword")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-600"
                  >
                    {showConfirm ? "Hide" : "Show"}
                  </button>
                </div>
              </FormField>

              <FormField label="Terms" error={shownError("terms")} full>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={values.terms}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="h-4 w-4 accent-blue-600"
                  />
                  <span className="text-sm text-slate-700">I accept the AIUB transport rules</span>
                </label>
              </FormField>
            </div>

            {anyTouched && errorCount > 0 && (
              <p className="mt-6 text-sm font-medium text-amber-700">
                {errorCount} {errorCount === 1 ? "field needs" : "fields need"} attention
              </p>
            )}

            <button
              type="submit"
              disabled={errorCount > 0}
              className={
                errorCount > 0
                  ? "mt-3 w-full rounded-lg bg-slate-300 py-3 font-semibold text-slate-500 cursor-not-allowed"
                  : "mt-3 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
              }
            >
              Apply
            </button>
          </form>
        </>
      )}
    </main>
  );
}
