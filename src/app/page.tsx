import HeroSection from "@/components/HeroSection";
import Image from "next/image";
import FeaturedCourses from "@/components/FeaturedCourses";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialCards from "@/components/TestimonialCards";
import UpcomingWebinars from "@/components/UpcomingWebinars";
import { Instructors } from "@/components/Instructors";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900 antialiased bg-grid-white/[0.02]">
      {/* <h1 className="text-3xl text-center text-white">Next Js Course</h1> */}
      <HeroSection/>
     <FeaturedCourses />
     <WhyChooseUs/>
     <TestimonialCards/>
     <UpcomingWebinars/>
     <Instructors/>
     <Footer/>
</main>
  );
}
