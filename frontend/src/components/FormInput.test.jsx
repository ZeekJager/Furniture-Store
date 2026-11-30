import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import FormInput from './FormInput';

describe('FormInput', () => {
  it('links the label to the input so it is accessible by name', () => {
    render(<FormInput label='postal code' name='pincode' type='text' defaultValue='1000' />);

    const input = screen.getByLabelText(/postal code/i);
    expect(input).toHaveAttribute('name', 'pincode');
    expect(input).toHaveValue('1000');
  });

  it('passes extra props such as required through to the input', () => {
    render(<FormInput label='street' name='street' type='text' required minLength={5} />);

    const input = screen.getByLabelText(/street/i);
    expect(input).toBeRequired();
    expect(input).toHaveAttribute('minlength', '5');
  });
});
