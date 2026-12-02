import Reveal from './Reveal';

// eyebrow: optional small label above the heading
// as: heading level; use 'h1' when the title is the page's main heading
const SectionTitle = ({ text, eyebrow, as: Heading = 'h2', children }) => {
  return (
    <Reveal className='flex flex-wrap items-end justify-between gap-6 border-b border-base-300 pb-6'>
      <div>
        {eyebrow && <p className='eyebrow mb-3'>{eyebrow}</p>}
        <Heading className='display text-4xl sm:text-5xl'>{text}</Heading>
      </div>
      {children}
    </Reveal>
  );
};
export default SectionTitle;
