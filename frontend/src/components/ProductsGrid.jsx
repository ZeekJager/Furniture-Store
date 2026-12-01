import { useLoaderData } from 'react-router-dom';
import ProductCard from './ProductCard';

const ProductsGrid = () => {
  const { products } = useLoaderData();

  return (
    <div className='grid gap-x-6 gap-y-12 pt-12 sm:grid-cols-2 lg:grid-cols-3'>
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
};
export default ProductsGrid;
