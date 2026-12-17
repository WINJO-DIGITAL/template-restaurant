/**
 * WINJO Digital — Restaurant & Gastropub template
 * Vercel Serverless Function: POST /api/enquiry
 *
 * Sends table booking requests by email through Resend (https://resend.com).
 * Zero dependencies: uses Node's built-in fetch.
 *
 * Environment variables (Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY     Resend API key
 *   ENQUIRY_TO_EMAIL   Inbox that should receive booking requests
 *   ENQUIRY_FROM_EMAIL Optional sender, e.g. "Bookings <bookings@yourdomain>"
 *                      (the domain must be verified in Resend).
 *                      Defaults to "Website Bookings <beth.t@example.com>".
 *
 * If RESEND_API_KEY or ENQUIRY_TO_EMAIL is missing, the function runs in
 * demo mode and returns HTTP 200 { ok: true, mode: "demo", ... }.
 */

const DEMO_MESSAGE =
  "Demo preview mode: add RESEND_API_KEY and ENQUIRY_TO_EMAIL in Vercel to receive live booking requests by email.";

function esc(v) {
  return String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
}

function clean(v, max) {
  if (v == null) return "";
  return String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max || 500);
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try { return JSON.parse(req.body); } catch (e) { return {}; }
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) return {};
  try { return JSON.parse(raw); } catch (e) {
    return Object.fromEntries(new URLSearchParams(raw));
  }
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed. Use POST." });
  }

  let body;
  try { body = await readBody(req); } catch (e) { body = {}; }
  if (!body || typeof body !== "object") body = {};

  // Honeypot: real people never see or fill this field. Pretend success for bots.
  if (clean(body._hp)) {
    return res.status(200).json({ ok: true, mode: "filtered" });
  }

  const data = {
    name: clean(body.name, 120),
    phone: clean(body.phone, 40),
    email: clean(body.email, 160),
    guests: clean(body.guests, 10),
    date: clean(body.date, 60),
    time: clean(body.time, 20),
    sitting: clean(body.sitting, 40),
    occasion: clean(body.occasion, 80),
    notes: clean(body.notes, 1500),
    business: clean(body.business, 120)
  };

  const errors = [];
  if (data.name.length < 2) errors.push("Name is required.");
  if (data.phone.replace(/\D/g, "").length < 10) errors.push("A valid phone number is required.");
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push("Email address is not valid.");
  if (!data.date) errors.push("Booking date is required.");
  if (!data.time) errors.push("Booking time is required.");
  const guestsNum = parseInt(data.guests, 10);
  if (!guestsNum || guestsNum < 1 || guestsNum > 100) errors.push("Number of guests is not valid.");
  if (errors.length) return res.status(400).json({ ok: false, errors });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!apiKey || !to) {
    return res.status(200).json({ ok: true, mode: "demo", message: DEMO_MESSAGE });
  }

  const rows = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Guests", String(guestsNum)],
    ["Date", data.date],
    ["Time", data.time + (data.sitting ? " (" + data.sitting + ")" : "")],
    ["Occasion", data.occasion],
    ["Notes / dietary", data.notes]
  ].filter((r) => r[1]);

  const siteName = data.business || "Restaurant";
  const html =
    '<div style="font-family:Arial,Helvetica,sans-serif;color:#2B1E1B;max-width:600px">' +
    '<div style="background:#1E1210;color:#FAF6F0;padding:18px 22px;border-top:5px solid #B85D3B">' +
    '<h1 style="margin:0;font-size:20px">New table booking request</h1>' +
    '<p style="margin:4px 0 0;color:#E3AE8C;font-size:14px">' + esc(siteName) + "</p></div>" +
    '<table style="width:100%;border-collapse:collapse;margin-top:16px">' +
    rows.map((r) =>
      '<tr><td style="padding:8px 10px;border-bottom:1px solid #EFE5D6;color:#6E5C55;font-weight:bold;width:140px;vertical-align:top">' +
      esc(r[0]) + '</td><td style="padding:8px 10px;border-bottom:1px solid #EFE5D6;white-space:pre-wrap">' +
      esc(r[1]) + "</td></tr>").join("") +
    "</table>" +
    '<p style="margin-top:18px;font-size:12px;color:#6E5C55">Sent from the website table booking form. Please confirm the table with the guest.</p></div>';

  const text = "New table booking request — " + siteName + "\n\n" + rows.map((r) => r[0] + ": " + r[1]).join("\n");

  const payload = {
    from: process.env.ENQUIRY_FROM_EMAIL || "Website Bookings <beth.t@example.com>",
    to: to.split(",").map((s) => s.trim()).filter(Boolean),
    subject: "Table request: " + data.name + " — " + guestsNum + (guestsNum === 1 ? " guest, " : " guests, ") + data.date + " at " + data.time,
    html,
    text
  };
  if (data.email) payload.reply_to = data.email;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!r.ok) {
      console.error("[enquiry] Resend responded with status", r.status);
      return res.status(502).json({ ok: false, error: "Sorry, your booking request could not be sent. Please call or WhatsApp us instead." });
    }
    const out = await r.json().catch(() => ({}));
    return res.status(200).json({ ok: true, mode: "live", id: out.id || null });
  } catch (e) {
    console.error("[enquiry] send failed:", e && e.message);
    return res.status(502).json({ ok: false, error: "Sorry, your booking request could not be sent. Please call or WhatsApp us instead." });
  }
};
