import { useSelector } from 'react-redux';
import { CartItemsList, SectionTitle, CartTotals, EmptyState } from '../components';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../utils';

const Cart = () => {
  usePageTitle('Cart');
  const user = useSelector((state) => state.userState.user);
  const numItemsInCart = useSelector((state) => state.cartState.numItemsInCart);

  if (numItemsInCart === 0) {
    return (
      <EmptyState
        lines={['Your cart', 'is empty']}
        text='Find a sofa, a bed or a desk you love and it will wait for you here.'
      />
    );
  }

  return (
    <>
      <SectionTitle as='h1' eyebrow={`${numItemsInCart} item${numItemsInCart === 1 ? '' : 's'}`} text='Shopping cart' />
      <div className='mt-10 grid gap-10 lg:grid-cols-12'>
        <div className='lg:col-span-8'>
          <CartItemsList />
        </div>
        <div className='lg:col-span-4'>
          <div className='lg:sticky lg:top-28'>
            <CartTotals />
            <Link to={user ? '/checkout' : '/login'} className='btn btn-primary btn-block mt-6'>
              {user ? 'Proceed to checkout' : 'Log in to check out'}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
export default Cart;
