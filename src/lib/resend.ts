import { Resend } from "resend";
import dotenv from "dotenv";
dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY!);
const FROM = process.env.RESEND_FROM!;

if (!process.env.RESEND_API_KEY || !FROM) {
  throw new Error("Missing RESEND_API_KEY or RESEND_FROM env vars");
}

/**
 * sendEmail - wrapper sederhana untuk mengirim email via Resend.
 * - Jika pakai template: kirim { template: templateId, variables }
 * - Jika tidak: kirim html/plain subject
 */
export async function sendEmail({
  to,
  subject,
  html,
  text,
  templateId,
  variables,
}: {
  to: string;
  subject?: string;
  html?: string;
  text?: string;
  templateId?: string;
  variables?: Record<string, any>;
}) {
  // if (templateId) {
  //   return await resend.emails.send({
  //     from: FROM,
  //     to,
  //     template: templateId,
  //     // Resend template variables object (sesuaikan nama variabel di template)
  //     variables: variables ?? {},
  //   });
  // }

  return await resend.emails.send({
   from: FROM,
   to,
   subject,
   html,
   text,
  });
}
