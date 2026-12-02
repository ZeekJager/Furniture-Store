import { useEffect } from 'react';

export { customFetch } from '../api/client';

// Sets the browser tab title, e.g. "Cart · Deluxe Store"
export const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} · Deluxe Store` : 'Deluxe Store';
  }, [title]);
};

// Prices are stored in Ethiopian birr by the API
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'ETB',
  }).format(price);
};

export const generateAmountOptions = (number) => {
  return Array.from({ length: number }, (_, index) => {
    const amount = index + 1;

    return (
      <option key={amount} value={amount}>
        {amount}
      </option>
    );
  });
};
