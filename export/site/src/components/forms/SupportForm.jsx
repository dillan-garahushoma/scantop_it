// FILE LOCATION IN THE SITE: src/components/forms/SupportForm.jsx
import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, MessageCircle, Paperclip, X } from "lucide-react";
import FormField from "@/components/forms/FormField";
import { sendEnquiry } from "@/lib/enquiry-transport";
import { CONTACT } from "@/lib/site-data";

const STARTED = ["Today", "In the last few days", "This week", "Longer than a week", "It has been intermittent"];
const ACCEPTED = "image/*,.pdf,.doc,.docx,.txt";
const MAX_BYTES = 10 * 1024 * 1024;

const EMPTY = {
  name: "",
  organisation: "",
  email: "",
  phone: "",
  preferred: "phone",
  device: "",
  startedAt: "",
  message: "",
};

export default function SupportForm() {
  const [form, setForm] = useState(EMPTY);
  const [honeypot, setHoneypot] = useState("");
  const [attachment, setAttachment] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrors((prev) => ({ ...prev, file: undefined }));
    if (file.size > MAX_BYTES) {
      setErrors((prev) => ({ ...prev, file: "That file is larger than 10 MB. Please choose a smaller screenshot or document." }));
      return;
    }
    setAttachment({ name: file.name, size: file.size });
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!form.phone.trim() && !form.email.trim()) next.phone = "Give us a phone number or an email address so we can respond.";
    if (!form.device.trim()) next.device = "Tell us which device or system is affected.";
    if (form.message.trim().length < 10) next.message = "Please describe the fault — what happens, and any message you see.";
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
        type: "support",
        attachmentName: attachment?.name ?? "",
        sourcePage: "support",
        website: honeypot,
      });
      setResult(res);
      setStatus("done");
    } catch {
      setStatus("error");
      setErrors({
        form: `We could not send that. Please call ${CONTACT.landline} or WhatsApp ${CONTACT.mobile} so we can help immediately.`,
      });
    }
  };

  if (status === "done" && result) {
    return (
      <div className="rounded-xl border border-line bg-soft p-6 sm:p-8">
        <CheckCircle2 className="h-7 w-7 text-accent-dark" strokeWidth={1.75} aria-hidden="true" />
        <h3 className="mt-4 font-heading text-[22px] font-semibold text-ink">Fault report prepared.</h3>
        <p className="mt-2 max-w-[48ch] text-[15px] leading-relaxed text-ink-soft">
          Thank you, {form.name.split(" ")[0]}. Your fault details have been prepared for {CONTACT.salesEmail}
          {attachment ? ` — please attach "${attachment.name}" before sending your email` : ""}.
        </p>
        <p className="mt-4 max-w-[50ch] rounded-lg border border-line bg-surface px-4 py-3 text-[13.5px] leading-relaxed text-ink-soft">
          If the problem is stopping work right now, call {CONTACT.landline} or WhatsApp {CONTACT.mobile}
          rather than waiting for a reply.
        </p>
        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="btn-secondary">
            <MessageCircle className="h-4 w-4" strokeWidth={1.75} /> Message us now
          </a>
          <button
            type="button"
            onClick={() => {
              setForm(EMPTY);
              setAttachment(null);
              setResult(null);
              setStatus("idle");
            }}
            className="btn-secondary"
          >
            Report another fault
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <FormField id="s-name" label="Your name" required error={errors.name}>
          <input id="s-name" className="field" autoComplete="name" value={form.name} onChange={set("name")} />
        </FormField>
        <FormField id="s-org" label="Organisation" hint="If applicable">
          <input id="s-org" className="field" autoComplete="organization" value={form.organisation} onChange={set("organisation")} />
        </FormField>
        <FormField id="s-phone" label="Phone or WhatsApp" required error={errors.phone}>
          <input id="s-phone" type="tel" inputMode="tel" className="field" autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder="+263 …" />
        </FormField>
        <FormField id="s-email" label="Email">
          <input id="s-email" type="email" inputMode="email" className="field" autoComplete="email" value={form.email} onChange={set("email")} />
        </FormField>
      </div>

      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <FormField id="s-device" label="Device or system affected" required error={errors.device}>
          <input id="s-device" className="field" value={form.device} onChange={set("device")} placeholder="e.g. HP ProBook 450, office Wi-Fi, printer" />
        </FormField>
        <FormField id="s-started" label="When did it begin?">
          <select id="s-started" className="field" value={form.startedAt} onChange={set("startedAt")}>
            <option value="">Select</option>
            {STARTED.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField id="s-message" label="What is happening?" required hint="Symptoms, error messages, what changed" error={errors.message}>
        <textarea
          id="s-message"
          rows={6}
          className="field resize-none"
          value={form.message}
          onChange={set("message")}
          placeholder="What the device or system is doing, any error message on screen, and what you have already tried."
        />
      </FormField>

      <div>
        <p className="text-[13px] font-medium text-ink">
          Attachment <span className="font-normal text-ink-soft">— optional, up to 10 MB</span>
        </p>
        <div className="mt-2">
          {attachment ? (
            <div className="flex items-center justify-between gap-4 rounded-lg border border-line px-4 py-3">
              <span className="flex min-w-0 items-center gap-2 text-[14px] text-ink-soft">
                <Paperclip className="h-4 w-4 shrink-0 text-ink" strokeWidth={1.75} />
                <span className="truncate">{attachment.name}</span>
              </span>
              <button
                type="button"
                onClick={() => setAttachment(null)}
                className="shrink-0 rounded-md p-1 text-ink-soft hover:text-ink"
                aria-label="Remove attachment"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <label
              htmlFor="s-file"
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-line px-4 py-3 text-[13.5px] font-medium text-ink-soft transition-colors hover:border-ink/30 hover:text-ink"
            >
              <Paperclip className="h-4 w-4" strokeWidth={1.75} /> Reference a screenshot or document
              <input id="s-file" type="file" className="sr-only" onChange={handleFile} accept={ACCEPTED} />
            </label>
          )}
          <p className="mt-1.5 text-[12px] text-ink-soft">Images, PDF, Word or text files can be attached to the email draft or shared via WhatsApp.</p>
          {errors.file && <p className="mt-1.5 text-[12.5px] font-medium text-destructive">{errors.file}</p>}
        </div>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="s-website">Website</label>
        <input id="s-website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      {errors.form && (
        <p role="alert" className="rounded-lg border border-accent/30 bg-accent-tint px-4 py-3 text-[13.5px] leading-relaxed text-destructive">
          {errors.form}
        </p>
      )}

      <div className="flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[42ch] text-[12.5px] leading-relaxed text-ink-soft">
          Your fault details are sent directly to Scantop so a technician can assess the issue.
        </p>
        <button type="submit" disabled={status === "sending"} className="btn-primary shrink-0">
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} /> Sending
            </>
          ) : (
            <>
              Submit fault report <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
