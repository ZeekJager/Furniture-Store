import { useRouteError } from 'react-router-dom';
import { getErrorMessage } from '../api/adapters';

const ErrorElement = () => {
  const error = useRouteError();
  console.error(error);

  const notFound = error?.response?.status === 404;
  return (
    <div className='align-element grid min-h-[50vh] place-items-center py-20 text-center'>
      <div className='animate-fade-up'>
        <p className='eyebrow'>{notFound ? 'Not found' : 'Error'}</p>
        <h2 className='display mt-4 text-5xl sm:text-6xl'>
          {notFound ? 'We couldn’t find that piece' : 'There was an error'}
        </h2>
        {!notFound && <p className='mt-4 opacity-70'>{getErrorMessage(error)}</p>}
        <a href='' className='btn btn-primary mt-10 px-8'>
          Try again
        </a>
      </div>
    </div>
  );
};
export default ErrorElement;
