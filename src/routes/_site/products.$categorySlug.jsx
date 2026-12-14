import { createFileRoute, Outlet, notFound } from '@tanstack/react-router';
import { getCategory } from '@/lib/site-data';
import { catalogueSearch } from '@/lib/catalogue-model';
export const Route = createFileRoute('/_site/products/$categorySlug')({
  validateSearch: catalogueSearch,
  loader: ({
    params
  }) => {
    const c = getCategory(params.categorySlug);
    if (!c) throw notFound();
    return c;
  },
  component: Outlet
});
