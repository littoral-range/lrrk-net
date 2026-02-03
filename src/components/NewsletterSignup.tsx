"use client";

import { useActionState } from "react";
import { subscribeAction, type SubscribeState } from "@/app/actions/subscribe";

const initial: SubscribeState = { ok: false, message: "" };

export function NewsletterSignup({ variant }: { variant: "footer" | "inline" }) {
  const [state, action, pending] = useActionState(subscribeAction, initial);

  return (
    <form action={action} className="w-full">
      <input type="hidden" name="source" value={`updates-${variant}`} />
      <div className="text-xs tracking-[0.2em] text-white/55">SIGN UP FOR UPDATES</div>
      <div className="mt-2 flex gap-2">
        <input
          name="email"
          type="email"
          placeholder="email"
          className="flex-1 rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm text-white/80 placeholder:text-white/35 outline-none focus:border-cmyk-y/50"
          required
        />
        <button
          disabled={pending}
          className="rounded-xl border border-cmyk-y/35 px-4 py-2 text-sm text-cmyk-y hover:shadow-glowY disabled:opacity-50"
        >
          {pending ? "…" : "Submit"}
        </button>
      </div>
      <div className="mt-2 text-xs text-white/45">
        {state?.message || "High-signal only. No tracking theatrics."}
      </div>
    </form>
  );
}
