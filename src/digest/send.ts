import nodemailer from "nodemailer";
import type { Db } from "@/db/client";
import { buildDigest } from "@/digest/build";
import { cfg } from "@/lib/env";
import { SETTING, getSetting } from "@/lib/settings";

export interface DigestConfig {
  enabled: boolean;
  time: string;
  to: string;
  smtpReady: boolean;
}

/** Settings page values win over environment defaults. */
export async function getDigestConfig(db: Db): Promise<DigestConfig> {
  const c = cfg();
  const to = (await getSetting(db, SETTING.digestTo)) ?? c.digestTo;
  const stored = await getSetting(db, SETTING.digestEnabled);
  const time = (await getSetting(db, SETTING.digestTime)) ?? c.digestTime;
  const smtpReady = c.smtpUrl.length > 0;
  return {
    enabled: (stored === undefined ? to.length > 0 : stored === "1") && to.length > 0 && smtpReady,
    time: /^\d{2}:\d{2}$/.test(time) ? time : c.digestTime,
    to,
    smtpReady,
  };
}

export interface SendResult {
  sent: boolean;
  reason?: string;
  count?: number;
}

export async function sendDigest(db: Db, now = Date.now(), override?: { to?: string }): Promise<SendResult> {
  const c = cfg();
  const conf = await getDigestConfig(db);
  const to = override?.to ?? conf.to;
  if (!c.smtpUrl) return { sent: false, reason: "SMTP_URL is not set." };
  if (!to) return { sent: false, reason: "No recipient address is set." };

  const digest = await buildDigest(db, { now, tz: c.tz, publicUrl: c.publicUrl });
  try {
    const transport = nodemailer.createTransport(c.smtpUrl);
    await transport.sendMail({ from: c.smtpFrom, to, subject: digest.subject, text: digest.text, html: digest.html });
    return { sent: true, count: digest.count };
  } catch (err) {
    // The SMTP URL contains a password, so report only the error text.
    return { sent: false, reason: err instanceof Error ? err.message.slice(0, 200) : "Could not send the email." };
  }
}
