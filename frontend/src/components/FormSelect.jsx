const FormSelect = ({ label, name, list, defaultValue, size }) => {
  return (
    <div className='form-control'>
      <label htmlFor={name} className='label'>
        <span className='label-text font-mono text-[11px] uppercase tracking-[0.15em] opacity-80'>{label}</span>
      </label>
      <select
        name={name}
        id={name}
        className={`select select-bordered rounded-xl bg-base-100 capitalize focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 ${size ?? ''}`}
        defaultValue={defaultValue}
      >
        {list.map((item) => {
          return (
            <option key={item} value={item}>
              {item}
            </option>
          );
        })}
      </select>
    </div>
  );
};
export default FormSelect;
