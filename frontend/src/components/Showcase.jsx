import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Reveal, { Lines } from './Reveal';
import room from '../assets/showcase.webp';

// A full-width room photo with a slow parallax and a heading that slides up line by line
const Showcase = () => {
  const imageRef = useRef(null);

  useEffect(() => {
    const image = imageRef.current;
    if (!image || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = image.parentElement.getBoundingClientRect();
      // -1 when the section enters at the bottom, 1 when it leaves at the top
      const progress = (window.innerHeight - top) / (window.innerHeight + height) * 2 - 1;
      image.style.transform = `translateY(${progress * -8}%) scale(1.2)`;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className='relative grid min-h-[80vh] place-items-center overflow-hidden text-cream'>
      <img
        ref={imageRef}
        src={room}
        alt=''
        loading='lazy'
        className='absolute inset-0 h-full w-full scale-[1.2] object-cover will-change-transform'
      />
      <div className='absolute inset-0 bg-gradient-to-b from-forest-deep/40 via-forest-deep/30 to-forest-deep/70' />
      <div className='relative px-5 py-24 text-center'>
        <Reveal variant='lines'>
          <p className='eyebrow mb-6'>Designed for everyday life</p>
          <h2 className='display text-[clamp(3.5rem,12vw,10rem)]'>
            <Lines lines={['Made to be', 'lived in']} />
          </h2>
        </Reveal>
        <Reveal delay={300}>
          <p className='mx-auto mt-8 max-w-md leading-7 opacity-90'>
            Soft fabrics, solid wood and frames built for years of family dinners, lazy Sundays and
            long work days.
          </p>
          <Link to='/products' className='btn mt-10 border-none bg-cream px-8 text-forest-deep hover:bg-cream-dark'>
            Explore the collection
          </Link>
        </Reveal>
      </div>
    </section>
  );
};
export default Showcase;
