import { Link } from 'react-router-dom';
import { BsArrowRight } from 'react-icons/bs';
import ProductCard from './ProductCard';
import SectionTitle from './SectionTitle';
import { FEATURED_PRODUCTS } from '../data/featuredProducts';

const FeaturedProducts = () => {
  return (
    <section className='align-element py-24'>
      <SectionTitle eyebrow='Featured pieces' text='Discover our latest arrivals'>
        <Link to='/products' className='btn btn-outline btn-sm group gap-2'>
          Shop all
          <BsArrowRight className='transition-transform group-hover:translate-x-1' aria-hidden='true' />
        </Link>
      </SectionTitle>
      <div className='grid gap-x-6 gap-y-12 pt-12 sm:grid-cols-2 lg:grid-cols-3'>
        {FEATURED_PRODUCTS.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
};
export default FeaturedProducts;
