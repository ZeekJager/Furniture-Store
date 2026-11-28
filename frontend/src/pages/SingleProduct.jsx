import { useLoaderData } from "react-router-dom";
import { formatPrice, generateAmountOptions } from "../utils";
import { productQuery } from "../api/products";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../features/cart/cartSlice";

export const loader =
  (queryClient) =>
  async ({ params }) => {
    const product = await queryClient.ensureQueryData(productQuery(params.id));
    return { product };
  };

const SingleProduct = () => {
  const { product } = useLoaderData();
  const {
    image,
    title,
    price,
    originalPrice,
    discount,
    description,
    colors,
    company,
    freeShipping,
    stock,
  } = product;
  const [productColor, setProductColor] = useState(colors[0]);
  const [amount, setAmount] = useState(1);

  const handleAmount = (e) => {
    setAmount(parseInt(e.target.value));
  };

  const cartProduct = {
    cartID: product.id + productColor,
    productID: product.id,
    image,
    title,
    price,
    company,
    productColor,
    amount,
  };

  const dispatch = useDispatch();

  const addToCart = () => {
    dispatch(addItem({ product: cartProduct }));
  };

  return (
    <section>
      <div className="text-md breadcrumbs">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/products">Products</Link>
          </li>
        </ul>
      </div>
      {/* PRODUCT */}
      <div className="mt-6 grid gap-y-8 lg:grid-cols-2 lg:gap-x-16">
        {/* IMAGE */}
        <img
          src={image}
          alt={title}
          className="w-96 h-96 object-cover rounded-lg lg:w-full"
        />
        {/* PRODUCT */}
        <div>
          <h1 className="capitalize text-3xl font-bold">{title}</h1>
          <h4 className="text-xl text-neutral-content font-bold mt-2">
            {company}
          </h4>
          <p className="mt-3 text-xl flex items-center gap-x-3">
            {formatPrice(price)}
            {discount > 0 && (
              <>
                <span className="text-base line-through opacity-60">
                  {formatPrice(originalPrice)}
                </span>
                <span className="badge badge-secondary">-{discount}%</span>
              </>
            )}
          </p>
          <div className="mt-3 flex gap-x-2">
            {freeShipping && <span className="badge badge-outline">Free shipping</span>}
            <span className="badge badge-ghost">
              {stock > 0 ? `${stock} in stock` : "Out of stock"}
            </span>
          </div>
          <p className="mt-6 leading-8">{description}</p>
          {/* COLORS */}
          <div className="mt-6">
            <h4 className="text-md font-medium tracking-wider capitalize">
              colors
            </h4>
            <div className="mt-2">
              {colors.map((color) => {
                return (
                  <button
                    key={color}
                    type="button"
                    className={`badge w-6 h-6 mr-2 ${
                      color === productColor && "border-2 border-secondary"
                    }`}
                    style={{ backgroundColor: color }}
                    aria-label={`Colour ${color}`}
                    aria-pressed={color === productColor}
                    onClick={() => setProductColor(color)}
                  ></button>
                );
              })}
            </div>
          </div>
          {/* AMOUNT */}
          <div className="form-control w-full max-w-xs">
            <label className="label" htmlFor="amount">
              <h4 className="text-md font-medium -tracking-wider capitalize">
                amount
              </h4>
            </label>
            <select
              className="select select-secondary select-bordered select-md"
              id="amount"
              value={amount}
              onChange={handleAmount}
            >
              {generateAmountOptions(Math.min(stock, 20))}
            </select>
          </div>
          {/* CART BTN */}
          <div className="mt-10">
            <button
              className="btn btn-secondary btn-md"
              onClick={addToCart}
              disabled={stock < 1}
            >
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default SingleProduct;
