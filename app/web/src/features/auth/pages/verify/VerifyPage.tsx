import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../../../../api/auth.api";

import "./VerifyPage.scss";

export default function VerifyPage() {
  const nav = useNavigate();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const email = sessionStorage.getItem("auth_email");
    if (!email) {
      nav("/auth/login", { replace: true });
    }
  }, [nav]);

  async function handleSubmit() {
    const email = sessionStorage.getItem("auth_email") ?? "";
    const verificationCode = code.trim();

    if (!verificationCode) return setError("Verification code is required");
    if (!email)
      return setError(
        "Email is missing, please go back and request code again",
      );

    try {
      const res = await authApi.verifyCode(email, verificationCode);

      sessionStorage.setItem("accessToken", res.accessToken);

      setError("");
      nav("/boards");
    } catch {
      setError("Verify failed");
    }
  }

  function handleCodeChange(v: string) {
    setCode(v);
    if (error) setError("");
  }

  return (
    <div className="verifyPage">
      <div className="verifyPage__canvas">
        <div className="verifyPage__card">
          <div className="verifyPage__title">Email Verification</div>
          <div className="verifyPage__subtitle">
            Please enter your code sent to your email address
          </div>

          <input
            className="verifyPage__input"
            placeholder="Enter code verification"
            value={code}
            onChange={(e) => handleCodeChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmit();
            }}
          />

          <button
            type="button"
            className="verifyPage__button"
            onClick={handleSubmit}
            disabled={!code.trim()}
          >
            Submit
          </button>

          {error ? <div className="verifyPage__error">{error}</div> : null}

          <div className="verifyPage__footer">
            <a
              className="verifyPage__link"
              href="#"
              onClick={(e) => e.preventDefault()}
            >
              Privacy Policy
            </a>
            <div className="verifyPage__captcha">
              This site is protected by reCAPTCHA and the Google Privacy Policy
              and Terms of Service apply.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
