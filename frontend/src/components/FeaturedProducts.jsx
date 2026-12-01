import { Link } from 'react-router-dom';
import { BsArrowRight } from 'react-icons/bs';
import ProductsGrid from './ProductsGrid';
import SectionTitle from './SectionTitle';

const FeaturedProducts = () => {
  return (
    <section className='align-element py-24'>
      <SectionTitle eyebrow='Featured pieces' text='Discover our latest arrivals'>
        <Link to='/products' className='btn btn-outline btn-sm group gap-2'>
          Shop all
          <BsArrowRight className='transition-transform group-hover:translate-x-1' aria-hidden='true' />
        </Link>
      </SectionTitle>
      <ProductsGrid />
    </section>
  );
};
export default FeaturedProducts;
