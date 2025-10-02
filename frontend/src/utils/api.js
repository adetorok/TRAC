const BASE = "http://localhost:4000";

export async function postJSON(url, data) {
  const res = await fetch(`${BASE}${url}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error((await res.json()).error || "Request failed");
  return res.json();
}

export async function getJSON(url) {
  const res = await fetch(`${BASE}${url}`);
  if (!res.ok) throw new Error((await res.json()).error || "Request failed");
  return res.json();
}
