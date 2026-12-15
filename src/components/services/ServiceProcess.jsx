const defaultPreparation = "Share your technical requirement, current situation or business objectives.";

export default function ServiceProcess({
  preparation = defaultPreparation,
  assessment = "Scantop reviews what you need and discusses suitable options with you.",
}) {
  const steps = [
    {
      title: "Tell us what you need.",
      description: preparation,
    },
    {
      title: "Discuss the right approach.",
      description: assessment,
    },
    {
      title: "Agree on the work.",
      description: "Confirm what the work will cover and what happens next.",
    },
  ];

  return (
    <section className="shell service-section service-process" aria-labelledby="service-process-title">
      <h2 id="service-process-title">Getting started is straightforward.</h2>
      <ol className="service-process-steps" role="list">
        {steps.map(({ title, description }, index) => (
          <li key={title}>
            <span className="service-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
