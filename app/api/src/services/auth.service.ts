import bcrypt from "bcrypt";
import nodemailer from "nodemailer";
import { env } from "../config/env";
import { getFirestore } from "../config/firebase";
import { generateOtpCode, calcOtpExpiresAt } from "../utils/otp";
import { signAccessToken } from "../utils/jwt";

type OtpDoc = {
  codeHash: string;
  expiresAt: number;
  lastSentAt: number;
};

function buildMailer() {
  if (!env.SMTP_HOST || !env.SMTP_PORT || !env.SMTP_USER || !env.SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  });
}

async function sendOtpEmail(email: string, otpCode: string) {
  const mailer = buildMailer();
  if (!mailer) {
    console.log(`[DEV OTP] email=${email} code=${otpCode}`);
    return;
  }

  await mailer.sendMail({
    from: env.SMTP_FROM,
    to: email,
    subject: "Mini Trello verification code",
    text: `Your verification code is: ${otpCode}\nExpires in ${env.OTP_EXPIRES_MINUTES} minutes.`,
  });
}

export async function requestVerificationCode(email: string) {
  const db = getFirestore();
  const otpCode = generateOtpCode();
  const expiresAt = calcOtpExpiresAt(env.OTP_EXPIRES_MINUTES);
  const codeHash = await bcrypt.hash(otpCode, 10);

  const payload: OtpDoc = { codeHash, expiresAt, lastSentAt: Date.now() };
  await db.collection("otp_codes").doc(email).set(payload, { merge: true });

  await sendOtpEmail(email, otpCode);

  return { success: true };
}

async function verifyOtp(email: string, code: string): Promise<boolean> {
  const db = getFirestore();
  const snap = await db.collection("otp_codes").doc(email).get();
  if (!snap.exists) return false;

  const data = snap.data() as OtpDoc;
  if (Date.now() > data.expiresAt) return false;

  return bcrypt.compare(code, data.codeHash);
}

export async function signupWithCode(email: string, verificationCode: string) {
  const ok = await verifyOtp(email, verificationCode);
  if (!ok) throw new Error("INVALID_OTP");

  const db = getFirestore();
  const userRef = db.collection("users").doc();

  await userRef.set({
    email,
    displayName: email.split("@")[0],
    createdAt: Date.now(),
  });

  const token = signAccessToken({ userId: userRef.id, email });
  return { id: userRef.id, email, accessToken: token };
}

export async function signinWithCode(email: string, verificationCode: string) {
  const ok = await verifyOtp(email, verificationCode);
  if (!ok) throw new Error("INVALID_OTP");

  const db = getFirestore();
  const usersSnap = await db
    .collection("users")
    .where("email", "==", email)
    .limit(1)
    .get();
  if (usersSnap.empty) throw new Error("USER_NOT_FOUND");

  const userDoc = usersSnap.docs[0];
  const token = signAccessToken({ userId: userDoc.id, email });
  return { accessToken: token };
}
