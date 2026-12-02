import { FeaturedProducts, Hero, Marquee, Promises, Showcase } from '../components';
import { featuredProductsQuery } from '../api/products';
import { usePageTitle } from '../utils';

export const loader = (queryClient) => async () => {
  const products = await queryClient.ensureQueryData(featuredProductsQuery);
  return { products };
};

const ROOMS = ['Living room', 'Bedroom', 'Dining', 'Office', 'Café & bar', 'Mattresses', 'Kitchen cabinets'];

const Landing = () => {
  usePageTitle();
  return (
    <>
      <Hero />
      <Marquee items={ROOMS} />
      <FeaturedProducts />
      <Showcase />
      <Promises />
    </>
  );
};
export default Landing;
