import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProduct } from '../commerce/store.js';
import { loadQuote, quantity, QUOTE_STORAGE_KEY } from './quote-model.js';
const Context = createContext(null);
export function QuoteProvider({
  children
}) {
  const [state, setState] = useState(() => loadQuote(typeof window === 'undefined' ? {
    getItem: () => null
  } : window.localStorage, getProduct));
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);
  const addProduct = useCallback((product, amount = 1) => {
    setState(s => {
      const exists = s.items.find(i => i.productId === product.id);
      return {
        ...s,
        items: exists ? s.items.map(i => i === exists ? {
          ...i,
          quantity: quantity(i.quantity + quantity(amount))
        } : i) : [...s.items, {
          kind: 'product',
          key: 'product:' + product.id,
          productId: product.id,
          name: product.name,
          categorySlug: product.category,
          categoryName: product.subcategory,
          quantity: quantity(amount)
        }]
      };
    });
  }, []);
  const add = useCallback((type, category) => setState(s => {
    const key = category.slug + ':' + type.id;
    return s.items.some(i => i.key === key) ? s : {
      ...s,
      items: [...s.items, {
        kind: 'requirement',
        key,
        name: type.name,
        categoryName: category.name,
        categorySlug: category.slug,
        quantity: 1
      }]
    };
  }), []);
  const remove = useCallback(key => setState(s => ({
    ...s,
    items: s.items.filter(i => i.key !== key)
  })), []);
  const setQuantity = useCallback((key, n) => setState(s => ({
    ...s,
    items: s.items.map(i => i.key === key ? {
      ...i,
      quantity: quantity(n)
    } : i)
  })), []);
  const setNotes = useCallback(notes => setState(s => ({
    ...s,
    notes: String(notes).slice(0, 5000)
  })), []);
  const clear = useCallback(() => setState({
    version: 2,
    items: [],
    notes: ''
  }), []);
  const has = useCallback(key => state.items.some(i => i.key === key || i.productId === key), [state.items]);
  const value = useMemo(() => ({
    ...state,
    addProduct,
    add,
    remove,
    setQuantity,
    setNotes,
    clear,
    has,
    open,
    setOpen,
    count: state.items.length,
    totalUnits: state.items.reduce((n, i) => n + i.quantity, 0)
  }), [state, addProduct, add, remove, setQuantity, setNotes, clear, has, open]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useQuote() {
  const value = useContext(Context);
  if (!value) throw Error('QuoteProvider is required.');
  return value;
}
