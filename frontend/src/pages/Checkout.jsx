import { useSelector } from 'react-redux';
import { CheckoutForm, SectionTitle, CartTotals, EmptyState } from '../components';
import { toast } from 'react-toastify';
import { redirect } from 'react-router-dom';
import { usePageTitle } from '../utils';

export const loader = (store) => () => {
  const user = store.getState().userState.user;

  if (!user) {
    toast.warn('You must be logged in to checkout');
    return redirect('/login');
  }
  return null;
};

const Checkout = () => {
  usePageTitle('Checkout');
  const cartTotal = useSelector((state) => state.cartState.cartTotal);
  if (cartTotal === 0) {
    return <EmptyState lines={['Nothing to', 'check out']} text='Your cart is empty.' />;
  }
  return (
    <>
      <SectionTitle as='h1' eyebrow='Almost there' text='Place your order' />
      <div className='mt-10 grid items-start gap-10 lg:grid-cols-12'>
        <div className='rounded-box border border-base-300 p-6 sm:p-8 lg:col-span-7'>
          <CheckoutForm />
        </div>
        <div className='lg:sticky lg:top-28 lg:col-span-5'>
          <CartTotals />
        </div>
      </div>
    </>
  );
};
export default Checkout;
