import Hero from '../components/home/Hero';
import FeaturedWork from '../components/home/FeaturedWork';
import WhyUs from '../components/home/WhyUs';
import ServicesHome from '../components/home/ServicesHome';
import Experience from '../components/home/Experience';
import TestimonialsHome from '../components/home/TestimonialsHome';
import InstagramGrid from '../components/home/InstagramGrid';
import CTA from '../components/home/CTA';

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <WhyUs />
      <ServicesHome />
      <Experience />
      <TestimonialsHome />
      <InstagramGrid />
      <CTA />
    </>
  );
}
