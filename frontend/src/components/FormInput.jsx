const FormInput = ({ label, name, type, defaultValue, size, ...inputProps }) => {
  return (
    <div className='form-control'>
      <label htmlFor={name} className='label'>
        <span className='label-text capitalize'>{label}</span>
      </label>
      <input
        type={type}
        id={name}
        name={name}
        defaultValue={defaultValue}
        className={`input input-bordered ${size}`}
        {...inputProps}
      />
    </div>
  );
};
export default FormInput;
