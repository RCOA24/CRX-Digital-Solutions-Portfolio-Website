"use client";
import { useState, useRef, type FormEvent } from "react";
import { Button } from "./button";
import { services } from "@/content/projects";
type Status = "idle" | "sending" | "error" | "sent";
export function Inquiry() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const busy = useRef(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current) return;
    busy.current = true;
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setMessage("Sending your inquiry…");
    try {
      const response = await fetch(
        process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, consent: values.consent === "on" }),
          signal: AbortSignal.timeout(45000),
        },
      );
      const data = await response.json();
      if (!response.ok || data.ok !== true) {
        setStatus("error");
        setMessage(
          typeof data.message === "string"
            ? data.message
            : "Please try again later.",
        );
        return;
      }
      form.reset();
      setStatus("sent");
      setMessage("Thank you. Your project inquiry has been sent.");
    } catch {
      setStatus("error");
      setMessage("We couldn’t confirm delivery. Please try again later.");
    } finally {
      busy.current = false;
    }
  }
  return (
    <form
      method="post"
      action={process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact.php"}
      onSubmit={submit}
      className="inquiry"
    >
      <noscript>
        <p>Please enable JavaScript to send your project inquiry.</p>
      </noscript>
      <div className="form-grid">
        <label>
          Full name
          <input name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>
        <label>
          Company name (optional)
          <input name="company" autoComplete="organization" maxLength={160} />
        </label>
        <label>
          Service of interest
          <select name="service" required defaultValue="">
            <option value="" disabled>
              Choose a service
            </option>
            {[...services.map((s) => s.title), "Help me decide"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label>
          Project budget
          <select name="budget" defaultValue="To be discussed">
            {[
              "To be discussed",
              "Under USD 5,000",
              "USD 5,000–15,000",
              "Above USD 15,000",
            ].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Tell us about your project
        <textarea rows={5} name="description" required maxLength={4000} />
      </label>
      <div hidden>
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required />I agree that CRX
        Digital Solutions can use these details to respond to my inquiry.
      </label>
      <Button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send inquiry"}
      </Button>
      <p role="status" className="mt-4" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
