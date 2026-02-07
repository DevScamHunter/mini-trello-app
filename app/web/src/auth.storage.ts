const ACCESS_TOKEN_KEY = "accessToken";
const AUTH_EMAIL_KEY = "auth_email";

export function getAccessToken() {
  return sessionStorage.getItem(ACCESS_TOKEN_KEY) ?? "";
}

export function setAccessToken(token: string) {
  sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
}

export function clearAuthStorage() {
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(AUTH_EMAIL_KEY);
}
