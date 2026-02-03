"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendThanksEmail } from "@/lib/send-email";

const Schema = z.object({
  email: z.string().email(),
  source: z.string().optional()
});

export type SubscribeState =
  | { ok: true; message: string; downloadUrl: string }
  | { ok: false; message: string };

export async function subscribeAction(
  _prev: SubscribeState | null,
  formData: FormData
): Promise<SubscribeState> {
  const parsed = Schema.safeParse({
    email: formData.get("email"),
    source: formData.get("source") ?? "unknown"
  });

  if (!parsed.success) {
    return { ok: false, message: "Enter a valid email." };
  }

  const { email, source } = parsed.data;

  await prisma.subscriber.upsert({
    where: { email },
    create: { email, source },
    update: { source }
  });

  try {
    await sendThanksEmail(email);
  } catch {
    // intentionally silent: download still works
  }

  return {
    ok: true,
    message: "You’re in. Download unlocked.",
    downloadUrl: "/whitepapers/agentic-spatiality.pdf"
  };
}
