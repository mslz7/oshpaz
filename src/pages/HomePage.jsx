import "./HomePage.css"
import HeroSection from "./components/HeroSection";
import FoodSection from "./components/FoodSection";
import CoursesSection from "./components/CoursesSection";
import CarouselSection from "./components/CarouselSection";
import HistorySection from "./components/HistorySection";
import AddressSection from "./components/AddressSection";
import OrganaizersSection from "./components/OrganaizersSection";
import PartnerSection from "./components/PartnerSection";
export default function HomePage(){
    return (
        <>
       <HeroSection/>
       <FoodSection/>
       <CoursesSection/>
       <CarouselSection/>
       <HistorySection/>
       <AddressSection/>
       <OrganaizersSection/>
       <PartnerSection/>
        </>
    )
}