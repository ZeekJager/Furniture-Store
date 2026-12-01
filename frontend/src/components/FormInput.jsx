const FormInput = ({ label, name, type, defaultValue, size, ...inputProps }) => {
  return (
    <div className='form-control'>
      <label htmlFor={name} className='label'>
        <span className='label-text font-mono text-[11px] uppercase tracking-[0.15em] opacity-80'>{label}</span>
      </label>
      <input
        type={type}
        id={name}
        name={name}
        defaultValue={defaultValue}
        className={`input input-bordered rounded-xl bg-base-100 transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 ${size ?? ''}`}
        {...inputProps}
      />
    </div>
  );
};
export default FormInput;
