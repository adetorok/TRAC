export function setSession({ email, scope }) {
  localStorage.setItem("tracs_session", JSON.stringify({ email, scope, ts: Date.now() }));
}

export function getSession() {
  const raw = localStorage.getItem("tracs_session");
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}
