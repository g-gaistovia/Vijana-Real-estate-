import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProperties from './components/FeaturedProperties';
import LimitedOffer from './components/LimitedOffer';
import SiteVisits from './components/SiteVisits';
import WhyChooseUs from './components/WhyChooseUs';
import Statistics from './components/Statistics';
import Testimonials from './components/Testimonials';
import PropertyMap from './components/PropertyMap';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturedProperties />
      <LimitedOffer />
      <SiteVisits />
      <WhyChooseUs />
      <Statistics />
      <Testimonials />
      <PropertyMap />
      <Gallery />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
