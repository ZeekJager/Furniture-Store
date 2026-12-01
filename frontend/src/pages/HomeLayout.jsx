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
      <Header />
      <Navbar />
      <main className='flex-1'>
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
