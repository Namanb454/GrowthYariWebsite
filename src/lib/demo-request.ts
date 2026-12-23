import type { FormName } from "./forms";

/** One id per filled-in form, so pressing the button again after an error can't save it twice. */
const ids = new WeakMap<HTMLFormElement, string>();

/** Sends a form to our own server, which saves it as an enquiry in GrowthYari. Throws unless it was really saved. */
async function send(name: FormName, form: HTMLFormElement): Promise<void> {
  const id = ids.get(form) ?? crypto.randomUUID();
  ids.set(form, id);
  const res = await fetch(`/api/forms/${name}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...Object.fromEntries(new FormData(form).entries()), page: window.location.pathname, submissionId: id }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`The form was not saved (${res.status})`);
}

export const sendDemoRequest = (form: HTMLFormElement) => send("demo", form);
export const sendContactMessage = (form: HTMLFormElement) => send("contact", form);
