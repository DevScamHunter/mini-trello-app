import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../../../../api/auth.api";

import "./LoginPage.scss";

export default function LoginPage() {
  const nav = useNavigate();

  const [email, setEmail] = useState<string>(
    () => sessionStorage.getItem("auth_email") ?? "",
  );
  const [error, setError] = useState<string>("");

  const isValidEmail = useMemo(() => {
    const value = email.trim();
    if (!value) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }, [email]);

  async function handleContinue() {
    const value = email.trim();

    if (!value) return setError("Email is required");
    if (!isValidEmail) return setError("Email is invalid");

    setError("");
    sessionStorage.setItem("auth_email", value);

    try {
      await authApi.requestCode(value);
      nav("/auth/verify");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request code failed");
    }
  }

  function handleEmailChange(v: string) {
    setEmail(v);
    if (error) setError("");
  }

  return (
    <div className="loginPage">
      <div className="loginPage__canvas">
        <div className="loginPage__card">
          <div className="loginPage__logo">S</div>
          <div className="loginPage__subtitle">Log in to continue</div>

          <input
            className="loginPage__input"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => handleEmailChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleContinue();
            }}
          />

          <button
            type="button"
            className="loginPage__button"
            onClick={handleContinue}
            disabled={!email.trim()}
          >
            Continue
          </button>

          {error ? <div className="loginPage__error">{error}</div> : null}

          <div className="loginPage__footer">
            <a
              className="loginPage__link"
              href="#"
              onClick={(e) => e.preventDefault()}
            >
              Privacy Policy
            </a>
            <div className="loginPage__captcha">
              This site is protected by reCAPTCHA and the Google Privacy Policy
              and Terms of Service apply.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
