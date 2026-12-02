import { Link } from 'react-router-dom';
import Reveal, { Lines } from '../components/Reveal';
import room from '../assets/hero2.webp';
import bedroom from '../assets/hero4.webp';
import { usePageTitle } from '../utils';

const ranges = [
  ['Home', 'Sofas, beds, wardrobes, dining sets and mattresses'],
  ['Office', 'Desks, chairs, metal cabinets and safe boxes'],
  ['Hospitality', 'Café, bar, restaurant and hotel furniture'],
  ['Made to order', 'Kitchen cabinets, beds and wardrobes built in our workshop'],
];

const About = () => {
  usePageTitle('About');
  return (
    <>
      <section className='grid items-end gap-10 lg:grid-cols-[1.2fr_1fr]'>
        <Reveal variant='lines'>
          <p className='eyebrow mb-6'>About Deluxe</p>
          <h1 className='display text-[clamp(3.5rem,10vw,8rem)]'>
            <Lines lines={['Comfort,', 'crafted in', 'Addis']} />
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className='max-w-md text-lg leading-8 opacity-80'>
            Deluxe Store supplies furniture for homes, offices, cafés, bars and restaurants, along with
            safe boxes, metal cabinets, vertical blinds, mattresses and carpets. We also build kitchen
            cabinets, beds, wardrobes and office furniture in our own workshop.
          </p>
        </Reveal>
      </section>

      <section className='mt-20 grid gap-6 md:grid-cols-[1.4fr_1fr]'>
        <Reveal variant='zoom' className='aspect-[4/3] rounded-box md:aspect-auto md:h-[34rem]'>
          <img src={room} alt='Round wooden dining table with rattan chairs' className='h-full w-full object-cover' loading='lazy' />
        </Reveal>
        <Reveal variant='zoom' delay={150} className='aspect-[4/3] rounded-box md:aspect-auto md:h-[34rem]'>
          <img src={bedroom} alt='Bedroom with a white headboard and a tall wooden wardrobe' className='h-full w-full object-cover' loading='lazy' />
        </Reveal>
      </section>

      <section className='mt-24'>
        <Reveal>
          <p className='eyebrow'>What we make</p>
        </Reveal>
        <ul className='mt-6 divide-y divide-base-300 border-y border-base-300'>
          {ranges.map(([name, detail], index) => (
            <Reveal as='li' key={name} delay={index * 80} className='group grid gap-2 py-8 sm:grid-cols-[1fr_1.4fr] sm:items-center'>
              <span className='display text-4xl transition-transform duration-500 group-hover:translate-x-3 sm:text-5xl'>
                {name}
              </span>
              <span className='opacity-75'>{detail}</span>
            </Reveal>
          ))}
        </ul>
      </section>

      <Reveal className='mt-24 rounded-box bg-forest px-8 py-16 text-center text-cream sm:px-16'>
        <h2 className='display text-4xl sm:text-6xl'>Ready to furnish your space?</h2>
        <div className='mt-8 flex flex-wrap justify-center gap-4'>
          <Link to='/products' className='btn btn-secondary px-8'>Shop now</Link>
          <Link to='/contact' className='btn btn-ghost border-cream/30 text-cream hover:border-cream hover:bg-cream/10'>
            Visit the showroom
          </Link>
        </div>
      </Reveal>
    </>
  );
};
export default About;
