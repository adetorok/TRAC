import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getJSON } from "../utils/api";
import { setSession } from "../utils/auth";

export default function Verify() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = params.get("token");
    const dest = params.get("dest") || "/";
    async function run() {
      try {
        const data = await getJSON(`/api/auth/verify?token=${encodeURIComponent(token)}`);
        if (data.ok) {
          setSession({ email: data.email, scope: data.scope });
          navigate(dest, { replace: true });
        } else {
          navigate("/", { replace: true });
        }
      } catch {
        navigate("/", { replace: true });
      }
    }
    if (token) run();
    else navigate("/", { replace: true });
  }, [params, navigate]);

  return <div className="card">Verifying your link…</div>;
}
