import { Link } from 'react-router-dom';
import { BsArrowUpRight } from 'react-icons/bs';
import { formatPrice } from '../utils';
import Reveal from './Reveal';

const ProductCard = ({ product, index = 0 }) => {
  const { id, title, price, originalPrice, discount, image, company, href } = product;
  return (
    // Stagger cards in each row of three as they scroll in
    <Reveal delay={(index % 3) * 90}>
      <Link to={href ?? `/products/${id}`} className='group block'>
        <div className='relative aspect-[4/5] overflow-hidden rounded-box bg-base-200'>
          <img
            src={image}
            alt={title}
            loading='lazy'
            className='h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105'
          />
          {discount > 0 && (
            <span className='badge badge-accent absolute left-4 top-4 font-mono text-[11px]'>-{discount}%</span>
          )}
          <span className='absolute bottom-4 right-4 grid h-11 w-11 translate-y-3 place-items-center rounded-full bg-base-100 text-base-content opacity-0 shadow-lg transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100'>
            <BsArrowUpRight aria-hidden='true' />
          </span>
        </div>
        <div className='mt-4 flex items-start justify-between gap-4'>
          <div>
            <h3 className='font-display text-lg uppercase tracking-wide'>{title}</h3>
            {company && <p className='eyebrow mt-1'>{company}</p>}
          </div>
          <div className='text-right font-mono text-sm'>
            <p>{formatPrice(price)}</p>
            {discount > 0 && (
              <p className='text-xs'>
                <del className='opacity-70'>
                  <span className='sr-only'>Original price: </span>
                  {formatPrice(originalPrice)}
                </del>
              </p>
            )}
          </div>
        </div>
      </Link>
    </Reveal>
  );
};
export default ProductCard;
