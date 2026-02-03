import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendThanksEmail(email: string) {
  if (!process.env.RESEND_API_KEY) throw new Error("Missing RESEND_API_KEY");

  await resend.emails.send({
    from: "LrrK <updates@your-domain.example>",
    to: email,
    subject: "Welcome to LrrK — Agentic Spatiality",
    html: `
      <div style="font-family: ui-sans-serif, system-ui; line-height:1.5">
        <p>Thanks for signing up.</p>
        <p>Your white paper download is ready:</p>
        <p><a href="https://your-domain.example/whitepapers/agentic-spatiality.pdf">Download “Agentic Spatiality”</a></p>
        <p style="opacity:.7">You’ll only receive high-signal product updates.</p>
      </div>
    `
  });
}
