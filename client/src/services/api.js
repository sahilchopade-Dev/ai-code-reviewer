// src/services/api.js
export async function reviewCodeRequest(code, language) {
  const res = await fetch("http://localhost:5000/api/review-code", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code, language }),
  });

  if (!res.ok) {
    throw new Error("Failed to call API");
  }

  return res.json();
}
