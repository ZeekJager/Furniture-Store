import { customFetch } from './client';
import { toOrder } from './adapters';

export const ORDERS_PAGE_SIZE = 10;

export const ordersQuery = (username) => ({
  queryKey: ['orders', username],
  queryFn: async () => {
    const { data } = await customFetch('/orders/user');
    return data.map(toOrder);
  },
});

// The browser owns the cart while shopping. At checkout we:
// 1. replace the server cart with it, 2. save the shipping address, 3. place the order.
export const placeOrder = async ({ cartItems, address }) => {
  await customFetch.put(
    '/carts/sync',
    cartItems.map(({ productID, amount }) => ({ productId: productID, quantity: amount }))
  );
  const { data: savedAddress } = await customFetch.post('/addresses', address);
  const { data: order } = await customFetch.post('/order/users/payments/CashOnDelivery', {
    addressId: savedAddress.addressId,
    pgName: 'Cash on Delivery',
    pgStatus: 'PENDING',
    pgResponseMessage: 'Payment collected on delivery',
  });
  return toOrder(order);
};
