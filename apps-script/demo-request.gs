/**
 * GrowthYari demo requests -> Google Sheet.
 *
 * Setup (one time):
 * 1. Create a Google Sheet. Open Extensions > Apps Script and paste this file in place of Code.gs.
 * 2. Optional: set NOTIFY_EMAIL below to get an email for every new request.
 * 3. Deploy > New deployment > type "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 *    Copy the Web app URL.
 * 4. Put that URL in the website environment as NEXT_PUBLIC_DEMO_FORM_URL, then redeploy the site.
 *
 * Every time you change this script, create a new version of the deployment
 * (Deploy > Manage deployments > edit > New version), or the website keeps calling the old code.
 */

const SHEET_NAME = "Demo requests";
const NOTIFY_EMAIL = ""; // e.g. "sales@growthyari.com". Leave empty for no email.

// Column order in the sheet. Keys must match the form field names sent by the website.
const COLUMNS = [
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
];

const REQUIRED = ["name", "email", "company", "phone", "designation", "size", "roles", "volume"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Called by the website form. */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    const missing = REQUIRED.filter((key) => !String(data[key] || "").trim());
    if (missing.length > 0) {
      return respond({ ok: false, error: "Missing: " + missing.join(", ") });
    }
    if (!EMAIL_PATTERN.test(String(data.email).trim())) {
      return respond({ ok: false, error: "Invalid email" });
    }

    const row = COLUMNS.map((col) => (col.key === "receivedAt" ? new Date() : String(data[col.key] || "").trim()));
    getSheet().appendRow(row);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: "New demo request: " + data.company,
        body: COLUMNS.filter((c) => c.key !== "receivedAt")
          .map((c) => c.header + ": " + String(data[c.key] || ""))
          .join("\n"),
      });
    }

    return respond({ ok: true });
  } catch (err) {
    return respond({ ok: false, error: String(err) });
  }
}

/** Returns the demo requests sheet, creating it with headers on first use. */
function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    const headers = COLUMNS.map((c) => c.header);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function respond(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

/** Run this from the editor to check the sheet without the website. */
function testInsert() {
  const sample = {
    name: "Test Person",
    email: "test@example.com",
    company: "Test Co",
    phone: "+91 90000 00000",
    designation: "Founder",
    size: "1–10 employees",
    roles: "Inside sales",
    volume: "Under 25",
    message: "Test row from testInsert()",
    page: "/book-demo",
  };
  const result = doPost({ postData: { contents: JSON.stringify(sample) } });
  Logger.log(result.getContent());
}
