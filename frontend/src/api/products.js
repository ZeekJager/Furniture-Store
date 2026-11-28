import { customFetch } from './client';
import { toPageMeta, toProduct } from './adapters';

export const PAGE_SIZE = 9;
export const MAX_PRICE = 200000;

const SORT_OPTIONS = {
  'a-z': ['productName', 'asc'],
  'z-a': ['productName', 'desc'],
  high: ['specialPrice', 'desc'],
  low: ['specialPrice', 'asc'],
};

// URL search params (written by the filter form) -> Spring Boot query params
const toApiParams = ({ search, category, company, order, price, shipping, page }) => {
  const [sortBy, sortOrder] = SORT_OPTIONS[order] ?? SORT_OPTIONS['a-z'];
  return {
    keyword: search || undefined,
    category: category && category !== 'all' ? category : undefined,
    brand: company && company !== 'all' ? company : undefined,
    maxPrice: price && Number(price) < MAX_PRICE ? Number(price) : undefined,
    freeShipping: shipping === 'on' ? true : undefined,
    pageNumber: Math.max(Number(page) || 1, 1) - 1,
    pageSize: PAGE_SIZE,
    sortBy,
    sortOrder,
  };
};

// The query key is the normalized API params, so every distinct filter
// combination gets its own cache entry (including sort order).
export const productsQuery = (params) => {
  const apiParams = toApiParams(params);
  return {
    queryKey: ['products', apiParams],
    queryFn: async () => {
      const { data } = await customFetch('/public/products', { params: apiParams });
      return { products: data.content.map(toProduct), meta: toPageMeta(data) };
    },
  };
};

export const featuredProductsQuery = {
  queryKey: ['featuredProducts'],
  queryFn: async () => {
    const { data } = await customFetch('/public/products', {
      params: { featured: true, pageSize: 6, sortBy: 'specialPrice', sortOrder: 'desc' },
    });
    return data.content.map(toProduct);
  },
};

export const productQuery = (id) => ({
  queryKey: ['singleProduct', id],
  queryFn: async () => {
    const { data } = await customFetch(`/public/products/${id}`);
    return toProduct(data);
  },
});

export const filterOptionsQuery = {
  queryKey: ['filterOptions'],
  queryFn: async () => {
    const [categories, brands] = await Promise.all([
      customFetch('/public/categories', { params: { pageSize: 100 } }),
      customFetch('/public/products/brands'),
    ]);
    return {
      categories: ['all', ...categories.data.content.map((c) => c.categoryName)],
      companies: ['all', ...brands.data],
    };
  },
};
