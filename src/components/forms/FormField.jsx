// FILE LOCATION IN THE SITE: src/components/forms/FormField.jsx
export default function FormField({ id, label, hint, required = false, error, children, className = "" }) {
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[13px] font-medium text-ink">
          {label}
          {required && <span className="ml-0.5 text-accent-dark">*</span>}
        </label>
        {hint && <span className="text-[12px] text-ink-soft">{hint}</span>}
      </div>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p className="mt-1.5 text-[12.5px] font-medium text-destructive">{error}</p>
      )}
    </div>
  );
}
