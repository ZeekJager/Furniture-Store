import { useLoaderData } from "react-router-dom";
import { formatPrice, generateAmountOptions, usePageTitle } from "../utils";
import { productQuery } from "../api/products";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { BsBag, BsTruck, BsBoxSeam } from "react-icons/bs";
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
  usePageTitle(title);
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
      <nav className="breadcrumbs eyebrow" aria-label="Breadcrumb">
        <ul>
          <li>
            <Link to="/" className="link-grow">Home</Link>
          </li>
          <li>
            <Link to="/products" className="link-grow">Shop</Link>
          </li>
          <li aria-current="page">{title}</li>
        </ul>
      </nav>
      <div className="mt-8 grid gap-y-10 lg:grid-cols-2 lg:gap-x-16">
        {/* IMAGE */}
        <div className="group relative aspect-square overflow-hidden rounded-box bg-base-200 animate-ken-burns lg:sticky lg:top-28 lg:self-start">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
          />
          {discount > 0 && (
            <span className="badge badge-accent absolute left-5 top-5 font-mono">-{discount}%</span>
          )}
        </div>
        {/* DETAILS */}
        <div className="animate-fade-up [animation-delay:150ms]">
          {company && <p className="eyebrow">{company}</p>}
          <h1 className="display mt-3 text-5xl sm:text-6xl">{title}</h1>
          <p className="mt-6 flex items-baseline gap-x-3 font-mono text-2xl">
            {formatPrice(price)}
            {discount > 0 && (
              <del className="text-base opacity-70">
                <span className="sr-only">Original price: </span>
                {formatPrice(originalPrice)}
              </del>
            )}
          </p>
          <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.15em]">
            {freeShipping && (
              <span className="flex items-center gap-2 rounded-full bg-base-200 px-4 py-2">
                <BsTruck aria-hidden="true" /> Free shipping
              </span>
            )}
            <span className="flex items-center gap-2 rounded-full bg-base-200 px-4 py-2">
              <BsBoxSeam aria-hidden="true" />
              {stock > 0 ? `${stock} in stock` : "Out of stock"}
            </span>
          </div>
          <p className="mt-8 max-w-prose leading-8 opacity-80">{description}</p>

          <div className="mt-10 grid gap-8 border-t border-base-300 pt-8 sm:grid-cols-2">
            {/* COLORS */}
            <div>
              <p className="eyebrow">Colour</p>
              <div className="mt-3 flex gap-3">
                {colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    className={`h-9 w-9 rounded-full border border-base-300 transition duration-300 hover:scale-110 ${
                      color === productColor ? "ring-2 ring-primary ring-offset-2 ring-offset-base-100" : ""
                    }`}
                    style={{ backgroundColor: color }}
                    aria-label={`Colour ${color}`}
                    aria-pressed={color === productColor}
                    onClick={() => setProductColor(color)}
                  ></button>
                ))}
              </div>
            </div>
            {/* AMOUNT */}
            <div>
              <label className="eyebrow block" htmlFor="amount">
                Amount
              </label>
              <select
                className="select select-bordered mt-3 w-full max-w-[10rem] rounded-xl bg-base-100 font-mono"
                id="amount"
                value={amount}
                onChange={handleAmount}
              >
                {generateAmountOptions(Math.min(stock, 20))}
              </select>
            </div>
          </div>
          {/* CART BTN */}
          <button
            className="btn btn-primary group mt-10 w-full gap-3 sm:w-auto sm:px-12"
            onClick={addToCart}
            disabled={stock < 1}
          >
            <BsBag className="transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
            Add to cart
          </button>
        </div>
      </div>
    </section>
  );
};
export default SingleProduct;
