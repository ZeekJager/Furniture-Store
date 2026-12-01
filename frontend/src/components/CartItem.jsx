import { Link } from 'react-router-dom';
import { BsX } from 'react-icons/bs';
import { formatPrice, generateAmountOptions } from '../utils';
import { removeItem, editItem } from '../features/cart/cartSlice';
import { useDispatch } from 'react-redux';

const CartItem = ({ cartItem }) => {
  const dispatch = useDispatch();
  const { cartID, productID, title, price, image, amount, company, productColor } = cartItem;
  // One select per row, so each needs its own id for its label
  const amountId = `amount-${cartID}`;

  const removeItemFromTheCart = () => {
    dispatch(removeItem({ cartID }));
  };
  const handleAmount = (e) => {
    dispatch(editItem({ cartID, amount: parseInt(e.target.value) }));
  };

  return (
    <article className='flex animate-fade-up gap-5 border-b border-base-300 py-6 first:pt-0 last:border-b-0 sm:gap-8'>
      <Link to={`/products/${productID}`} className='h-28 w-24 shrink-0 overflow-hidden rounded-xl sm:h-36 sm:w-32'>
        <img src={image} alt={title} className='h-full w-full object-cover transition duration-500 hover:scale-105' />
      </Link>
      <div className='flex flex-1 flex-col gap-4 sm:flex-row sm:justify-between'>
        <div>
          <h3 className='font-display text-xl uppercase tracking-wide'>{title}</h3>
          {company && <p className='eyebrow mt-1'>{company}</p>}
          <p className='mt-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] opacity-70'>
            Colour
            <span
              className='inline-block h-4 w-4 rounded-full border border-base-300'
              style={{ backgroundColor: productColor }}
              aria-label={productColor}
            ></span>
          </p>
        </div>
        <div className='flex items-end gap-6 sm:flex-col sm:items-end sm:justify-between'>
          <p className='font-mono'>{formatPrice(price)}</p>
          <div className='flex items-center gap-3'>
            <label htmlFor={amountId} className='sr-only'>
              Amount
            </label>
            <select
              id={amountId}
              name='amount'
              className='select select-bordered select-sm rounded-xl bg-base-100 font-mono'
              value={amount}
              onChange={handleAmount}
            >
              {generateAmountOptions(amount + 5)}
            </select>
            <button
              type='button'
              className='btn btn-circle btn-ghost btn-sm'
              onClick={removeItemFromTheCart}
              aria-label={`Remove ${title}`}
            >
              <BsX className='h-5 w-5' aria-hidden='true' />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
export default CartItem;
