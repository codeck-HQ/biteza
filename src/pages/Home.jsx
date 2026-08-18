import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FoodCategories from "../components/FoodCategories";
import PopularRestaurants from "../components/PopularRestaurants";
import HowItWorks from "../components/HowItWorks";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FoodCategories />
      <PopularRestaurants />
      <HowItWorks />
      <CTA />
      <Footer />
    </>
  );
}

export default Home;