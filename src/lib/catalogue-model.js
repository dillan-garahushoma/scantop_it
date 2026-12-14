/** @typedef {'computers-laptops'|'servers-storage'|'networking'|'printing-scanning'|'power-protection'|'components-upgrades'|'accessories-peripherals'|'cctv-surveillance'|'software-licensing'} CategorySlug */
/** @typedef {{src:string,srcSet:string,alt:string,width:number,height:number}} ProductImage */
/** @typedef {{id:string,slug:string,category:CategorySlug,subcategory:string,manufacturer:string,model:string|null,name:string,description:string,specifications:Record<string,string>,images:ProductImage[],provenance:{sourceUrl:string,evidence:string,verification:string,issues:string[],manufacturerSource?:string},availability:'confirm-on-enquiry',historical:true}} Product */

export const CATEGORY_SLUGS = ['computers-laptops', 'servers-storage', 'networking', 'printing-scanning', 'power-protection', 'components-upgrades', 'accessories-peripherals', 'cctv-surveillance', 'software-licensing'];

/** Validate repository-managed catalogue data at load/build/test time. @param {unknown} value @returns {asserts value is Product[]} */
export function validateCatalogue(value) {
  if (!Array.isArray(value)) throw new TypeError('Catalogue must be an array.');
  const ids = new Set(),
    slugs = new Set();
  for (const p of value) {
    if (!p || typeof p !== 'object') throw new TypeError('Product must be an object.');
    for (const key of ['id', 'slug', 'category', 'subcategory', 'manufacturer', 'name', 'description']) if (typeof p[key] !== 'string' || !p[key].trim()) throw new TypeError(`Product ${key} is required.`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.id) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)) throw new TypeError('Product ID and slug must be URL-safe.');
    if (ids.has(p.id) || slugs.has(p.slug)) throw new TypeError('Duplicate product ID or slug.');
    ids.add(p.id);
    slugs.add(p.slug);
    if (!CATEGORY_SLUGS.includes(p.category)) throw new TypeError(`Unknown category: ${p.category}`);
    if (p.model !== null && typeof p.model !== 'string') throw new TypeError('Invalid model.');
    if (p.historical !== true || p.availability !== 'confirm-on-enquiry') throw new TypeError('Unapproved catalogue availability claim.');
    if (!p.specifications || Array.isArray(p.specifications) || Object.values(p.specifications).some(v => typeof v !== 'string' || !v.trim())) throw new TypeError('Invalid structured specifications.');
    if (!Array.isArray(p.images)) throw new TypeError('Images must be an array.');
    for (const i of p.images) if (!i.src?.startsWith('/assets/products/') || !i.alt || !Number.isInteger(i.width) || i.width < 1 || !Number.isInteger(i.height) || i.height < 1 || !i.srcSet) throw new TypeError('Invalid product image.');
    if (!p.provenance?.sourceUrl?.startsWith('https://') || !p.provenance.evidence || !p.provenance.verification || !Array.isArray(p.provenance.issues)) throw new TypeError('Product provenance is required.');
  }
}
export const normalise = value => String(value ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');
export const searchText = p => normalise([p.name, p.manufacturer, p.model, p.subcategory, ...Object.keys(p.specifications), ...Object.values(p.specifications)].join(' '));

/** @param {Product[]} products @param {{q?:string,category?:string,brand?:string,feature?:string,sort?:string}} filters */
export function filterProducts(products, filters = {}) {
  const terms = String(filters.q || '').replace(/(\d+(?:\.\d+)?)\s+(GB|TB|MB|GHz|MHz|Hz|Gbps|inch)\b/gi, '$1$2').trim().split(/\s+/).map(normalise).filter(Boolean);
  const result = products.filter(p => (!filters.category || p.category === filters.category) && (!filters.brand || p.manufacturer === filters.brand) && (!filters.feature || searchText(p).includes(normalise(filters.feature))) && terms.every(t => searchText(p).includes(t)));
  return filters.sort === 'name' ? result.sort((a, b) => a.name.localeCompare(b.name)) : result;
}
export function catalogueSearch(search = {}) {
  const text = k => typeof search[k] === 'string' ? search[k].trim().slice(0, 160) : undefined;
  return {
    q: text('q') || undefined,
    category: CATEGORY_SLUGS.includes(search.category) ? search.category : undefined,
    brand: text('brand') || undefined,
    feature: text('feature') || undefined,
    view: search.view === 'table' ? 'table' : undefined,
    sort: search.sort === 'name' ? 'name' : undefined
  };
}
export function specificationOptions(category) {
  if (category === 'computers-laptops') return ['27 inch', '24 inch', '100 Hz', '75 Hz'];
  if (category === 'servers-storage') return ['16 GB', '32 GB', 'ECC', '1 TB', '2 TB', '8 TB', '12 TB'];
  if (category === 'networking') return ['Wi-Fi 6', 'Wi-Fi 7', 'Gigabit', 'VPN'];
  if (category === 'components-upgrades') return ['32 GB'];
  return [];
}
