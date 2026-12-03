import { Link } from "@tanstack/react-router";

export function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-start justify-center py-16">
      <p className="text-[13px] font-medium text-ink-soft">404</p>
      <h1 className="h-page mt-3">Page not found.</h1>
      <p className="body-copy mt-3 max-w-[52ch]">
        The page you requested does not exist or has moved. Browse products, explore technical services, or contact Scantop directly.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/" className="btn-primary">
          Go home
        </Link>
        <Link to="/products" className="btn-secondary">
          Explore products
        </Link>
        <Link to="/contact" className="btn-secondary">
          Contact Scantop
        </Link>
      </div>
    </div>
  );
}
