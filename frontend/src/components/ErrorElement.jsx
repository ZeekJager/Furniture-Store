import { useRouteError } from 'react-router-dom';
import { getErrorMessage } from '../api/adapters';

const ErrorElement = () => {
  const error = useRouteError();
  console.error(error);

  const notFound = error?.response?.status === 404;
  return (
    <div className='text-center'>
      <h4 className='font-bold text-4xl'>
        {notFound ? 'We couldn’t find that item' : 'There was an error...'}
      </h4>
      {!notFound && <p className='mt-4 opacity-70'>{getErrorMessage(error)}</p>}
      <a href='' className='btn btn-primary mt-8'>
        Try again
      </a>
    </div>
  );
};
export default ErrorElement;
