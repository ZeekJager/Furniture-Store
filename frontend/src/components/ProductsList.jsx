import { Link, useLoaderData } from 'react-router-dom';
import { BsArrowRight } from 'react-icons/bs';
import { formatPrice } from '../utils';
import Reveal from './Reveal';

const ProductsList = () => {
  const { products } = useLoaderData();

  return (
    <div className='mt-10 divide-y divide-base-300'>
      {products.map((product, index) => {
        const { title, price, image, company } = product;
        return (
          <Reveal key={product.id} delay={Math.min(index, 5) * 60}>
            <Link
              to={`/products/${product.id}`}
              className='group flex items-center gap-6 py-6 transition-colors duration-300 hover:bg-base-200 sm:gap-10 sm:px-4'
            >
              <div className='h-24 w-24 shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-28'>
                <img
                  src={image}
                  alt={title}
                  loading='lazy'
                  className='h-full w-full object-cover transition duration-500 group-hover:scale-110'
                />
              </div>
              <div className='flex-1'>
                <h3 className='font-display text-xl uppercase tracking-wide sm:text-2xl'>{title}</h3>
                {company && <p className='eyebrow mt-1'>{company}</p>}
              </div>
              <p className='font-mono text-sm sm:text-base'>{formatPrice(price)}</p>
              <BsArrowRight
                className='hidden h-5 w-5 -translate-x-2 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block'
                aria-hidden='true'
              />
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
};
export default ProductsList;
