import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroBanner from '@/components/HeroBanner';
import HotDeals from '@/components/HotDeals';
import ProductTabs from '@/components/ProductTabs';
import Collections from '@/components/Collections';

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroBanner />
      <HotDeals />
      <ProductTabs />
      <Collections />
      <Footer />
    </main>
  );
}