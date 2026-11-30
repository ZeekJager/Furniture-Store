import { Form, redirect } from 'react-router-dom';
import FormInput from './FormInput';
import SubmitBtn from './SubmitBtn';
import { toast } from 'react-toastify';
import { clearCart } from '../features/cart/cartSlice';
import { logoutUser } from '../features/user/userSlice';
import { placeOrder } from '../api/orders';
import { getErrorMessage, isAuthError } from '../api/adapters';

export const action =
  (store, queryClient) =>
  async ({ request }) => {
    const formData = await request.formData();
    const address = Object.fromEntries(formData);
    const { cartItems } = store.getState().cartState;

    try {
      await placeOrder({ cartItems, address });
      queryClient.removeQueries(['orders']);
      // Stock levels changed, so cached product data is stale
      queryClient.invalidateQueries(['products']);
      queryClient.invalidateQueries(['singleProduct']);
      store.dispatch(clearCart());
      toast.success('order placed successfully');
      return redirect('/orders');
    } catch (error) {
      if (isAuthError(error)) {
        store.dispatch(logoutUser());
        toast.warn('Your session has expired. Please log in again.');
        return redirect('/login');
      }
      toast.error(getErrorMessage(error, 'there was an error placing your order'));
      return null;
    }
  };

const CheckoutForm = () => {
  return (
    <Form method='POST' className='flex flex-col gap-y-4'>
      <h4 className='font-medium text-xl capitalize'>shipping information</h4>
      <FormInput label='street' name='street' type='text' required minLength={5} autoComplete='address-line1' />
      <FormInput label='building / apartment' name='buildingName' type='text' required minLength={5} autoComplete='address-line2' />
      <div className='grid gap-4 sm:grid-cols-2'>
        <FormInput label='city' name='city' type='text' defaultValue='Addis Ababa' required minLength={4} autoComplete='address-level2' />
        <FormInput label='region' name='state' type='text' defaultValue='Addis Ababa' required minLength={2} autoComplete='address-level1' />
        <FormInput label='country' name='country' type='text' defaultValue='Ethiopia' required minLength={2} autoComplete='country-name' />
        <FormInput label='postal code' name='pincode' type='text' required minLength={4} autoComplete='postal-code' />
      </div>
      <p className='text-sm opacity-70'>Payment: cash on delivery</p>
      <div className='mt-4'>
        <SubmitBtn text='place your order' />
      </div>
    </Form>
  );
};
export default CheckoutForm;
