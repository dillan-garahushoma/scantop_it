import { catalogueData } from '../data/catalogue-data.js';
import { validateCatalogue } from './catalogue-model.js';
validateCatalogue(catalogueData);
export const PRODUCTS = catalogueData;
const byId = new Map(PRODUCTS.map(p => [p.id, p]));
const bySlug = new Map(PRODUCTS.map(p => [p.slug, p]));
export const getProduct = id => byId.get(id);
export const getProductBySlug = slug => bySlug.get(slug);
export const productsForCategory = category => PRODUCTS.filter(p => p.category === category);
