import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className='bg-forest-deep text-cream'>
      <div className='align-element grid gap-12 py-16 md:grid-cols-[2fr_1fr_1fr]'>
        <div>
          <p className='display text-5xl sm:text-6xl'>
            Deluxe<span className='text-oak'>.</span>
          </p>
          <p className='mt-4 max-w-sm text-sm leading-7 opacity-70'>
            Furniture for homes, offices, cafés and hotels, made and delivered in Addis Ababa.
          </p>
        </div>
        <div>
          <p className='eyebrow'>Shop</p>
          <ul className='mt-4 space-y-2 text-sm'>
            <li><Link className='link-grow' to='/products'>All products</Link></li>
            <li><Link className='link-grow' to='/cart'>Cart</Link></li>
            <li><Link className='link-grow' to='/orders'>Your orders</Link></li>
          </ul>
        </div>
        <div>
          <p className='eyebrow'>Visit</p>
          <ul className='mt-4 space-y-2 text-sm'>
            <li>Old Airport, Minaye Building</li>
            <li>Addis Ababa, Ethiopia</li>
            <li><Link className='link-grow' to='/contact'>Contact us</Link></li>
          </ul>
        </div>
      </div>
      <div className='border-t border-cream/10'>
        <div className='align-element flex flex-col gap-2 py-6 font-mono text-[11px] uppercase tracking-[0.18em] opacity-60 sm:flex-row sm:justify-between'>
          <p>© {new Date().getFullYear()} Deluxe Store</p>
          <p>Demo storefront · cash on delivery</p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
