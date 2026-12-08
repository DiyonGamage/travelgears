"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState, type FormEvent } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.includes("@") || email.length < 5) return;
    setDone(true);
  };

  if (done) {
    return (
      <div className="newsletter-success" role="status">
        <span>
          <Check size={16} strokeWidth={2.4} />
        </span>
        <div>
          <strong>You&apos;re on the list.</strong>
          <p>See you outside — and watch your inbox when the trails dry.</p>
        </div>
      </div>
    );
  }

  return (
    <form className="newsletter-form" onSubmit={onSubmit}>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        placeholder="you@somewhere.lk"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
        autoComplete="email"
      />
      <button type="submit" aria-label="Subscribe">
        <span>Subscribe</span>
        <ArrowRight size={16} />
      </button>
      <p className="newsletter-form__note">
        One short letter a month. Weather, new dates, gear back in stock. No noise.
      </p>
    </form>
  );
}
