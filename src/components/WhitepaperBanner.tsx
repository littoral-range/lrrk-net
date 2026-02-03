"use client";

import { useActionState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { subscribeAction, type SubscribeState } from "@/app/actions/subscribe";
import { Breathable } from "./Breathable";

const initial: SubscribeState = { ok: false, message: "" };

export function WhitepaperBanner() {
  const reduce = useReducedMotion();
  const [state, action, pending] = useActionState(subscribeAction, initial);

  useEffect(() => {
    if (state?.ok && state.downloadUrl) {
      window.location.href = state.downloadUrl;
    }
  }, [state]);

  return (
    <Breathable amp={0.85}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="rounded-xl2 border border-white/10 bg-graphite-1/70 p-7 md:p-10"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <div className="text-xs tracking-[0.2em] text-white/55">MARKETING BRIEF</div>
            <h2 className="mt-3 text-2xl md:text-3xl text-white/90">
              “Agentic Spatiality” White Paper
            </h2>
            <p className="mt-3 text-sm text-white/60">
              A forward-leaning framework for designing spatial experiences as operational systems:
              sensing, interpretation, and action—without sacrificing calm UX.
            </p>
          </div>

          <form action={action} className="w-full md:w-[420px]">
            <input type="hidden" name="source" value="whitepaper-banner" />
            <div className="flex gap-2">
              <input
                name="email"
                type="email"
                placeholder="you@domain.com"
                className="flex-1 rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm text-white/80 placeholder:text-white/35 outline-none focus:border-cmyk-c/50"
                required
              />
              <button
                disabled={pending}
                className="rounded-xl border border-cmyk-m/35 px-4 py-2 text-sm text-cmyk-m hover:shadow-glowM disabled:opacity-50"
              >
                {pending ? "Processing…" : "Get it"}
              </button>
            </div>

            <div className="mt-2 text-xs text-white/45">
              {state?.message ? state.message : "Signup → instant download. Thank-you email sent."}
            </div>
          </form>
        </div>
      </motion.div>
    </Breathable>
  );
}
