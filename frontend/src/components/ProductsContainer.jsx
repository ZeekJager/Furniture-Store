import { useLoaderData } from 'react-router-dom';
import ProductsGrid from './ProductsGrid';
import ProductsList from './ProductsList';
import { useState } from 'react';
import { BsFillGridFill, BsList } from 'react-icons/bs';

const ProductsContainer = () => {
  const { meta } = useLoaderData();
  const totalProducts = meta.pagination.total;

  const [layout, setLayout] = useState('grid');

  const setActiveStyles = (pattern) =>
    `btn btn-circle btn-sm text-base ${pattern === layout ? 'btn-primary' : 'btn-ghost'}`;

  return (
    <>
      {/* HEADER */}
      <div className='mt-10 flex items-center justify-between border-b border-base-300 pb-5'>
        <h2 className='eyebrow'>
          {totalProducts} product{totalProducts !== 1 && 's'}
        </h2>
        <div className='flex gap-x-2'>
          <button
            type='button'
            onClick={() => setLayout('grid')}
            aria-label='Show as grid'
            aria-pressed={layout === 'grid'}
            className={setActiveStyles('grid')}
          >
            <BsFillGridFill />
          </button>
          <button
            type='button'
            onClick={() => setLayout('list')}
            aria-label='Show as list'
            aria-pressed={layout === 'list'}
            className={setActiveStyles('list')}
          >
            <BsList />
          </button>
        </div>
      </div>
      {/* PRODUCTS */}
      <div>
        {totalProducts === 0 ? (
          <div className='mt-20 text-center'>
            <p className='display text-4xl'>Nothing matched</p>
            <p className='mt-3 opacity-70'>Try a different search or reset the filters.</p>
          </div>
        ) : layout === 'grid' ? (
          <ProductsGrid />
        ) : (
          <ProductsList />
        )}
      </div>
    </>
  );
};
export default ProductsContainer;
