import { Link } from 'react-router-dom';
import Reveal, { Lines } from './Reveal';

// A friendly full-width message for empty carts, empty order lists and so on.
// It replaces the whole page, so its heading is the page's h1.
const EmptyState = ({ lines, text, to = '/products', action = 'Browse the collection' }) => (
  <div className='grid min-h-[50vh] place-items-center text-center'>
    <div>
      <Reveal variant='lines'>
        <h1 className='display text-5xl sm:text-7xl'>
          <Lines lines={lines} />
        </h1>
      </Reveal>
      <Reveal delay={250}>
        {text && <p className='mx-auto mt-6 max-w-md opacity-70'>{text}</p>}
        <Link to={to} className='btn btn-primary mt-10 px-8'>
          {action}
        </Link>
      </Reveal>
    </div>
  </div>
);
export default EmptyState;
