import { useEffect, useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import * as Dialog from '@radix-ui/react-dialog';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '@/lib/site-data';
import { PRODUCTS } from '@/lib/catalogue';
import { filterProducts, specificationOptions } from '@/lib/catalogue-model';
import ProductCard, { AddProduct } from './ProductCard';
export default function Catalogue({
  search,
  category
}) {
  const navigate = useNavigate();
  const [term, setTerm] = useState(search.q || '');
  const [open, setOpen] = useState(false);
  const active = category?.slug || search.category || '';
  useEffect(() => setTerm(search.q || ''), [search.q]);
  const results = filterProducts(PRODUCTS, {
    ...search,
    category: active
  });
  const brands = [...new Set(PRODUCTS.filter(p => !active || p.category === active).map(p => p.manufacturer))].sort();
  const update = patch => navigate({
    resetScroll: false,
    to: category ? '/products/$categorySlug/' : '/products',
    ...(category ? {
      params: {
        categorySlug: category.slug
      }
    } : {}),
    search: previous => ({
      ...previous,
      ...patch
    })
  });
  const scrollToRefinements = () => {
    window.requestAnimationFrame(() => {
      document.getElementById('equipment-refinements')?.scrollIntoView({
        block: 'start',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      });
    });
  };
  const selectCategory = async slug => {
    setOpen(false);
    if (category) {
      await navigate({
        to: '/products/$categorySlug/',
        params: { categorySlug: slug },
        search: { q: search.q },
        resetScroll: false
      });
    } else {
      await update({ category: slug, brand: undefined, feature: undefined });
    }
    scrollToRefinements();
  };
  const selectAllCategories = async () => {
    setOpen(false);
    await navigate({
      to: '/products',
      search: { q: search.q },
      resetScroll: false
    });
    scrollToRefinements();
  };
  const reset = () => {
    setTerm('');
    update({
      q: undefined,
      category: undefined,
      brand: undefined,
      feature: undefined
    });
  };
  return <div className="catalogue-v2"><section className="shell catalogue-opening">{category && <nav className="v2-breadcrumb" aria-label="Breadcrumb"><Link to="/products">Equipment</Link><span>/</span><span>{category.name}</span></nav>}<h1>{category ? category.name : 'Find the right equipment.'}</h1><p>{category ? category.summary : 'Search genuine models and specifications, then build a quotation list around what you need.'}</p><form className="product-search" role="search" onSubmit={e => {
        e.preventDefault();
        update({
          q: term.trim() || undefined
        });
      }}><label htmlFor="catalogue-query" className="sr-only">Search brand, model or specification</label><input id="catalogue-query" type="search" value={term} onChange={e => setTerm(e.target.value)} placeholder="Try ASUS, ST50 or 16 GB ECC" /><button className="btn-primary" type="submit"><Search size={18} aria-hidden="true" />Search</button></form></section><div className="shell product-list-layout" id="equipment-refinements"><aside className="desktop-filters" aria-label="Product filters"><Filters prefix="desktop" {...{
          active,
          category,
          update,
          onSelectCategory: selectCategory,
          onSelectAllCategories: selectAllCategories,
          search,
          brands,
          reset
        }} /></aside><section className="product-results" aria-label="Equipment results"><div className="product-toolbar"><Dialog.Root open={open} onOpenChange={setOpen}><Dialog.Trigger asChild><button className="btn-secondary filter-trigger"><SlidersHorizontal size={18} aria-hidden="true" />Filters</button></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="v2-overlay" /><Dialog.Content className="v2-drawer" aria-describedby={undefined}><div className="v2-dialog-heading"><Dialog.Title>Filter equipment</Dialog.Title><Dialog.Close className="icon-control" aria-label="Close filters"><X size={20} /></Dialog.Close></div><Filters prefix="mobile" {...{
                  active,
                  category,
                  update,
                  onSelectCategory: selectCategory,
                  onSelectAllCategories: selectAllCategories,
                  search,
                  brands,
                  reset
                }} /><Dialog.Close className="btn-primary">Show results</Dialog.Close></Dialog.Content></Dialog.Portal></Dialog.Root><div className="view-switch" role="group" aria-label="Result layout"><button type="button" aria-pressed={search.view !== 'table'} onClick={() => update({
              view: undefined
            })}>Cards</button><button type="button" aria-pressed={search.view === 'table'} onClick={() => update({
              view: 'table'
            })}>Table</button></div><label className="sort-control">Sort<select value={search.sort || ''} onChange={e => update({
              sort: e.target.value || undefined
            })}><option value="">Catalogue order</option><option value="name">Name A–Z</option></select></label><p role="status" aria-live="polite">{results.length} {results.length === 1 ? 'listing' : 'listings'}{search.q ? ' matching “' + search.q + '”' : ''}</p></div><div className="applied-filters">{['brand', 'feature'].filter(k => search[k]).map(k => <button type="button" key={k} onClick={() => update({
            [k]: undefined
          })} aria-label={'Remove ' + search[k] + ' filter'}>{search[k]}<X size={14} aria-hidden="true" /></button>)}</div>{results.length === 0 ? <div className="catalogue-empty"><h2>{search.q || search.brand || search.feature ? 'No matching equipment.' : 'Tell us what you need.'}</h2><p>{category && !PRODUCTS.some(p => p.category === category.slug) ? 'Detailed product records are being confirmed for this category. Send the model, quantity or intended use and discuss suitable equipment.' : 'Try a different model or remove a filter. You can also ask Scantop to source a specific requirement.'}</p><div className="v2-actions"><button type="button" className="btn-secondary" onClick={reset}>Reset filters</button><Link className="btn-primary" to="/enquiry" search={{
              intent: 'quotation',
              category: active || undefined
            }}>Discuss this requirement</Link></div></div> : search.view === 'table' ? <div className="product-table-region" tabIndex={0} role="region" aria-label="Equipment specification table; scroll horizontally"><table className="product-table-v2"><caption className="sr-only">Historical equipment listings</caption><thead><tr><th scope="col">Equipment</th><th scope="col">Key specification</th><th scope="col">Quotation</th></tr></thead><tbody>{results.map(p => <tr key={p.id}><td><Link to="/products/$categorySlug/$productSlug" params={{
                    categorySlug: p.category,
                    productSlug: p.slug
                  }}>{p.name}</Link><span>{p.manufacturer}{p.model ? ' · ' + p.model : ''}</span></td><td>{p.description}</td><td><AddProduct product={p} /></td></tr>)}</tbody></table></div> : <div className="product-grid-v2">{results.map(p => <ProductCard key={p.id} product={p} />)}</div>}<p className="catalogue-evidence-note">Historical catalogue records. Current configuration, availability and price are confirmed by quotation.</p></section></div>{category && <section className="shell category-guidance"><div><h2>Start with your requirements.</h2><p>Quantity, intended use, compatibility and location help us prepare a useful quotation.</p></div><Link to="/enquiry" search={{
        intent: 'quotation',
        category: category.slug
      }} className="btn-secondary">Discuss {category.name.toLowerCase()}</Link></section>}</div>;
}
function Filters({
  prefix,
  active,
  update,
  onSelectCategory,
  onSelectAllCategories,
  search,
  brands,
  reset
}) {
  return <div className="product-filters"><h2>Refine equipment</h2><fieldset><legend>Category</legend><label><input type="radio" name={prefix + '-category'} checked={!active} onChange={onSelectAllCategories} />All equipment</label>{PRODUCT_CATEGORIES.map(c => <label key={c.slug}><input type="radio" name={prefix + '-category'} checked={active === c.slug} onChange={() => onSelectCategory(c.slug)} />{c.name}</label>)}</fieldset><label className="filter-select" htmlFor={prefix + '-brand'}>Manufacturer<select id={prefix + '-brand'} value={search.brand || ''} onChange={e => update({
        brand: e.target.value || undefined
      })}><option value="">All manufacturers</option>{brands.map(b => <option key={b}>{b}</option>)}</select></label>{specificationOptions(active).length > 0 && <label className="filter-select" htmlFor={prefix + '-feature'}>Specification<select id={prefix + '-feature'} value={search.feature || ''} onChange={e => update({
        feature: e.target.value || undefined
      })}><option value="">Any specification</option>{specificationOptions(active).map(s => <option key={s}>{s}</option>)}</select></label>}<button className="plain-action" type="button" onClick={reset}>Reset search and filters</button></div>;
}
