import { redirect, useLoaderData } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  OrdersList,
  ComplexPaginationContainer,
  SectionTitle,
  EmptyState,
} from '../components';
import { ORDERS_PAGE_SIZE, ordersQuery } from '../api/orders';
import { getErrorMessage, isAuthError } from '../api/adapters';
import { logoutUser } from '../features/user/userSlice';
import { usePageTitle } from '../utils';

export const loader =
  (store, queryClient) =>
  async ({ request }) => {
    const user = store.getState().userState.user;

    if (!user) {
      toast.warn('You must be logged in to view orders');
      return redirect('/login');
    }
    const page = Number(new URL(request.url).searchParams.get('page')) || 1;

    try {
      // The API returns all of a user's orders (newest first); paginate here
      const allOrders = await queryClient.ensureQueryData(ordersQuery(user.username));
      const start = (page - 1) * ORDERS_PAGE_SIZE;
      return {
        orders: allOrders.slice(start, start + ORDERS_PAGE_SIZE),
        meta: {
          pagination: {
            page,
            pageCount: Math.ceil(allOrders.length / ORDERS_PAGE_SIZE),
            total: allOrders.length,
          },
        },
      };
    } catch (error) {
      if (isAuthError(error)) {
        store.dispatch(logoutUser());
        toast.warn('Your session has expired. Please log in again.');
        return redirect('/login');
      }
      toast.error(getErrorMessage(error, 'there was an error loading your orders'));
      return { orders: [], meta: { pagination: { page: 1, pageCount: 0, total: 0 } } };
    }
  };

const Orders = () => {
  usePageTitle('Orders');
  const { meta } = useLoaderData();
  if (meta.pagination.total < 1) {
    return (
      <EmptyState
        lines={['No orders', 'yet']}
        text='When you place an order it will show up here with its status.'
      />
    );
  }
  return (
    <>
      <SectionTitle as='h1' eyebrow={`${meta.pagination.total} in total`} text='Your orders' />
      <OrdersList />
      <ComplexPaginationContainer />
    </>
  );
};
export default Orders;
