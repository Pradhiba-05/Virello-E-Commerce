import Hero from "../components/Hero/Hero";
import Categories from "../components/Categories/Categories";
import FeaturedProducts from "../components/FeaturedProducts/FeaturedProducts";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import TrendingProducts from "../components/TrendingProducts/TrendingProducts";
import Reviews from "../components/Reviews/Reviews";
import Newsletter from "../components/Newsletter/Newsletter"
function Home() {
  return (
    <>
      <Hero/>
      <Categories/>
      <FeaturedProducts/>
      <WhyChooseUs/>
      <TrendingProducts/>
      <Reviews/>
      <Newsletter/>

    </>
  );
}

export default Home;