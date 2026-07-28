import Header from "../components/Header";
import FoodOption from "../components/FoodOption";
import GroceryOption from "../components/GroceryOption";
import DineOption from "../components/DineOption";
import CitiesSection from "../components/CitiesSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <FoodOption />
      <GroceryOption />
      <DineOption />
      <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/m/seo/App_download_banner.png" />
      <CitiesSection />
      <Footer />
    </>
  );
}
