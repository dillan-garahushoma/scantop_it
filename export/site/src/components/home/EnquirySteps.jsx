import { PROCESS } from "@/lib/site-data";

export default function EnquirySteps() {
  return (
    <section aria-labelledby="process-title" className="border-b border-line bg-soft">
      <div className="shell py-14 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">How enquiries work</p>
            <h2 id="process-title" className="h-section mt-3 max-w-[18ch]">
              From first message to approval.
            </h2>
          </div>
          <ol className="grid gap-5 sm:grid-cols-2">
            {PROCESS.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-line bg-surface p-5">
                <span className="text-[13px] font-semibold text-ink-soft">Step {i + 1}</span>
                <h3 className="mt-2 font-heading text-[16.5px] font-semibold leading-snug text-ink">{step.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
