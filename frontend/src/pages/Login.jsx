import { FormInput, SubmitBtn } from '../components';
import { Form, Link, redirect, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { loginUser } from '../features/user/userSlice';
import { useDispatch } from 'react-redux';
import { DEMO_USER, signIn } from '../api/auth';
import { getErrorMessage } from '../api/adapters';

export const action =
  (store) =>
  async ({ request }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    try {
      const user = await signIn(data);
      store.dispatch(loginUser(user));
      toast.success('logged in successfully');
      return redirect('/');
    } catch (error) {
      toast.error(getErrorMessage(error, 'please double check your credentials'));
      return null;
    }
  };

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const loginAsDemoUser = async () => {
    try {
      const user = await signIn(DEMO_USER);
      dispatch(loginUser(user));
      toast.success('welcome, demo shopper');
      navigate('/');
    } catch (error) {
      toast.error(getErrorMessage(error, 'demo login failed. please try again'));
    }
  };

  return (
    <section className='h-screen grid place-items-center'>
      <Form
        method='post'
        className='card w-96  p-8 bg-base-100 shadow-lg flex flex-col gap-y-4'
      >
        <h4 className='text-center text-3xl font-bold'>Login</h4>
        <FormInput
          type='text'
          label='username or email'
          name='username'
          autoComplete='username'
          required
        />
        <FormInput
          type='password'
          label='password'
          name='password'
          autoComplete='current-password'
          required
        />
        <div className='mt-4'>
          <SubmitBtn text='login' />
        </div>
        <button
          type='button'
          className='btn btn-secondary btn-block'
          onClick={loginAsDemoUser}
        >
          try the demo account
        </button>
        <p className='text-center'>
          Not a member yet?{' '}
          <Link
            to='/register'
            className='ml-2 link link-hover link-primary capitalize'
          >
            register
          </Link>
        </p>
      </Form>
    </section>
  );
};
export default Login;
