"use client";

import { useState, type FormEvent } from "react";

export function InquiryForm({ endpoint }: { endpoint: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending" || status === "sent") return;

    const form = event.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!response.ok || result?.ok !== true) throw new Error("Submission was not accepted");

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="inquiry-form" action={endpoint} method="post" onSubmit={submit}>
      <div className="inquiry-pair">
        <label>
          Name
          <input name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          Email
          <input type="email" name="email" autoComplete="email" required maxLength={200} />
        </label>
      </div>
      <label>
        What can I help with?
        <select name="project" defaultValue="" required>
          <option value="" disabled>Choose a project type</option>
          <option>Website or redesign</option>
          <option>Workflow automation</option>
          <option>Custom tool or integration</option>
          <option>Website updates or support</option>
          <option>Multiple needs or something else</option>
        </select>
      </label>
      <label>
        Tell me about your project
        <textarea name="message" rows={5} required maxLength={4000} />
      </label>
      <div hidden><input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></div>
      <p className="inquiry-privacy">Please leave passwords and sensitive business or personal information out of your message. <a href="/privacy">Privacy notice</a></p>
      <button className="button" type="submit" disabled={status === "sending" || status === "sent"}>
        {status === "sending" ? "Sending…" : status === "sent" ? "Inquiry sent" : "Send inquiry"}
      </button>
      <p className="inquiry-status" role="status" aria-live="polite">
        {status === "sent" && "Thanks for reaching out. I’ll reply to the email you provided."}
        {status === "error" && "I couldn’t confirm your submission. You can try again or email me directly."}
      </p>
    </form>
  );
}
