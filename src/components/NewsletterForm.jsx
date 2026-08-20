import { useState } from "react";
import { api } from "../lib/api";

export default function NewsletterForm({ variant = "dark" }) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setError("");
    try {
      await api.subscribeNewsletter(email, website);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong. Please try again.");
    }
  };

  const light = variant === "light";

  if (status === "success") {
    return (
      <p className={`text-sm ${light ? "text-teal-800" : "text-white/90"}`}>
        Thank you — you're on the list. We'll share stories and updates soon.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        className={`w-full flex-1 rounded-full px-5 py-3 text-sm outline-none transition focus-visible:ring-2 ${
          light
            ? "bg-white text-ink border border-teal-800/20 focus-visible:ring-teal-600 placeholder:text-ink/40"
            : "bg-white/10 text-white border border-white/30 focus-visible:ring-saffron-300 placeholder:text-white/50"
        }`}
      />
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <button type="submit" disabled={status === "loading"} className={light ? "btn-outline" : "btn-gold"}>
        {status === "loading" ? "Subscribing…" : "Subscribe"}
      </button>
      {status === "error" && (
        <p className={`text-xs ${light ? "text-rose-700" : "text-rose-300"} sm:basis-full`}>{error}</p>
      )}
    </form>
  );
}
