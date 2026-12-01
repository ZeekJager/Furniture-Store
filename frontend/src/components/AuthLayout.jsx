import { Link } from 'react-router-dom';
import { BsArrowLeft } from 'react-icons/bs';
import { Lines } from './Reveal';
import photo from '../assets/hero3.webp';

// Split screen for the login and register pages: a room photo on the left, the form on the right
const AuthLayout = ({ lines, children }) => (
  <main className='grid min-h-screen lg:grid-cols-2'>
    <div className='relative hidden overflow-hidden bg-forest lg:block'>
      <img src={photo} alt='' className='absolute inset-0 h-full w-full animate-ken-burns object-cover opacity-80' />
      <div className='absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/20 to-transparent' />
      <div className='relative flex h-full flex-col justify-between p-12 text-cream'>
        <Link to='/' className='font-display text-3xl uppercase tracking-wide'>
          Deluxe<span className='text-oak'>.</span>
        </Link>
        <h2 className='display lines-animate text-7xl xl:text-8xl'>
          <Lines lines={lines} />
        </h2>
      </div>
    </div>
    <div className='flex flex-col bg-base-100 px-5 py-8 sm:px-12'>
      <Link to='/' className='eyebrow flex items-center gap-2 self-start'>
        <BsArrowLeft aria-hidden='true' /> Back to the store
      </Link>
      <div className='grid flex-1 place-items-center py-10'>
        <div className='w-full max-w-sm animate-fade-up'>{children}</div>
      </div>
    </div>
  </main>
);
export default AuthLayout;
