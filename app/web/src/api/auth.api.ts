import { http } from "./http";

export function requestCode(email: string) {
  return http.post("/auth/request-code", { email }).then((r) => r.data);
}

export function signin(email: string, verificationCode: string) {
  return http
    .post("/auth/signin", { email, verificationCode })
    .then((r) => r.data);
}

export function signup(email: string, verificationCode: string) {
  return http
    .post("/auth/signup", { email, verificationCode })
    .then((r) => r.data);
}

export async function verifyCode(email: string, verificationCode: string) {
  try {
    return await signin(email, verificationCode);
  } catch {
    return await signup(email, verificationCode);
  }
}

export const authApi = {
  requestCode,
  verifyCode,
};
