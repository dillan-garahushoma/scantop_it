// FILE LOCATION IN THE SITE: src/components/forms/EnquiryForm.jsx
import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import FormField from "@/components/forms/FormField";
import { sendEnquiry } from "@/lib/enquiry-transport";
import { CONTACT } from "@/lib/site-data";

const CUSTOMER_TYPES = [
  { value: "individual", label: "Individual / home" },
  { value: "sme", label: "Small or medium business" },
  { value: "organisation", label: "Larger organisation" },
  { value: "existing", label: "Existing customer" },
];

const PREFERRED = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone call" },
  { value: "whatsapp", label: "WhatsApp" },
];

const EMPTY = {
  name: "",
  organisation: "",
  email: "",
  phone: "",
  preferred: "email",
  customerType: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EnquiryForm({
  intent = "quotation",
  presetItems = [],
  presetService = "",
  sourcePage = "",
  initialMessage = "",
  onSubmitted,
}) {
  const [form, setForm] = useState({ ...EMPTY, message: initialMessage });
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!form.email.trim() && !form.phone.trim()) {
      next.email = "Give us an email address or a phone number so we can reply.";
    } else if (form.email.trim() && !EMAIL_RE.test(form.email.trim())) {
      next.email = "That email address does not look right.";
    }
    if (form.message.trim().length < 10) next.message = "Please describe what you need in a little more detail.";
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("sending");
    try {
      const res = await sendEnquiry({
        ...form,
        type: intent,
        items: presetItems,
        service: presetService,
        sourcePage,
        website: honeypot,
      });
      setResult(res);
      setStatus("done");
      onSubmitted?.(res);
    } catch {
      setStatus("error");
      setErrors({
        form: `We could not send that. Please call ${CONTACT.landline} or email ${CONTACT.salesEmail} and we will pick it up from there.`,
      });
    }
  };

  if (status === "done" && result) {
    return (
      <div className="rounded-xl border border-line bg-soft p-6 sm:p-8">
        <CheckCircle2 className="h-7 w-7 text-accent-dark" strokeWidth={1.75} aria-hidden="true" />
        <h3 className="mt-4 font-heading text-[22px] font-semibold text-ink">Enquiry received.</h3>
        <p className="mt-2 max-w-[46ch] text-[15px] leading-relaxed text-ink-soft">
          Thank you, {form.name.split(" ")[0]}. Your enquiry is recorded
          {result.reference ? ` under reference ${result.reference}` : ""}. We will reply using the contact
          details you gave us.
        </p>
        <p className="mt-4 max-w-[50ch] rounded-lg border border-line bg-surface px-4 py-3 text-[13.5px] leading-relaxed text-ink-soft">
          Nothing has been ordered. We will confirm specification, availability and price in writing
          before anything proceeds.
        </p>
        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="btn-secondary">
            <MessageCircle className="h-4 w-4" strokeWidth={1.75} /> Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setForm({ ...EMPTY, message: initialMessage });
              setResult(null);
              setStatus("idle");
            }}
            className="btn-secondary"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      <div>
        <p className="text-[13px] font-medium text-ink">Customer type</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {CUSTOMER_TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setForm((f) => ({ ...f, customerType: f.customerType === t.value ? "" : t.value }))}
              aria-pressed={form.customerType === t.value}
              className={form.customerType === t.value ? "chip-on" : "chip-off"}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <FormField id="name" label="Your name" required error={errors.name}>
          <input id="name" name="name" className="field" autoComplete="name" value={form.name} onChange={set("name")} placeholder="e.g. Tariro Moyo" />
        </FormField>
        <FormField id="organisation" label="Organisation" hint="If applicable">
          <input id="organisation" name="organisation" className="field" autoComplete="organization" value={form.organisation} onChange={set("organisation")} placeholder="Company or organisation" />
        </FormField>
        <FormField id="email" label="Email" error={errors.email}>
          <input id="email" name="email" type="email" inputMode="email" className="field" autoComplete="email" value={form.email} onChange={set("email")} placeholder="you@company.co.zw" />
        </FormField>
        <FormField id="phone" label="Phone or WhatsApp" hint="One contact method required">
          <input id="phone" name="phone" type="tel" inputMode="tel" className="field" autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder="+263 …" />
        </FormField>
      </div>

      {presetItems.length > 0 && (
        <div className="rounded-xl border border-line bg-soft p-4">
          <p className="text-[13px] font-medium text-ink">Items in this enquiry</p>
          <ul className="mt-2 space-y-1 text-[14px] text-ink-soft">
            {presetItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-3 text-[12.5px] text-ink-soft">Quantities can be changed in the quote list before you send.</p>
        </div>
      )}

      <FormField id="message" label="What do you need?" required hint="Specification, quantity, timing" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          className="field resize-none"
          value={form.message}
          onChange={set("message")}
          placeholder="Describe the equipment, the fault or the project. Quantity, budget and timing help us quote accurately."
        />
      </FormField>

      <div>
        <p className="text-[13px] font-medium text-ink">Preferred response</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {PREFERRED.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => setForm((f) => ({ ...f, preferred: p.value }))}
              aria-pressed={form.preferred === p.value}
              className={form.preferred === p.value ? "chip-on" : "chip-off"}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      {errors.form && (
        <p role="alert" className="rounded-lg border border-accent/30 bg-accent-tint px-4 py-3 text-[13.5px] leading-relaxed text-destructive">
          {errors.form}
        </p>
      )}

      <div className="flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[42ch] text-[12.5px] leading-relaxed text-ink-soft">
          We use your details only to respond to this enquiry. No obligation to proceed.
        </p>
        <button type="submit" disabled={status === "sending"} className="btn-primary shrink-0">
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} /> Sending
            </>
          ) : (
            <>
              Send enquiry <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
