import { Link } from "@tanstack/react-router";

export function DefaultCatchBoundary({ error, reset }) {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-start justify-center py-16">
      <p className="text-[13px] font-medium text-ink-soft">Something went wrong</p>
      <h1 className="h-page mt-3">Unable to display this page.</h1>
      <p className="body-copy mt-3 max-w-[52ch]">
        {error?.message || "An unexpected error occurred while rendering this view."}
      </p>
      <div className="mt-6 flex gap-3">
        {reset && (
          <button type="button" onClick={() => reset()} className="btn-primary">
            Try again
          </button>
        )}
        <Link to="/" className="btn-secondary">
          Back to home
        </Link>
      </div>
    </div>
  );
}
