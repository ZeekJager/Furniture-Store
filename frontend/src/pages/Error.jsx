import { useRouteError, Link } from 'react-router-dom';
import { Lines } from '../components/Reveal';
import { usePageTitle } from '../utils';

const Error = () => {
  const error = useRouteError();
  console.error(error);
  const notFound = error?.status === 404;
  usePageTitle(notFound ? 'Page not found' : 'Something went wrong');

  return (
    <main className='grid min-h-screen place-items-center bg-forest px-5 text-center text-cream'>
      <div>
        <p className='display animate-float text-[clamp(7rem,25vw,16rem)] text-oak'>{notFound ? '404' : 'Oops'}</p>
        <h1 className='display lines-animate mt-2 text-4xl sm:text-6xl'>
          <Lines lines={notFound ? ['This room', 'is empty'] : ['Something', 'went wrong']} />
        </h1>
        <p className='mx-auto mt-6 max-w-md animate-fade-up leading-7 opacity-80 [animation-delay:300ms]'>
          {notFound
            ? 'We couldn’t find the page you’re looking for.'
            : 'Please try again in a moment.'}
        </p>
        <Link to='/' className='btn btn-secondary mt-10 animate-fade-up px-8 [animation-delay:450ms]'>
          Go back home
        </Link>
      </div>
    </main>
  );
};
export default Error;
