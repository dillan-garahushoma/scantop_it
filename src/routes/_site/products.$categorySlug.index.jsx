import { createFileRoute } from '@tanstack/react-router';
import { getCategory } from '@/lib/site-data';
import Catalogue from '@/components/products/Catalogue';
export const Route = createFileRoute('/_site/products/$categorySlug/')({
  head: ({
    params
  }) => ({
    meta: [{
      title: (getCategory(params.categorySlug)?.name || 'Equipment') + ' — Scantop IT Solutions'
    }, {
      name: 'description',
      content: getCategory(params.categorySlug)?.summary || 'Equipment supplied by quotation.'
    }]
  }),
  component: CategoryCatalogue
});

function CategoryCatalogue() {
  const { categorySlug } = Route.useParams();
  const search = Route.useSearch();
  return <Catalogue category={getCategory(categorySlug)} search={search} />;
}
