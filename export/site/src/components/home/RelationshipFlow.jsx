import { RELATIONSHIP } from "@/lib/site-data";

export default function RelationshipFlow() {
  return (
    <section aria-labelledby="relationship-title" className="bg-ink-navy text-white">
      <div className="shell py-14 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
          <div>
            <p className="text-[13px] font-medium text-white/65">How products and services connect</p>
            <h2 id="relationship-title" className="h-section mt-3 max-w-[22ch] text-white">
              One supplier for the equipment and the work around it.
            </h2>
          </div>
          <p className="max-w-[54ch] text-[16px] leading-relaxed text-white/70">
            You can buy equipment on its own, or ask us to install, configure and support it. What is
            included is agreed per engagement — installation and ongoing support are not automatically
            part of every purchase.
          </p>
        </div>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RELATIONSHIP.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-white/15 p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-[13px] font-bold text-ink">
                {i + 1}
              </span>
              <h3 className="mt-4 font-heading text-[17px] font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/70">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
