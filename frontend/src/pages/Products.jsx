import { Filters, PaginationContainer, ProductsContainer, SectionTitle } from '../components';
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
      <SectionTitle eyebrow='The collection' text='Shop every room' />
      <div className='mt-10'>
        <Filters />
      </div>
      <ProductsContainer />
      <PaginationContainer />
    </>
  );
};
export default Products;
