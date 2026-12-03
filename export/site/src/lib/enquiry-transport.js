// FILE LOCATION IN THE SITE: src/lib/enquiry-transport.js
//
// Standalone enquiry transport with zero platform dependency.
// Set ENQUIRY_ENDPOINT:
//   ""            open the visitor's own email app (works on any host, no backend at all)
//   "https://…"   POST the enquiry as JSON to your own endpoint

export const ENQUIRY_ENDPOINT = "";
export const ENQUIRY_EMAIL = "sales@scantop.co.zw";

const TYPE_LABEL = {
  quotation: "Product quotation request",
  service: "Service or assessment request",
  managed: "Managed IT support discussion",
  general: "General enquiry",
  support: "Fault report",
};

export async function sendEnquiry(payload) {
  if (payload.website) return { ok: true, reference: "" };
  if (ENQUIRY_ENDPOINT) return sendToEndpoint(payload);
  return sendWithEmailApp(payload);
}

async function sendToEndpoint(payload) {
  const res = await fetch(ENQUIRY_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("The enquiry endpoint did not accept the submission.");
  return { ok: true, reference: "" };
}

function sendWithEmailApp(payload) {
  const subject = `${TYPE_LABEL[payload.type] ?? "Website enquiry"} — ${payload.name}`;
  const lines = [
    TYPE_LABEL[payload.type] ?? "Website enquiry",
    "",
    `Name: ${payload.name}`,
    payload.organisation ? `Organisation: ${payload.organisation}` : null,
    payload.email ? `Email: ${payload.email}` : null,
    payload.phone ? `Phone: ${payload.phone}` : null,
    payload.preferred ? `Preferred contact: ${payload.preferred}` : null,
    payload.customerType ? `Customer type: ${payload.customerType}` : null,
    payload.service ? `Service of interest: ${payload.service}` : null,
    payload.device ? `Device or system: ${payload.device}` : null,
    payload.startedAt ? `Problem began: ${payload.startedAt}` : null,
    payload.attachmentName ? `Attachment noted (please attach manually to email): ${payload.attachmentName}` : null,
    payload.items?.length ? `Items of interest:\n- ${payload.items.join("\n- ")}` : null,
    "",
    "Requirement:",
    payload.message,
    "",
    `Submitted from: ${payload.sourcePage || "website"}`,
  ].filter((line) => line !== null);

  const href = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    lines.join("\n"),
  )}`;
  window.location.href = href;
  return { ok: true, reference: "" };
}
