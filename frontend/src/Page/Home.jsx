import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CoursesSection from "./CourseSection";
import About from "./About";
import Testimonials from "./Testimonials";
import CTASection from "./CTASection";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <CoursesSection />
      <About />
      <Testimonials />
      <CTASection />
      <Footer />
    </>
  );
}

export default Home;
