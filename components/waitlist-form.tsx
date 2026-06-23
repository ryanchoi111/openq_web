"use client";

import { FormEvent, useId, useState } from "react";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";

interface WaitlistFormProps {
  source: string;
  compact?: boolean;
}

type Status = "idle" | "submitting" | "success" | "error";

export function WaitlistForm({ source, compact = false }: WaitlistFormProps) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source,
          website: formData.get("website"),
        }),
      });
      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !data.success) {
        throw new Error(data.message || "We could not save your email. Try again.");
      }

      setStatus("success");
      setMessage("You’re on the list. We’ll keep you posted.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "We could not save your email. Try again.",
      );
    }
  }

  return (
    <div className={`waitlist-form-wrap${compact ? " compact" : ""}`}>
      <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
        <label className="sr-only" htmlFor={id}>
          Work email
        </label>
        <input
          id={id}
          type="email"
          name="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="Enter your work email"
          autoComplete="email"
          inputMode="email"
          required
          disabled={status === "submitting"}
          aria-describedby={`${id}-message`}
        />
        <div className="honeypot" aria-hidden="true">
          <label htmlFor={`${id}-website`}>Website</label>
          <input
            id={`${id}-website`}
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <button type="submit" disabled={status === "submitting"}>
          <span>{status === "submitting" ? "Joining..." : "Join the waitlist"}</span>
          {status === "success" ? <CheckIcon /> : <ArrowRightIcon />}
        </button>
      </form>
      <p
        id={`${id}-message`}
        className={`form-message ${status}`}
        role={status === "error" ? "alert" : "status"}
        aria-live="polite"
      >
        {message || "Early access updates only. No spam."}
      </p>
    </div>
  );
}
