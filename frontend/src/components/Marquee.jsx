// A band of words that scrolls sideways forever. The list is drawn twice so the loop is seamless.
const Marquee = ({ items }) => {
  const row = (hidden) => (
    <ul className='flex shrink-0 items-center' aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className='flex items-center'>
          <span className='display px-8 text-3xl sm:text-4xl'>{item}</span>
          <span className='text-secondary' aria-hidden='true'>✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className='overflow-hidden border-y border-base-300 bg-base-200 py-5'>
      <div className='flex w-max animate-marquee hover:[animation-play-state:paused]'>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
};
export default Marquee;
