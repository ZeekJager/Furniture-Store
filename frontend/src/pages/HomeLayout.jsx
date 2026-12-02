import { useEffect } from 'react';
import { Outlet, useLocation, useNavigation } from 'react-router-dom';
import { Header, Navbar, Loading, Footer } from '../components';

// Pages that draw their own full-width sections instead of sitting in the centred column
const FULL_BLEED = ['/'];

const HomeLayout = () => {
  const navigation = useNavigation();
  const { pathname } = useLocation();
  const isPageLoading = navigation.state === 'loading';
  const fullBleed = FULL_BLEED.includes(pathname);

  // Start each new page at the top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className='flex min-h-screen flex-col'>
      {/* First thing keyboard users reach: jumps past the header and navbar */}
      <a
        href='#main'
        className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-content'
      >
        Skip to content
      </a>
      <Header />
      <Navbar />
      <main id='main' tabIndex={-1} className='flex-1 focus:outline-none'>
        {isPageLoading ? (
          <Loading />
        ) : (
          // Keyed by path so every page fades in when you navigate
          <div key={pathname} className={`animate-fade-up ${fullBleed ? '' : 'align-element py-16 sm:py-20'}`}>
            <Outlet />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};
export default HomeLayout;
