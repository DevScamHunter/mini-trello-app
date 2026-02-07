import { useNavigate } from "react-router-dom";
import { clearAuthStorage } from "../../auth.storage";

export function useLogout() {
  const nav = useNavigate();

  return () => {
    clearAuthStorage();
    nav("/auth/login", { replace: true });
  };
}
