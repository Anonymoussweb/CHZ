import { Navigate, Outlet, useLocation } from "react-router-dom";

/**
 * Route guard: only lets authenticated users through. Anyone without a stored
 * session is redirected to the login page, so no app screen is reachable until
 * they sign in (or sign up).
 */
export default function RequireAuth() {
  const location = useLocation();
  const loggedIn = localStorage.getItem("chz_logged_in") === "true";

  if (!loggedIn) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
