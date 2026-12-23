import { FORMS, checkForm, isFormName } from "@/lib/forms";
import { createLimit } from "@/lib/limit";

const API_URL = (process.env.API_URL || "https://api.growthyari.com").replace(/\/$/, "");
const API_TIMEOUT_MS = 20_000;
const MAX_BODY = 20_000;

/** Each visitor: 10 tries in 10 minutes. Kept per server instance, so it slows bots down rather than stopping them. */
const allowed = createLimit(10, 10 * 60_000);

export const maxDuration = 30;

const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

/** Checks a website form and saves it through the GrowthYari API, where admins see it and get an email. */
export async function POST(req: Request, { params }: { params: Promise<{ form: string }> }) {
  const { form } = await params;
  if (!isFormName(form)) return fail(404, "Unknown form.");

  // Browsers always send Origin with a POST, so another site's page can't post here.
  const origin = req.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== req.headers.get("host")) return fail(403, "This request isn't allowed.");
  if (!allowed(req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown")) return fail(429, "Too many tries. Please wait a few minutes.");

  const text = await req.text();
  if (text.length > MAX_BODY) return fail(413, "That message is too long.");
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return fail(400, "This request isn't valid.");
  }

  const checked = checkForm(form, body);
  if (!checked.ok) return fail(400, checked.error);
  // A bot filled the hidden field: answer as normal and save nothing.
  if (checked.spam) return Response.json({ ok: true });

  try {
    const res = await fetch(`${API_URL}/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...checked.values, form }),
      cache: "no-store",
      signal: AbortSignal.timeout(API_TIMEOUT_MS),
    });
    if (res.status === 201) return Response.json({ ok: true });
    console.error(`${FORMS[form].label}: the API refused it (${res.status}).`);
  } catch (err) {
    console.error(`${FORMS[form].label}: the API did not answer (${err instanceof Error ? err.name : "unknown"}).`);
  }
  return fail(502, "We couldn't save your message.");
}
