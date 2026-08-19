import { useState } from "react";

export default function NewsletterForm({ variant = "dark" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | success

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    // Hook up to a real mailing-list provider (Mailchimp, Buttondown, etc.) at integration time.
    setStatus("success");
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
      <button type="submit" className={light ? "btn-outline" : "btn-gold"}>
        Subscribe
      </button>
    </form>
  );
}
