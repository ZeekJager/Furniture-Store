const Loading = () => {
  return (
    <div className='grid min-h-[70vh] place-items-center' role='status'>
      <div className='flex flex-col items-center gap-5'>
        <span className='font-display text-4xl uppercase tracking-wide animate-pulse'>
          Deluxe<span className='text-secondary'>.</span>
        </span>
        <span className='h-0.5 w-24 overflow-hidden rounded-full bg-base-300'>
          <span className='block h-full w-1/2 animate-[loading-bar_1.1s_ease-in-out_infinite] bg-primary' />
        </span>
        <span className='sr-only'>Loading…</span>
      </div>
    </div>
  );
};
export default Loading;
