import { Navigate, useLocation } from "react-router-dom";
import { getSession } from "../utils/auth";

export default function Protected({ children }) {
  const session = getSession();
  const loc = useLocation();
  if (!session) {
    if (loc.pathname.startsWith("/sponsor")) return <Navigate to="/sponsor" replace />;
    if (loc.pathname.startsWith("/site")) return <Navigate to="/site" replace />;
    return <Navigate to="/" replace />;
  }
  return children;
}
