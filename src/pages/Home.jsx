import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProperties } from "../redux/slice/propertySlice";
import HeroSection from "../components/HeroSection";
import CityExplore from "../components/CityExplore";
import FeaturedListing from "../components/FeaturedListing";
import HowItWorks from "../components/HowItWorks";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import FaqSection from "../components/FaqSection";
import HostBanner from "../components/HostBanner";

const Home = () => {
  const [searchByLocation, setSearchByLocation] = useState("");
  const dispatch = useDispatch();

  const { properties, loading } = useSelector((state) => state.properties);

  // Fetch properties on initial mount
  useEffect(() => {
    dispatch(fetchProperties());
  }, [dispatch]);

  // Filter properties based on search input
  const filteredPGs = properties.filter((pg) => {
    const loc = (pg.location || "").toLowerCase();
    const name = (pg.name || pg.title || "").toLowerCase();
    const query = searchByLocation.toLowerCase().trim();
    return loc.includes(query) || name.includes(query);
  });

  return (
    <div>
      {/* 1. Hook & Search Intent */}
      <HeroSection onSearch={setSearchByLocation} />

      {/* 2. Discover by Prime City */}
      <CityExplore />

      {/* 3. Explore Featured Verified Listings */}
      <FeaturedListing listings={filteredPGs} loading={loading} />

      {/* 4. How It Works (3-Step Booking Journey) */}
      <HowItWorks />

      {/* 5. Why Choose UrbanStayz (Differentiators & Live Stats) */}
      <WhyChooseUs />

      {/* 6. Social Proof (Tenant Testimonials & Ratings) */}
      <Testimonials />

      {/* 7. Objection Handling (Frequently Asked Questions) */}
      <FaqSection />

      {/* 8. Secondary CTA (Property Owner / Host Partnership) */}
      <HostBanner />
    </div>
  );
};

export default Home;
