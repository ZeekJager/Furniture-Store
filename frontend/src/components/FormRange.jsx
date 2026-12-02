import { formatPrice } from '../utils';
import { MAX_PRICE } from '../api/products';
import { useState } from 'react';
const FormRange = ({ label, name, size, price }) => {
  const step = 5000;
  const maxPrice = MAX_PRICE;
  const [selectedPrice, setSelectedPrice] = useState(price || maxPrice);

  return (
    <div className='form-control'>
      <label htmlFor={name} className='label cursor-pointer'>
        <span className='label-text font-mono text-[11px] uppercase tracking-[0.15em] opacity-80'>{label}</span>
        <span className='font-mono text-xs'>{formatPrice(selectedPrice)}</span>
      </label>
      <input
        type='range'
        id={name}
        name={name}
        min={0}
        max={maxPrice}
        value={selectedPrice}
        onChange={(e) => setSelectedPrice(e.target.value)}
        className={`range range-primary ${size}`}
        step={step}
      />
      <div className='mt-2 flex w-full justify-between px-1 font-mono text-[10px] uppercase tracking-wider opacity-80'>
        <span>0</span>
        <span>Max {formatPrice(maxPrice)}</span>
      </div>
    </div>
  );
};
export default FormRange;
