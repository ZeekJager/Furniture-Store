import { describe, expect, it, vi } from 'vitest';
import cartReducer, { addItem, clearCart, editItem, removeItem, SHIPPING_FEE, VAT_RATE } from './cartSlice';

// The reducer shows toasts; they aren't what these tests check
vi.mock('react-toastify', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

const emptyCart = {
  cartItems: [],
  numItemsInCart: 0,
  cartTotal: 0,
  shipping: SHIPPING_FEE,
  tax: 0,
  orderTotal: 0,
};

const sofa = { cartID: '1#ffffff', productID: 1, price: 10000, amount: 2 };
const lamp = { cartID: '7#000000', productID: 7, price: 1500, amount: 1 };

const add = (state, product) => cartReducer(state, addItem({ product }));

describe('cartSlice', () => {
  it('adds an item and calculates subtotal, VAT and order total', () => {
    const state = add(emptyCart, sofa);

    expect(state.cartItems).toHaveLength(1);
    expect(state.numItemsInCart).toBe(2);
    expect(state.cartTotal).toBe(20000);
    expect(state.tax).toBeCloseTo(20000 * VAT_RATE);
    expect(state.orderTotal).toBeCloseTo(20000 + SHIPPING_FEE + 20000 * VAT_RATE);
  });

  it('uses 500 ETB shipping and 15% VAT, matching the API', () => {
    expect(SHIPPING_FEE).toBe(500);
    expect(VAT_RATE).toBe(0.15);
  });

  it('adds to the existing line when the same product and colour is added again', () => {
    let state = add(emptyCart, sofa);
    state = add(state, { ...sofa, amount: 1 });

    expect(state.cartItems).toHaveLength(1);
    expect(state.cartItems[0].amount).toBe(3);
    expect(state.numItemsInCart).toBe(3);
    expect(state.cartTotal).toBe(30000);
  });

  it('keeps different colours of the same product as separate lines', () => {
    let state = add(emptyCart, sofa);
    state = add(state, { ...sofa, cartID: '1#000000', amount: 1 });

    expect(state.cartItems).toHaveLength(2);
    expect(state.numItemsInCart).toBe(3);
  });

  it('edits an amount and recalculates the totals', () => {
    let state = add(add(emptyCart, sofa), lamp);
    state = cartReducer(state, editItem({ cartID: sofa.cartID, amount: 5 }));

    expect(state.numItemsInCart).toBe(6);
    expect(state.cartTotal).toBe(5 * 10000 + 1500);
    expect(state.orderTotal).toBeCloseTo(51500 + SHIPPING_FEE + 51500 * VAT_RATE);
  });

  it('removes an item and recalculates the totals', () => {
    let state = add(add(emptyCart, sofa), lamp);
    state = cartReducer(state, removeItem({ cartID: sofa.cartID }));

    expect(state.cartItems.map((i) => i.cartID)).toEqual([lamp.cartID]);
    expect(state.numItemsInCart).toBe(1);
    expect(state.cartTotal).toBe(1500);
    expect(state.tax).toBeCloseTo(1500 * VAT_RATE);
  });

  it('clears the cart', () => {
    const state = cartReducer(add(emptyCart, sofa), clearCart());
    expect(state).toEqual(emptyCart);
  });

  it('saves the cart to localStorage so it survives a reload', () => {
    add(emptyCart, sofa);
    const saved = JSON.parse(localStorage.getItem('deluxe-cart'));
    expect(saved.cartItems).toHaveLength(1);
    expect(saved.cartTotal).toBe(20000);
  });
});
