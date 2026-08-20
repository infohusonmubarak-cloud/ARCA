import { useEffect, useState } from "react";
import { NavLink, useSearchParams } from "react-router-dom";
import Reveal from "../components/Reveal";
import { PetalMark } from "../components/Motif";
import { api } from "../lib/api";

export default function DonateSuccess() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [state, setState] = useState("loading"); // loading | paid | pending | error

  useEffect(() => {
    // Populated once the api module fetches the donation by Stripe session id.
    let cancelled = false;

    async function load() {
      if (!sessionId) {
        setState("error");
        return;
      }
      try {
        const { donation } = await api.getDonationBySession(sessionId);
        if (cancelled) return;
        setState(donation.status === "PAID" ? "paid" : "pending");
      } catch {
        if (!cancelled) setState("error");
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-teal-950 pt-24 px-6">
      <Reveal className="max-w-lg text-center">
        <PetalMark className="w-16 h-16 mx-auto text-saffron-400 mb-6" />

        {state === "loading" && (
          <>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-4">
              Confirming your gift…
            </h1>
            <p className="text-white/70 leading-relaxed mb-8">One moment while we check with Stripe.</p>
          </>
        )}

        {state === "paid" && (
          <>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-4">Shukria.</h1>
            <p className="text-white/75 leading-relaxed mb-8">
              Your gift is confirmed. Thank you for helping keep Rohingya poetry, song, and story
              alive for the next generation — you'll receive an email receipt from Stripe shortly.
            </p>
          </>
        )}

        {state === "pending" && (
          <>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-4">
              Almost there…
            </h1>
            <p className="text-white/75 leading-relaxed mb-8">
              We've received your checkout, but haven't gotten final confirmation from Stripe yet.
              Refresh this page in a few seconds — if this persists, contact us and we'll check on it.
            </p>
          </>
        )}

        {state === "error" && (
          <>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-4">
              We couldn't confirm that
            </h1>
            <p className="text-white/75 leading-relaxed mb-8">
              If you completed checkout, your payment may still have gone through — check your
              email for a Stripe receipt, or contact us and we'll verify it for you.
            </p>
          </>
        )}

        <div className="flex flex-wrap justify-center gap-4">
          <NavLink to="/" className="btn-primary">
            Return Home
          </NavLink>
          <NavLink to="/contact" className="btn-secondary">
            Contact Us
          </NavLink>
        </div>
      </Reveal>
    </div>
  );
}
