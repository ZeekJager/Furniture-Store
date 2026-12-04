// The home page's featured pieces, bundled with the site so the landing page renders
// instantly and works even while the API is asleep or unreachable.
// Mirrors the featured products in backend DataSeeder (prices in ETB, sorted by price, high to low).
import boleSectional from '../assets/products/bole-sectional.webp';
import simienBed from '../assets/products/simien-bed.webp';
import lalibelaBed from '../assets/products/lalibela-bed.webp';
import gondarWingback from '../assets/products/gondar-wingback.webp';
import wanzaCoffeeTable from '../assets/products/wanza-coffee-table.webp';
import summitOfficeChair from '../assets/products/summit-office-chair.webp';

const featured = (title, company, originalPrice, discount, image) => ({
  id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  title,
  company,
  image,
  originalPrice,
  discount,
  price: originalPrice - (originalPrice * discount) / 100,
  // Cards open the shop filtered to this piece, which loads live data from the API
  href: `/products?search=${encodeURIComponent(title)}`,
});

export const FEATURED_PRODUCTS = [
  featured('Bole L-Shaped Sectional', 'Deluxe Atelier', 145000, 5, boleSectional),
  featured('Simien King Platform Bed', 'Entoto Craft', 118000, 0, simienBed),
  featured('Lalibela Upholstered Queen Bed', 'Habesha Home', 96000, 10, lalibelaBed),
  featured('Gondar Wingback Chair', 'Deluxe Atelier', 32000, 0, gondarWingback),
  featured('Wanza Wood Coffee Table', 'Entoto Craft', 22800, 0, wanzaCoffeeTable),
  featured('Summit Ergonomic Office Chair', 'Deluxe Atelier', 24500, 10, summitOfficeChair),
];
