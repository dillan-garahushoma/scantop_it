export const QUOTE_STORAGE_KEY = 'scantop-quote-v2';
export const LEGACY_QUOTE_STORAGE_KEY = 'scantop-quote-v1';
export const quantity = value => Number.isFinite(Number(value)) ? Math.min(999, Math.max(1, Math.floor(Number(value)))) : 1;
const text = (v, max = 200) => typeof v === 'string' ? v.trim().slice(0, max) : '';
export function migrateQuote(raw, lookup) {
  const items = [];
  for (const old of (Array.isArray(raw?.items) ? raw.items : []).slice(0, 100)) {
    if (!old || typeof old !== 'object') continue;
    const productId = text(old.productId),
      product = productId ? lookup(productId) : undefined;
    const item = product ? {
      kind: 'product',
      key: 'product:' + product.id,
      productId: product.id,
      name: product.name,
      categorySlug: product.category,
      categoryName: text(old.categoryName) || product.subcategory,
      quantity: quantity(old.quantity)
    } : {
      kind: 'requirement',
      key: text(old.key) || 'unresolved:' + (productId || items.length),
      name: text(old.name) || (productId ? 'Previously selected equipment' : 'Equipment requirement'),
      categorySlug: text(old.categorySlug),
      categoryName: text(old.categoryName) || 'Specification to confirm',
      quantity: quantity(old.quantity),
      ...(productId ? {
        unresolvedProductId: productId
      } : {})
    };
    const duplicate = items.find(i => i.key === item.key);
    if (duplicate) duplicate.quantity = quantity(duplicate.quantity + item.quantity);else items.push(item);
  }
  return {
    version: 2,
    items,
    notes: text(raw?.notes, 5000)
  };
}
export function loadQuote(storage, lookup) {
  try {
    const v2 = storage.getItem(QUOTE_STORAGE_KEY);
    if (v2) {
      try {
        return migrateQuote(JSON.parse(v2), lookup);
      } catch {}
    }
    const v1 = storage.getItem(LEGACY_QUOTE_STORAGE_KEY);
    return migrateQuote(v1 ? JSON.parse(v1) : {}, lookup);
  } catch {
    return {
      version: 2,
      items: [],
      notes: ''
    };
  }
}
export function quotePayload(items, lookup) {
  return migrateQuote({
    items
  }, lookup).items.map(i => i.kind === 'product' ? {
    kind: 'product',
    productId: i.productId,
    name: i.name,
    quantity: i.quantity
  } : {
    kind: 'requirement',
    name: i.name,
    categorySlug: i.categorySlug,
    quantity: i.quantity,
    ...(i.unresolvedProductId ? {
      unresolvedProductId: i.unresolvedProductId
    } : {})
  });
}
