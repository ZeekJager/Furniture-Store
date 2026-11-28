import { FormInput, SubmitBtn } from '../components';
import { Form, Link, redirect } from 'react-router-dom';
import { toast } from 'react-toastify';
import { signUp } from '../api/auth';
import { getErrorMessage } from '../api/adapters';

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
  return (
    <section className='h-screen grid place-items-center'>
      <Form
        method='POST'
        className='card w-96 p-8 bg-base-100 shadow-lg flex flex-col gap-y-4'
      >
        <h4 className='text-center text-3xl font-bold'>Register</h4>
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
        <p className='text-center'>
          Already a member?
          <Link
            to='/login'
            className='ml-2 link link-hover link-primary capitalize'
          >
            login
          </Link>
        </p>
      </Form>
    </section>
  );
};
export default Register;
