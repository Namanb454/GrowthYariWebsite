/**
 * GrowthYari website forms -> Google Sheet. One tab per form: "Demo requests" and "Contact messages".
 *
 * Setup (one time, about 10 minutes):
 * 1. Create a Google Sheet. Share it only with your team: it holds people's names, emails and phone numbers.
 * 2. In the Sheet open Extensions > Apps Script and paste this whole file in place of Code.gs. Save.
 * 3. Project Settings (gear icon) > Script Properties > add:
 *      FORMS_SECRET   a long random text. The website sends the same one.
 *      NOTIFY_EMAIL   optional. Gets an email for every new entry.
 * 4. Choose "testInsert" at the top, press Run and allow the permissions. Each tab gets one test row; delete them.
 * 5. Deploy > New deployment > type "Web app". Execute as: Me. Who has access: Anyone. Copy the Web app URL.
 * 6. In the website's hosting settings add FORMS_SCRIPT_URL (that URL) and FORMS_SECRET (the same secret),
 *    then redeploy the website.
 *
 * After changing this script: Deploy > Manage deployments > edit (pencil) > Version: New version > Deploy.
 * That keeps the same URL. "New deployment" would make a new URL, and the website would keep calling the old one.
 */

// "key" is the name the website sends; "header" is the column title. Add new columns at the end.
const FORMS = {
  demo: {
    sheet: "Demo requests",
    subject: "New demo request",
    required: ["name", "email", "company", "phone", "designation", "size", "roles", "volume"],
    columns: [
      { key: "receivedAt", header: "Received at" },
      { key: "name", header: "Full Name" },
      { key: "email", header: "Work Email" },
      { key: "company", header: "Company Name" },
      { key: "phone", header: "Phone Number" },
      { key: "designation", header: "Your Designation" },
      { key: "size", header: "Company Size" },
      { key: "roles", header: "Which roles are you hiring for?" },
      { key: "volume", header: "Expected monthly assessment volume" },
      { key: "message", header: "Anything else you would like us to know?" },
      { key: "page", header: "Page" },
    ],
  },
  contact: {
    sheet: "Contact messages",
    subject: "New contact message",
    required: ["name", "email", "topic", "message"],
    columns: [
      { key: "receivedAt", header: "Received at" },
      { key: "name", header: "Full Name" },
      { key: "email", header: "Work Email" },
      { key: "company", header: "Company Name" },
      { key: "phone", header: "Phone Number" },
      { key: "topic", header: "How can we help you?" },
      { key: "message", header: "Message" },
      { key: "page", header: "Page" },
    ],
  },
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LENGTH = 5000;

/** Called by the website's server. Always answers with JSON: { ok: true } or { ok: false, error: "..." }. */
function doPost(e) {
  try {
    const props = PropertiesService.getScriptProperties();
    const secret = props.getProperty("FORMS_SECRET");
    if (!secret) return respond({ ok: false, error: "not_configured" });

    let data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (err) {
      return respond({ ok: false, error: "bad_request" });
    }
    if (!data || data.secret !== secret) return respond({ ok: false, error: "forbidden" });

    const form = Object.prototype.hasOwnProperty.call(FORMS, data.form) ? FORMS[data.form] : null;
    if (!form) return respond({ ok: false, error: "unknown_form" });
    if (form.required.some((key) => !clean(data[key]))) return respond({ ok: false, error: "missing_fields" });
    if (!EMAIL_PATTERN.test(clean(data.email))) return respond({ ok: false, error: "invalid_email" });

    if (save(form, data)) notify(props.getProperty("NOTIFY_EMAIL"), form, data);
    return respond({ ok: true });
  } catch (err) {
    console.error(err); // Shown under Executions in the Apps Script editor.
    return respond({ ok: false, error: "server_error" });
  }
}

/** Adds the row, one request at a time. False when this same submission was already saved. */
function save(form, data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const cache = CacheService.getScriptCache();
    const seen = data.id ? "sent:" + clean(data.id).slice(0, 100) : null;
    if (seen && cache.get(seen)) return false;

    getSheet(form).appendRow(form.columns.map((c) => (c.key === "receivedAt" ? new Date() : asText(clean(data[c.key])))));
    SpreadsheetApp.flush();
    if (seen) cache.put(seen, "1", 3600);
    return true;
  } finally {
    lock.releaseLock();
  }
}

/** The row is already saved, so an email problem (such as the daily limit) must not fail the form. */
function notify(to, form, data) {
  if (!to) return;
  try {
    const lines = form.columns.filter((c) => c.key !== "receivedAt").map((c) => c.header + ": " + clean(data[c.key]));
    const from = clean(data.company) || clean(data.name);
    MailApp.sendEmail({ to: to, replyTo: clean(data.email), subject: form.subject + ": " + from.replace(/\s+/g, " ").slice(0, 100), body: lines.join("\n") });
  } catch (err) {
    console.error(err);
  }
}

/** Returns the form's tab, creating it with headers on first use. */
function getSheet(form) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(form.sheet) || ss.insertSheet(form.sheet);
  if (sheet.getLastRow() === 0) {
    const headers = form.columns.map((c) => c.header);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function clean(value) {
  return value === undefined || value === null ? "" : String(value).trim().slice(0, MAX_LENGTH);
}

/**
 * Sheets reads text starting with = + - or @ as a formula. The leading ' keeps it as text (and isn't shown), so
 * "+91 98..." stays a phone number and nobody can put a formula into the sheet through the form.
 */
function asText(value) {
  return /^[=+\-@']/.test(value) ? "'" + value : value;
}

function respond(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

/** Run this from the editor to check the setup without the website. Adds one test row to each tab. */
function testInsert() {
  const secret = PropertiesService.getScriptProperties().getProperty("FORMS_SECRET");
  const person = { secret: secret, name: "Test Person", email: "test@example.com", company: "Test Co", phone: "+91 90000 00000" };
  const samples = [
    Object.assign({ form: "demo", designation: "Founder", size: "1–10 employees", roles: "Inside sales", volume: "Under 25", message: "Test row", page: "/book-demo" }, person),
    Object.assign({ form: "contact", topic: "Other", message: "Test row", page: "/contact" }, person),
  ];
  samples.forEach((s) => console.log(s.form + ": " + doPost({ postData: { contents: JSON.stringify(s) } }).getContent()));
}
