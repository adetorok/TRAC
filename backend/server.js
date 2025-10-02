import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors({ origin: ["http://localhost:5173"], credentials: true }));
app.use(bodyParser.json());

const {
  PORT = 4000,
  JWT_SECRET,
  BASE_URL,
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASS,
  SALES_INBOX
} = process.env;

const leads = [];

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: Number(SMTP_PORT),
  secure: false,
  auth: { user: SMTP_USER, pass: SMTP_PASS }
});

async function sendEmail(to, subject, text, html) {
  await transporter.sendMail({
    from: `"TRACS" <${SMTP_USER}>`,
    to,
    subject,
    text,
    html: html || `<p>${text}</p>`
  });
}

app.post("/api/quotes/sponsor", async (req, res) => {
  const { firstName, lastName, email, phone, role, orgType } = req.body || {};
  if (!firstName || !lastName || !email) {
    return res.status(400).json({ ok: false, error: "Missing required fields" });
  }
  leads.push({ type: "sponsor", firstName, lastName, email, phone, role, orgType, createdAt: new Date() });

  const token = jwt.sign({ email, scope: "sponsor" }, JWT_SECRET, { expiresIn: "24h" });
  const link = `${BASE_URL}/auth/verify?token=${token}&dest=/sponsor/proposal`;

  await sendEmail(
    email,
    "Your Sponsor Proposal Link",
    `Click to access your proposal: ${link}`,
    `<p>Click to access your proposal:</p><p><a href="${link}">${link}</a></p>`
  );

  res.json({ ok: true });
});

app.post("/api/quotes/site", async (req, res) => {
  const { firstName, lastName, email, phone, role, orgType } = req.body || {};
  if (!firstName || !lastName || !email) {
    return res.status(400).json({ ok: false, error: "Missing required fields" });
  }
  leads.push({ type: "site", firstName, lastName, email, phone, role, orgType, createdAt: new Date() });

  const token = jwt.sign({ email, scope: "site" }, JWT_SECRET, { expiresIn: "24h" });
  const link = `${BASE_URL}/auth/verify?token=${token}&dest=/site/proposal`;

  await sendEmail(
    email,
    "Your Site Proposal Link",
    `Click to access your proposal: ${link}`,
    `<p>Click to access your proposal:</p><p><a href="${link}">${link}</a></p>`
  );

  res.json({ ok: true });
});

app.get("/api/auth/verify", (req, res) => {
  const { token } = req.query;
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    res.json({ ok: true, email: payload.email, scope: payload.scope });
  } catch (e) {
    res.status(401).json({ ok: false, error: "Invalid or expired token" });
  }
});

app.post("/api/meetings", async (req, res) => {
  const { firstName, lastName, email, phone, date, time, path } = req.body || {};
  if (!firstName || !lastName || !email || !date || !time) {
    return res.status(400).json({ ok: false, error: "Missing required fields" });
  }
  await sendEmail(
    SALES_INBOX,
    "New Meeting Request",
    `From: ${firstName} ${lastName} (${email}, ${phone || "no phone"})\nWhen: ${date} at ${time}\nPage: ${path || "unknown"}`,
    `<p><b>New Meeting Request</b></p>
     <p>From: ${firstName} ${lastName} (${email}, ${phone || "no phone"})</p>
     <p>When: ${date} at ${time}</p>
     <p>Page: ${path || "unknown"}</p>`
  );
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`Backend listening on http://localhost:${PORT}`));
