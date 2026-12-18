/**
 * Sends a demo request to the Google Apps Script web app (see apps-script/demo-request.gs).
 *
 * The request is sent with no-cors because Apps Script does not return CORS headers.
 * That means the browser cannot read the response, so only network failures are reported.
 */
export async function sendDemoRequest(form: HTMLFormElement): Promise<void> {
  const url = process.env.NEXT_PUBLIC_DEMO_FORM_URL;
  if (!url) {
    console.error("NEXT_PUBLIC_DEMO_FORM_URL is not set, so the demo request was not sent.");
    throw new Error("Demo form endpoint is not configured");
  }

  const data = Object.fromEntries(new FormData(form).entries());
  await fetch(url, {
    method: "POST",
    mode: "no-cors",
    // text/plain avoids a CORS preflight, which Apps Script cannot answer.
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ ...data, page: window.location.pathname }),
  });
}
