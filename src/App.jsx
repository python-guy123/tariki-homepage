import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import SuccessStats from './sections/SuccessStats';
import HowItWorks from './sections/HowItWorks';
import Benefits from './sections/Benefits';
import WhyTariki from './sections/WhyTariki';
import Pricing from './sections/Pricing';
import Testimonials from './sections/Testimonials';
import Partners from './sections/Partners';
import FAQ from './sections/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <main>
      <Navbar />
      <div id="hero"><Hero /></div>
      <SuccessStats />
      <div id="how-it-works"><HowItWorks /></div>
      <div id="benefits"><Benefits /></div>
      <div id="features"><WhyTariki /></div>
      <div id="pricing"><Pricing /></div>
      <div id="testimonials"><Testimonials /></div>
      <Partners />
      <div id="faq"><FAQ /></div>
      <Footer />
    </main>
  );
}

export default App;
