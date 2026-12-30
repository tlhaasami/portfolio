"use client";

import { useState } from "react";
import Select from "./Select";

interface Props {
  accessKey: string;
  email: string;
  interests: string[];
}

const field =
  "mt-2 block w-full rounded-md border-2 border-[#94737e] bg-white px-4 py-3 text-base text-burgundy";

export default function ContactForm({ accessKey, email, interests }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [sends, setSends] = useState(0); // Clears the dropdown after a message is sent.

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio enquiry from ${values.name}`,
          ...values,
        }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error("Rejected");
      form.reset();
      setSends((n) => n + 1);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5 rounded-lg bg-chalk p-6 text-burgundy sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="font-semibold">
          Name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="font-semibold">
          Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <Select key={sends} label="What do you need?" name="interest" options={interests} placeholder="Choose one" />
      <label className="block font-semibold">
        Message
        <textarea name="message" required rows={5} className={field} />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="button button-main disabled:opacity-70"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <div role="status">
        {status === "sent" && <p className="font-semibold">Message sent. I&apos;ll reply by email.</p>}
        {status === "error" && (
          <p className="font-semibold text-[#9b1c40]">
            Your message didn&apos;t send. Try again, or email me at{" "}
            <a className="underline" href={`mailto:${email}`}>
              {email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
