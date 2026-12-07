"use client";

import Link from "next/link";
import { useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CalendarDays, CheckCircle2, Loader2, LockKeyhole, Mail, RotateCcw } from "lucide-react";
import {
  colleges,
  formatOptions,
  joinFormEndpoint,
  otherAffiliations,
  relationshipOptions,
} from "@/data/joinForm";
import { site } from "@/data/site";

interface FormState {
  fullName: string;
  email: string;
  college: string;
  collegeOther: string;
  relationship: string[];
  formats: string[];
}

type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  fullName: "",
  email: "",
  college: "",
  collegeOther: "",
  relationship: [],
  formats: [],
};

const OX_EMAIL = /^[^\s@]+@([a-z0-9-]+\.)*ox\.ac\.uk$/i;
const ANY_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: FormState): Errors {
  const e: Errors = {};
  if (!v.fullName.trim()) e.fullName = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!ANY_EMAIL.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (!v.college) e.college = "Please choose your college or affiliation.";
  else if (v.college === "Other (please specify)" && !v.collegeOther.trim())
    e.collegeOther = "Please tell us your affiliation.";
  return e;
}

export function JoinForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [phase, setPhase] = useState<"editing" | "submitting" | "done" | "failed">("editing");
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const emailLooksNonOx = useMemo(
    () => ANY_EMAIL.test(values.email.trim()) && !OX_EMAIL.test(values.email.trim()),
    [values.email],
  );

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function toggleIn(key: "relationship" | "formats", option: string) {
    setValues((v) => {
      let next = v[key].includes(option) ? v[key].filter((o) => o !== option) : [...v[key], option];
      // "Prefer not to say" is exclusive.
      if (key === "relationship") {
        if (option === "Prefer not to say" && next.includes(option)) next = [option];
        else next = next.filter((o) => o !== "Prefer not to say" || option === "Prefer not to say");
      }
      return { ...v, [key]: next };
    });
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setPhase("submitting");
    try {
      const payload = {
        ...values,
        college: values.college === "Other (please specify)" ? values.collegeOther : values.college,
        submittedAt: new Date().toISOString(),
      };
      if (joinFormEndpoint) {
        const res = await fetch(joinFormEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } else {
        // Demo mode: nothing leaves the browser.
        await new Promise((r) => setTimeout(r, 700));
      }
      setSubmitted({ ...values, college: payload.college });
      setPhase("done");
      requestAnimationFrame(() => {
        doneRef.current?.focus();
        doneRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } catch {
      setPhase("failed");
    }
  }

  if (phase === "done" && submitted) {
    return <Confirmation data={submitted} innerRef={doneRef} onReset={() => { setValues(initial); setSubmitted(null); setPhase("editing"); }} />;
  }

  const errorList = Object.entries(errors).filter(([, msg]) => msg) as [keyof FormState, string][];

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-10">

      {errorList.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-[var(--radius-card)] border border-red-800/30 bg-red-50 p-5 text-sm text-red-900 focus:outline-none"
        >
          <p className="font-semibold">Please check {errorList.length === 1 ? "one field" : `${errorList.length} fields`}:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errorList.map(([key, msg]) => (
              <li key={key}>
                <a href={`#field-${key}`} className="underline underline-offset-2">
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Fieldset legend="About you">
        <Field id="fullName" label="Full name" required error={errors.fullName}>
          <input
            id="field-fullName"
            type="text"
            autoComplete="name"
            className="field-input"
            value={values.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "err-fullName" : undefined}
          />
        </Field>

        <Field id="email" label="University email" required error={errors.email}>
          <input
            id="field-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="firstname.lastname@college.ox.ac.uk"
            className="field-input"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={`hint-email${errors.email ? " err-email" : ""}`}
          />
          <p id="hint-email" className={`field-hint ${emailLooksNonOx ? "text-ochre" : ""}`}>
            {emailLooksNonOx
              ? "This doesn't look like an @ox.ac.uk address. That's fine for eligible external members (e.g. Oxford Brookes). Otherwise, please use your University email."
              : "Please use your @ox.ac.uk address where possible, as it helps us confirm eligibility."}
          </p>
        </Field>

        <Field id="college" label="College or affiliation" required error={errors.college}>
            <select
              id="field-college"
              className="field-input"
              value={values.college}
              onChange={(e) => set("college", e.target.value)}
              aria-invalid={!!errors.college}
              aria-describedby={errors.college ? "err-college" : undefined}
            >
              <option value="">Select…</option>
              <optgroup label="Colleges & Permanent Private Halls">
                {colleges.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </optgroup>
              <optgroup label="Other eligible affiliations">
                {otherAffiliations.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </optgroup>
            </select>
          </Field>

        {values.college === "Other (please specify)" && (
          <Field id="collegeOther" label="Your affiliation" required error={errors.collegeOther}>
            <input
              id="field-collegeOther"
              type="text"
              className="field-input"
              value={values.collegeOther}
              onChange={(e) => set("collegeOther", e.target.value)}
              aria-invalid={!!errors.collegeOther}
              aria-describedby={errors.collegeOther ? "err-collegeOther" : undefined}
            />
          </Field>
        )}
      </Fieldset>

      <Fieldset
        legend="How do you relate to the society?"
        hint="Optional. Select any that apply. This only helps us shape the programme; it is never shared."
      >
        <CheckboxGrid
          name="relationship"
          options={relationshipOptions}
          selected={values.relationship}
          onToggle={(o) => toggleIn("relationship", o)}
        />
      </Fieldset>

      <Fieldset legend="Event formats you're interested in" hint="Optional. Select any that apply.">
        <CheckboxGrid
          name="formats"
          options={formatOptions}
          selected={values.formats}
          onToggle={(o) => toggleIn("formats", o)}
        />
      </Fieldset>

      {phase === "failed" && (
        <p role="alert" className="rounded-lg border border-red-800/30 bg-red-50 p-4 text-sm text-red-900">
          Sorry, something went wrong sending your registration. Please try again, or email{" "}
          <a href={`mailto:${site.contactEmail}`} className="underline">
            {site.contactEmail}
          </a>
          .
        </p>
      )}

      <div className="flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          <span aria-hidden className="text-red-800">*</span> Required. Your details are only used to email you about
          society events.
        </p>
        <button type="submit" className="btn-primary px-7 py-3" disabled={phase === "submitting"}>
          {phase === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Submitting…
            </>
          ) : (
            "Register interest"
          )}
        </button>
      </div>
      {!joinFormEndpoint && (
        <p className="text-xs text-muted">
          Demo mode: this form is not yet connected to the society&apos;s mailing list, so no data is sent.
        </p>
      )}
    </form>
  );
}

/* ---------------------------------------------------------------- */

function Fieldset({ legend, hint, children }: { legend: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset className="space-y-6">
      <legend className="font-serif text-2xl text-navy">{legend}</legend>
      {hint && <p className="-mt-3 text-sm text-muted">{hint}</p>}
      {children}
    </fieldset>
  );
}

function Field({
  id,
  label,
  required,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`field-${id}`} className="field-label">
        {label}
        {required && (
          <span className="text-red-800" aria-hidden>
            {" "}
            *
          </span>
        )}
        {required && <span className="sr-only"> (required)</span>}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`err-${id}`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

function CheckboxGrid({
  name,
  options,
  selected,
  onToggle,
}: {
  name: string;
  options: readonly string[];
  selected: string[];
  onToggle: (o: string) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((o) => {
        const id = `${name}-${o.replace(/\W+/g, "-").toLowerCase()}`;
        const checked = selected.includes(o);
        return (
          <label
            key={o}
            htmlFor={id}
            className={`flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-sm transition-colors ${
              checked ? "border-navy bg-navy-50 text-navy" : "border-line bg-white text-charcoal hover:border-navy/40"
            }`}
          >
            <input
              id={id}
              type="checkbox"
              name={name}
              value={o}
              checked={checked}
              onChange={() => onToggle(o)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#002147]"
            />
            {o}
          </label>
        );
      })}
    </div>
  );
}

function Confirmation({
  data,
  innerRef,
  onReset,
}: {
  data: FormState;
  innerRef: React.RefObject<HTMLDivElement | null>;
  onReset: () => void;
}) {
  const firstName = data.fullName.trim().split(/\s+/)[0];
  return (
    <div ref={innerRef} tabIndex={-1} role="status" className="card overflow-hidden focus:outline-none">
      <div className="bg-sage-50 p-7 sm:p-9">
        <CheckCircle2 className="h-9 w-9 text-sage" aria-hidden />
        <h2 className="mt-4 text-3xl">Thank you, {firstName}.</h2>
        <p className="mt-2 text-slate-body">Your interest has been registered. Here&apos;s what we received:</p>
      </div>

      <dl className="divide-y divide-line px-7 text-sm sm:px-9">
        {[
          ["Name", data.fullName],
          ["Email", data.email],
          ["College / affiliation", data.college],
          ["Relationship to the society", data.relationship.join(", ") || "Not given"],
          ["Formats of interest", data.formats.join(", ") || "Not given"],
        ].map(([k, v]) => (
          <div key={k} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
            <dt className="font-medium text-muted">{k}</dt>
            <dd className="text-charcoal">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="border-t border-line p-7 sm:p-9">
        <h3 className="font-sans text-base font-semibold text-navy">What happens next</h3>
        <ol className="mt-4 space-y-4 text-sm leading-6 text-slate-body">
          <li className="flex gap-3">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-ochre" aria-hidden />
            <span>
              The Secretary will add you to the mailing list and send a short welcome email (please check your junk
              folder) with venue details for the coming term.
            </span>
          </li>
          <li className="flex gap-3">
            <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-ochre" aria-hidden />
            <span>
              Pick a session from the{" "}
              <Link href="/term-card/" className="link">
                term card
              </Link>
              . The 1st Week welcome social is a gentle place to start, and there&apos;s no need to book.
            </span>
          </li>
          <li className="flex gap-3">
            <LockKeyhole className="mt-0.5 h-5 w-5 shrink-0 text-ochre" aria-hidden />
            <span>
              Changed your mind? Email{" "}
              <a href={`mailto:${site.contactEmail}`} className="link">
                {site.contactEmail}
              </a>{" "}
              and we&apos;ll remove your details.
            </span>
          </li>
        </ol>
        <button type="button" onClick={onReset} className="btn-ghost mt-6 -ml-3">
          <RotateCcw className="h-4 w-4" aria-hidden /> Register someone else
        </button>
      </div>
    </div>
  );
}
