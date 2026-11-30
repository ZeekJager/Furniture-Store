import { Filters, PaginationContainer, ProductsContainer } from '../components';
import { filterOptionsQuery, productsQuery } from '../api/products';

export const loader =
  (queryClient) =>
  async ({ request }) => {
    const params = Object.fromEntries([
      ...new URL(request.url).searchParams.entries(),
    ]);

    // Fetch the page of products and the filter menus in parallel
    const [{ products, meta }, filterOptions] = await Promise.all([
      queryClient.ensureQueryData(productsQuery(params)),
      queryClient.ensureQueryData(filterOptionsQuery),
    ]);
    return { products, meta: { ...meta, ...filterOptions }, params };
  };

const Products = () => {
  return (
    <>
      <Filters />
      <ProductsContainer />
      <PaginationContainer />
    </>
  );
};
export default Products;
