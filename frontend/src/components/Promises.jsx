import { BsTruck, BsCashCoin, BsTools } from 'react-icons/bs';
import Reveal, { Lines } from './Reveal';

const promises = [
  {
    icon: BsTools,
    title: 'Built to last',
    text: 'Solid frames, quality fabrics and finishes chosen for daily use, not just for photos.',
  },
  {
    icon: BsTruck,
    title: 'Delivered and set up',
    text: 'Our team brings your pieces across Addis Ababa and places them where you want them.',
  },
  {
    icon: BsCashCoin,
    title: 'Pay on delivery',
    text: 'Order online and pay in cash when your furniture arrives. VAT is shown before you order.',
  },
];

const Promises = () => {
  return (
    <section className='bg-base-200 py-24'>
      <div className='align-element'>
        <Reveal variant='lines' className='text-center'>
          <p className='eyebrow mb-4'>Why Deluxe</p>
          <h2 className='display text-4xl sm:text-6xl'>
            <Lines lines={['Pieces you can trust', 'in every room']} />
          </h2>
        </Reveal>
        <div className='mt-16 grid gap-6 md:grid-cols-3'>
          {promises.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 120}>
              <article className='lift h-full rounded-box bg-base-100 p-8'>
                <span className='grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-content'>
                  <Icon className='h-5 w-5' aria-hidden='true' />
                </span>
                <h3 className='display mt-8 text-2xl'>{title}</h3>
                <p className='mt-3 leading-7 opacity-75'>{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Promises;
