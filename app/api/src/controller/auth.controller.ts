import { Request, Response } from 'express';
import { requestVerificationCode, signupWithCode, signinWithCode } from '../services/auth.service';

export async function requestCode(req: Request, res: Response) {
  let email = String(req.body?.email || '').trim();
  if (!email) return res.status(400).json({ error: 'Email is required' });

  let result = await requestVerificationCode(email);
  res.json(result);
}

export async function signup(req: Request, res: Response) {
  let email = String(req.body?.email || '').trim();
  let verificationCode = String(req.body?.verificationCode || '').trim();

  try {
    let result = await signupWithCode(email, verificationCode);
    res.status(201).json(result);
  } catch (e: any) {
    if (e.message === 'INVALID_OTP') return res.status(401).json({ error: 'Invalid email or verification code' });
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function signin(req: Request, res: Response) {
  let email = String(req.body?.email || '').trim();
  let verificationCode = String(req.body?.verificationCode || '').trim();

  try {
    let result = await signinWithCode(email, verificationCode);
    res.json(result);
  } catch (e: any) {
    if (e.message === 'INVALID_OTP') return res.status(401).json({ error: 'Invalid email or verification code' });
    if (e.message === 'USER_NOT_FOUND') return res.status(404).json({ error: 'User not found, please signup' });
    res.status(500).json({ error: 'Internal server error' });
  }
}
