import { FORMS, checkForm, isFormName } from "@/lib/forms";

/** Apps Script usually answers in 1–3 seconds. */
const SCRIPT_TIMEOUT_MS = 20_000;
const MAX_BODY = 20_000;

export const maxDuration = 30;

const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

/** Checks a website form and saves it to the Google Sheet through apps-script/website-forms.gs. */
export async function POST(req: Request, { params }: { params: Promise<{ form: string }> }) {
  const { form } = await params;
  if (!isFormName(form)) return fail(404, "Unknown form.");

  // Browsers always send Origin with a POST, so another site's page can't post here.
  const origin = req.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== req.headers.get("host")) return fail(403, "This request isn't allowed.");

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

  const url = process.env.FORMS_SCRIPT_URL;
  const secret = process.env.FORMS_SECRET;
  if (!url || !secret) {
    console.error("FORMS_SCRIPT_URL or FORMS_SECRET is not set, so the form was not saved.");
    return fail(503, "The form isn't available right now.");
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...checked.values, form, secret }),
      cache: "no-store",
      signal: AbortSignal.timeout(SCRIPT_TIMEOUT_MS),
    });
    // The script always answers 200 with { ok }; Google's own error pages are HTML and fail to parse.
    const answer = (await res.json()) as { ok?: boolean; error?: string };
    if (answer.ok === true) return Response.json({ ok: true });
    console.error(`${FORMS[form].label}: the sheet script refused it (${answer.error ?? res.status}).`);
  } catch (err) {
    // The name only: the message could hold the script URL.
    console.error(`${FORMS[form].label}: the sheet script did not answer (${err instanceof Error ? err.name : "unknown"}).`);
  }
  return fail(502, "We couldn't save your message.");
}
