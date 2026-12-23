import Banner from "../components/banner/Banner";
import CollectionCarousel from "../components/carousel/CollectionCarousel";
import BestSeller from "../components/sections/BestSeller";
import NewArrival from "../components/sections/NewArrival";
import OrderStage from "../components/sections/orderStage";
import TestimonialCarousel from "../components/sections/testimonals";
import FootImg from "../components/sections/footImage";
import useProducts from "../hooks/useProducts";

const HomePage = () => {
  const { products, loading } = useProducts();

  if (loading) return null;

  // TEMP LOGIC – improve later
  const newArrivals = products.slice(0, 8);
  const bestSellers = products.slice(8, 16);

  return (
    <div className="min-h-screen bg-[#FAF8F2]">
      <main className="container mx-auto px-4 py-8">
        <Banner />

        {/* Categories */}
        <CollectionCarousel />

        {/* New Arrivals */}
        <NewArrival products={newArrivals} />
  {/* <ProductSlider products={newArrivals} /> */}
        {/* Best Sellers */}
        <BestSeller products={bestSellers} />

        <OrderStage />
        <TestimonialCarousel />
        <FootImg />
      </main>
    </div>
  );
};

export default HomePage;
