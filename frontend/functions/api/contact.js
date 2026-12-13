import portfolio from "../../src/data/portfolio.json";

const origin = "https://riverflow.dpdns.org";
const fail = status => Response.json({ success: false }, { status });

export async function onRequestPost({ request }) {
  if (request.headers.get("origin") !== origin) return fail(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return fail(415);
  if (Number(request.headers.get("content-length")) > 32768) return fail(413);
  const input = await request.json().catch(() => null);
  const { name, email, message } = input || {};
  if (typeof name !== "string" || name.trim().length < 2 || name.length > 150 ||
      typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof message !== "string" || message.trim().length < 10 || message.length > 8000) return fail(400);

  try {
    const response = await fetch("https://formsubmit.co/ajax/" + portfolio.contact.email, {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(10000),
      headers: { "Content-Type": "application/json", Accept: "application/json",
        Origin: origin, Referer: origin + "/" },
      body: JSON.stringify({ name, email, message, _replyto: email,
        _subject: portfolio.contact.subject, _template: "table", _url: origin + "/" }),
    });
    const result = await response.json();
    return Response.json({ success: response.ok && (result.success === true || result.success === "true"),
      message: typeof result.message === "string" ? result.message : "" },
      { status: response.ok ? 200 : 502 });
  } catch {
    return fail(502);
  }
}
