import { AuthLayout, FormInput, SubmitBtn } from '../components';
import { Form, Link, redirect, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { loginUser } from '../features/user/userSlice';
import { useDispatch } from 'react-redux';
import { DEMO_USER, signIn } from '../api/auth';
import { getErrorMessage } from '../api/adapters';
import { usePageTitle } from '../utils';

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
  usePageTitle('Login');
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
    <AuthLayout lines={['Welcome', 'back home']}>
      <Form method='post' className='flex flex-col gap-y-4'>
        <div className='mb-4'>
          <p className='eyebrow'>Sign in</p>
          <h1 className='display mt-2 text-5xl'>Login</h1>
        </div>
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
          className='btn btn-outline btn-block'
          onClick={loginAsDemoUser}
        >
          try the demo account
        </button>
        <p className='mt-2 text-center text-sm'>
          Not a member yet?
          <Link to='/register' className='link-grow ml-2 font-medium text-primary'>
            Create an account
          </Link>
        </p>
      </Form>
    </AuthLayout>
  );
};
export default Login;
