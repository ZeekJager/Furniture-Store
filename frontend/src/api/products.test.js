import { describe, expect, it } from 'vitest';
import { MAX_PRICE, PAGE_SIZE, productsQuery } from './products';

// The query key holds the API params built from the URL's search params
const apiParams = (urlParams) => productsQuery(urlParams).queryKey[1];

describe('productsQuery: URL params to API params', () => {
  it('uses A-Z, page 0 and the page size when nothing is set', () => {
    expect(apiParams({})).toEqual({
      keyword: undefined,
      category: undefined,
      brand: undefined,
      maxPrice: undefined,
      freeShipping: undefined,
      pageNumber: 0,
      pageSize: PAGE_SIZE,
      sortBy: 'productName',
      sortOrder: 'asc',
    });
  });

  it.each([
    ['a-z', 'productName', 'asc'],
    ['z-a', 'productName', 'desc'],
    ['high', 'specialPrice', 'desc'],
    ['low', 'specialPrice', 'asc'],
    ['not-a-real-order', 'productName', 'asc'],
  ])('maps order=%s to sortBy=%s, sortOrder=%s', (order, sortBy, sortOrder) => {
    expect(apiParams({ order })).toMatchObject({ sortBy, sortOrder });
  });

  it("drops 'all' for category and company", () => {
    expect(apiParams({ category: 'all', company: 'all' })).toMatchObject({ category: undefined, brand: undefined });
    expect(apiParams({ category: 'Sofas', company: 'Deluxe Home' })).toMatchObject({ category: 'Sofas', brand: 'Deluxe Home' });
  });

  it('turns the 1-based URL page into a 0-based API page, never below 0', () => {
    expect(apiParams({ page: '3' }).pageNumber).toBe(2);
    expect(apiParams({ page: '0' }).pageNumber).toBe(0);
    expect(apiParams({ page: 'abc' }).pageNumber).toBe(0);
  });

  it('only sends maxPrice when it is below the slider maximum', () => {
    expect(apiParams({ price: '50000' }).maxPrice).toBe(50000);
    expect(apiParams({ price: String(MAX_PRICE) }).maxPrice).toBeUndefined();
  });

  it('sends freeShipping only when the checkbox is on, and the search keyword', () => {
    expect(apiParams({ shipping: 'on', search: 'sofa' })).toMatchObject({ freeShipping: true, keyword: 'sofa' });
    expect(apiParams({ shipping: undefined, search: '' })).toMatchObject({ freeShipping: undefined, keyword: undefined });
  });

  it('gives different sort orders different cache keys', () => {
    expect(productsQuery({ order: 'high' }).queryKey).not.toEqual(productsQuery({ order: 'low' }).queryKey);
  });
});
