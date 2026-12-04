import { FeaturedProducts, Hero, Marquee, Promises, Showcase } from '../components';
import { usePageTitle } from '../utils';

// The home page is fully static (images and featured pieces are bundled),
// so it renders without waiting on the API.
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
