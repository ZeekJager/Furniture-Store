import { describe, expect, it } from 'vitest';
import { getErrorMessage, isAuthError, toOrder, toPageMeta, toProduct } from './adapters';

const productDto = {
  productId: 3,
  productName: 'Velvet Sofa',
  description: 'Three-seater',
  image: 'http://localhost:8080/images/sofa.jpg',
  price: 50000,
  specialPrice: 42500,
  discount: 15,
  brand: 'Deluxe Home',
  colors: ['#1f2937', '#b45309'],
  featured: true,
  freeShipping: false,
  quantity: 12,
};

describe('toProduct', () => {
  it('maps Spring field names to the names components use', () => {
    expect(toProduct(productDto)).toEqual({
      id: 3,
      title: 'Velvet Sofa',
      description: 'Three-seater',
      image: 'http://localhost:8080/images/sofa.jpg',
      price: 42500,
      originalPrice: 50000,
      discount: 15,
      company: 'Deluxe Home',
      colors: ['#1f2937', '#b45309'],
      featured: true,
      freeShipping: false,
      stock: 12,
    });
  });

  it('falls back to one default colour and an empty brand', () => {
    const product = toProduct({ ...productDto, colors: [], brand: null });
    expect(product.colors).toEqual(['#1f2937']);
    expect(product.company).toBe('');
  });
});

describe('toPageMeta', () => {
  it('turns a 0-based Spring page into a 1-based UI page', () => {
    expect(toPageMeta({ pageNumber: 0, totalPages: 3, pageSize: 9, totalElements: 21 })).toEqual({
      pagination: { page: 1, pageCount: 3, pageSize: 9, total: 21 },
    });
  });
});

describe('toOrder', () => {
  it('sums item quantities and reads the payment method', () => {
    const order = toOrder({
      orderId: 9,
      orderDate: '2026-11-30',
      orderStatus: 'Order Accepted !',
      totalAmount: 51215,
      payment: { paymentMethod: 'CashOnDelivery' },
      orderItems: [{ quantity: 2 }, { quantity: 1 }],
    });
    expect(order).toEqual({
      id: 9,
      date: '2026-11-30',
      status: 'Order Accepted !',
      total: 51215,
      paymentMethod: 'CashOnDelivery',
      numItems: 3,
    });
  });

  it('handles an order with no items or payment', () => {
    expect(toOrder({ orderId: 1 })).toMatchObject({ numItems: 0, paymentMethod: '' });
  });
});

describe('isAuthError', () => {
  it('is true only for 401 and 403', () => {
    expect(isAuthError({ response: { status: 401 } })).toBe(true);
    expect(isAuthError({ response: { status: 403 } })).toBe(true);
    expect(isAuthError({ response: { status: 400 } })).toBe(false);
    expect(isAuthError({ response: { status: 500 } })).toBe(false);
    expect(isAuthError(new Error('Network Error'))).toBe(false);
  });
});

describe('getErrorMessage', () => {
  it('explains that the API is unreachable when there is no response', () => {
    expect(getErrorMessage(new Error('Network Error'))).toMatch(/can't reach the deluxe api/i);
  });

  it('uses a plain string body', () => {
    expect(getErrorMessage({ response: { data: 'Only 2 of Velvet Sofa left in stock.' } }))
      .toBe('Only 2 of Velvet Sofa left in stock.');
  });

  it('uses the message field of an error object', () => {
    expect(getErrorMessage({ response: { data: { message: 'Your cart is empty' } } }))
      .toBe('Your cart is empty');
  });

  it('uses the first field message from a validation error map', () => {
    expect(getErrorMessage({ response: { data: { street: 'Street name must be at least 5 characters' } } }))
      .toBe('Street name must be at least 5 characters');
  });

  it('falls back when the body has nothing readable', () => {
    expect(getErrorMessage({ response: { data: {} } }, 'Checkout failed')).toBe('Checkout failed');
  });
});
