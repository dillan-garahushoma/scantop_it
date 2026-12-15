import { createFileRoute } from '@tanstack/react-router';
import Catalogue from '@/components/products/Catalogue';
import { catalogueSearch } from '@/lib/catalogue-model';
export const Route = createFileRoute('/_site/products/')({
  validateSearch: catalogueSearch,
  head: () => ({
    meta: [{
      title: 'Equipment catalogue — Scantop IT Solutions'
    }, {
      name: 'description',
      content: 'Browse historical equipment models, compare specifications and prepare a quotation request with Scantop in Harare.'
    }]
  }),
  component: ProductsCatalogue
});

function ProductsCatalogue() {
  const search = Route.useSearch();
  return <Catalogue search={search} />;
}
