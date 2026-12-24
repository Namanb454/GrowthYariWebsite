/**
 * Sends a row to the Google Apps Script web app (see apps-script/demo-request.gs).
 *
 * The request is sent with no-cors because Apps Script does not return CORS headers.
 * That means the browser cannot read the response, so only network failures are reported.
 */
async function send(row: Record<string, FormDataEntryValue>): Promise<void> {
  const url = process.env.NEXT_PUBLIC_DEMO_FORM_URL;
  if (!url) {
    console.error("NEXT_PUBLIC_DEMO_FORM_URL is not set, so the form was not sent.");
    throw new Error("Form endpoint is not configured");
  }
  await fetch(url, {
    method: "POST",
    mode: "no-cors",
    // text/plain avoids a CORS preflight, which Apps Script cannot answer.
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ ...row, page: window.location.pathname }),
  });
}

const fields = (form: HTMLFormElement) => Object.fromEntries(new FormData(form).entries());

export const sendDemoRequest = (form: HTMLFormElement) => send(fields(form));

/** The script rejects a row with empty required columns, so the ones a contact message has no field for say so. */
export function sendContactMessage(form: HTMLFormElement) {
  const { topic, ...row } = fields(form);
  const none = "Not given";
  return send({ ...row, company: row.company || none, phone: row.phone || none, designation: none, size: none, volume: none, roles: `Contact form: ${topic}` });
}
