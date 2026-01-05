import Hero from '../components/home/Hero';
import ServiceCards from '../components/home/ServiceCards';
import AboutSection from '../components/home/AboutSection';
import Showcase from '../components/home/Showcase';
import CTASection from '../components/home/CTASection';

const Home = () => {
  return (
    <div className="pt-20">
      <Hero />
      <ServiceCards />
      <AboutSection />
      <Showcase />
      <CTASection />
    </div>
  );
};

export default Home;
