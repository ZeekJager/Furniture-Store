import { AuthLayout, FormInput, SubmitBtn } from '../components';
import { Form, Link, redirect } from 'react-router-dom';
import { toast } from 'react-toastify';
import { signUp } from '../api/auth';
import { getErrorMessage } from '../api/adapters';
import { usePageTitle } from '../utils';

export const action = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  try {
    await signUp(data);
    toast.success('account created successfully');
    return redirect('/login');
  } catch (error) {
    toast.error(getErrorMessage(error, 'please double check your details'));
    return null;
  }
};

const Register = () => {
  usePageTitle('Register');
  return (
    <AuthLayout lines={['Make yourself', 'at home']}>
      <Form method='POST' className='flex flex-col gap-y-4'>
        <div className='mb-4'>
          <p className='eyebrow'>New here</p>
          <h1 className='display mt-2 text-5xl'>Register</h1>
        </div>
        <FormInput
          type='text'
          label='username'
          name='username'
          autoComplete='username'
          required
          minLength={3}
          maxLength={20}
        />
        <FormInput type='email' label='email' name='email' autoComplete='email' required />
        <FormInput
          type='password'
          label='password (6+ characters)'
          name='password'
          autoComplete='new-password'
          required
          minLength={6}
          maxLength={40}
        />
        <div className='mt-4'>
          <SubmitBtn text='register' />
        </div>
        <p className='mt-2 text-center text-sm'>
          Already a member?
          <Link to='/login' className='link-grow ml-2 font-medium text-primary'>
            Log in
          </Link>
        </p>
      </Form>
    </AuthLayout>
  );
};
export default Register;
