import Reveal from './Reveal';

// eyebrow: optional small label above the heading
const SectionTitle = ({ text, eyebrow, children }) => {
  return (
    <Reveal className='flex flex-wrap items-end justify-between gap-6 border-b border-base-300 pb-6'>
      <div>
        {eyebrow && <p className='eyebrow mb-3'>{eyebrow}</p>}
        <h2 className='display text-4xl sm:text-5xl'>{text}</h2>
      </div>
      {children}
    </Reveal>
  );
};
export default SectionTitle;
