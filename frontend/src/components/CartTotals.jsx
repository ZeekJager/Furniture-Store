import { useSelector } from 'react-redux';
import { formatPrice } from '../utils';

const CartTotals = () => {
  const { cartTotal, shipping, tax, orderTotal } = useSelector((state) => state.cartState);

  const rows = [
    ['Subtotal', cartTotal],
    ['Shipping', shipping],
    ['VAT (15%)', tax],
  ];

  return (
    <div className='rounded-box bg-base-200 p-6 sm:p-8'>
      <p className='eyebrow'>Order summary</p>
      <dl className='mt-6 space-y-3 text-sm'>
        {rows.map(([label, value]) => (
          <div key={label} className='flex justify-between border-b border-base-300 pb-3'>
            <dt className='opacity-75'>{label}</dt>
            <dd className='font-mono'>{formatPrice(value)}</dd>
          </div>
        ))}
        <div className='flex items-baseline justify-between pt-3'>
          <dt className='font-display text-xl uppercase tracking-wide'>Order total</dt>
          <dd className='font-mono text-lg'>{formatPrice(orderTotal)}</dd>
        </div>
      </dl>
    </div>
  );
};
export default CartTotals;
