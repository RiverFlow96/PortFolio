import portfolio from "../../src/data/portfolio.json";

const origin = "https://riverflow.dpdns.org";
const fail = (status, code) => Response.json({ success: false, code }, { status });

export async function onRequestPost({ request, env }) {
  if (request.headers.get("origin") !== origin) return fail(403, "origin");
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return fail(415, "content_type");
  if (Number(request.headers.get("content-length")) > 32768) return fail(413, "too_large");
  const input = await request.json().catch(() => null);
  const { name, email, message } = input || {};
  if (typeof name !== "string" || name.trim().length < 2 || name.length > 150 ||
      typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof message !== "string" || message.trim().length < 10 || message.length > 8000) return fail(400, "invalid");

  const key = env.RESEND_API_KEY?.trim();
  if (!key) return fail(503, "missing_key");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      redirect: "manual",
      signal: AbortSignal.timeout(10000),
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify({
        from: env.RESEND_FROM || "Portafolio <onboarding@resend.dev>",
        to: [portfolio.contact.email],
        subject: portfolio.contact.subject,
        reply_to: email,
        text: "Nombre: " + name.trim() + "\nCorreo: " + email + "\n\n" + message.trim(),
      }),
    });
    // A 502 can be replaced with a generic edge error page; preserve the
    // structured failure contract using 424 (failed dependency).
    if (!response.ok) {
      if (response.status === 429) return fail(429, "rate_limited");
      if (response.status === 401 || response.status === 403) return fail(424, "provider_auth");
      return fail(424, "provider_rejected");
    }
    const result = await response.json();
    if (typeof result.id !== "string" || !result.id.trim()) return fail(424, "provider_response");
    return Response.json({ success: true });
  } catch {
    return fail(424, "network");
  }
}
