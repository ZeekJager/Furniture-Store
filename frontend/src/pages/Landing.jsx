import { FeaturedProducts, Hero } from '../components';
import { featuredProductsQuery } from '../api/products';

export const loader = (queryClient) => async () => {
  const products = await queryClient.ensureQueryData(featuredProductsQuery);
  return { products };
};

const Landing = () => {
  return (
    <>
      <Hero />
      <FeaturedProducts />
    </>
  );
};
export default Landing;
