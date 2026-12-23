/** The website's forms and the fields each one sends. The API's POST /enquiries takes the same ones. */
export const FORMS = {
  demo: {
    label: "Demo request",
    required: ["name", "email", "company", "phone", "designation", "size", "roles", "volume"],
    optional: ["message"],
  },
  contact: {
    label: "Contact message",
    required: ["name", "email", "topic", "message"],
    optional: ["company", "phone"],
  },
} as const;

export type FormName = keyof typeof FORMS;

export const isFormName = (name: string): name is FormName => Object.hasOwn(FORMS, name);

/**
 * A field people never see. Bots that fill every field give themselves away. The name means nothing on purpose: a
 * browser would autofill a name like "website", and a real request would be dropped.
 */
export const TRAP_FIELD = "hp_check";

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LONG = 5000;
const SHORT = 200;

type Checked = { ok: true; spam: boolean; values: Record<string, string> } | { ok: false; error: string };

/** Keeps only the fields a form has, and refuses missing, too long or badly formed ones. */
export function checkForm(form: FormName, body: unknown): Checked {
  if (typeof body !== "object" || body === null || Array.isArray(body)) return { ok: false, error: "This request isn't valid." };
  const raw = body as Record<string, unknown>;
  const read = (key: string) => (typeof raw[key] === "string" ? raw[key].trim() : "");

  if (read(TRAP_FIELD)) return { ok: true, spam: true, values: {} };

  const values: Record<string, string> = {};
  const required: readonly string[] = FORMS[form].required;
  for (const key of [...required, ...FORMS[form].optional]) {
    const value = read(key);
    if (!value && required.includes(key)) return { ok: false, error: "Please fill in every required field." };
    if (value.length > (key === "message" ? LONG : SHORT)) return { ok: false, error: "One of the answers is too long." };
    values[key] = value;
  }
  if (!EMAIL.test(values.email!)) return { ok: false, error: "Please enter a valid email address." };

  const submissionId = read("submissionId");
  if (!UUID.test(submissionId)) return { ok: false, error: "This request isn't valid." };

  return { ok: true, spam: false, values: { ...values, page: read("page").slice(0, SHORT), submissionId } };
}
