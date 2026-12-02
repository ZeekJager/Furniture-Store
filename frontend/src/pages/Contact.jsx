import { BsGeoAlt, BsTelephone, BsEnvelope } from 'react-icons/bs';
import Reveal, { Lines } from '../components/Reveal';
import { usePageTitle } from '../utils';

const details = [
  {
    icon: BsGeoAlt,
    label: 'Showroom',
    value: (
      <>
        Old Airport, Minaye Building
        <br />
        Next to the Golf Club, Addis Ababa
      </>
    ),
  },
  { icon: BsTelephone, label: 'Phone', value: <a className='link-grow' href='tel:+251911111111'>+251 911 111 111</a> },
  {
    icon: BsEnvelope,
    label: 'Email',
    value: <a className='link-grow' href='mailto:info@deluxefurniture-et.com'>info@deluxefurniture-et.com</a>,
  },
];

const Contact = () => {
  usePageTitle('Contact');
  return (
    <>
      <Reveal variant='lines'>
        <p className='eyebrow mb-6'>Contact</p>
        <h1 className='display text-[clamp(3.5rem,10vw,8rem)]'>
          <Lines lines={['Come say', 'hello']} />
        </h1>
      </Reveal>

      <div className='mt-16 grid gap-6 lg:grid-cols-[1fr_1.5fr]'>
        <div className='grid gap-4'>
          {details.map(({ icon: Icon, label, value }, index) => (
            <Reveal key={label} delay={index * 100}>
              <div className='lift flex gap-5 rounded-box bg-base-200 p-6'>
                <span className='grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-primary-content'>
                  <Icon aria-hidden='true' />
                </span>
                <div>
                  <p className='eyebrow'>{label}</p>
                  <p className='mt-2 leading-7'>{value}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200} className='min-h-[24rem] overflow-hidden rounded-box border border-base-300'>
          <iframe
            title='Map of the Deluxe Furniture showroom'
            src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.7068015347786!2d38.7683594!3d8.9991035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85ad7d744585%3A0x2d715402b371aa40!2sDeluxe%20Furniture%20%7C%20Gazebo%20Area%20%7C!5e0!3m2!1sen!2set!4v1735403931942!5m2!1sen!2set'
            className='h-full min-h-[24rem] w-full'
            style={{ border: 0 }}
            allowFullScreen=''
            loading='lazy'
            referrerPolicy='no-referrer-when-downgrade'
          ></iframe>
        </Reveal>
      </div>
    </>
  );
};

export default Contact;
