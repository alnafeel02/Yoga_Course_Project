import React, { useEffect, useRef } from "react";
import {  ArrowRight, Dot } from "lucide-react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { Link } from "react-scroll";

const CTASection = () => {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const animated = useRef(false);

  const features = ["7-Day Free Trial", "Cancel Anytime", "Access All Courses"];

  useEffect(() => {
    const section = sectionRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;

          // HEADING
          gsap.from(section.querySelectorAll(".cta-title"), {
            opacity: 0,
            y: 40,
            duration: 0.8,
            ease: "power3.out",
          });

          // DESCRIPTION
          gsap.from(section.querySelector(".cta-desc"), {
            opacity: 0,
            y: 30,
            duration: 0.6,
            delay: 0.3,
            ease: "power2.out",
          });

          // BUTTONS
          gsap.from(section.querySelectorAll(".cta-btn"), {
            opacity: 0,
            scale: 0.9,
            stagger: 0.2,
            duration: 0.5,
            delay: 0.5,
            ease: "back.out(1.4)",
            clearProps: "all",
          });

          // FEATURES
          gsap.from(section.querySelectorAll(".cta-feature"), {
            opacity: 0,
            x: -20,
            stagger: 0.15,
            duration: 0.4,
            delay: 0.7,
            ease: "power2.out",
          });
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      name='contact'
      className='w-full bg-gradient-to-br from-gray-600 via-dark to-gray-900 py-12 lg:py-20 px-4 sm:px-6 lg:px-8'
    >
      <div className='max-w-4xl mx-auto bg-gradient-to-br from-gray-400 via-gray-300 to-gray-400 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl'>
        <div className='text-center'>
          {/* HEADING */}
          <h2 className='cta-title text-4xl sm:text-5xl lg:text-6xl font-bold text-dark mb-6 leading-tight'>
            Begin Your
            <br />
            Transformation Today
          </h2>

          {/* DESCRIPTION */}
          <p className='cta-desc text-gray-800 text-base sm:text-lg lg:text-xl mb-10 max-w-2xl mx-auto leading-relaxed'>
            Start your 7-day free trial and experience the power of yoga. No
            commitment required, cancel anytime.
          </p>

          {/* BUTTONS */}
          <div className='flex flex-col sm:flex-row gap-4 justify-center mb-10 lg:mb-12'>
            <button onClick={()=>navigate("/signup")} className='cta-btn bg-primary text-dark px-8 sm:px-10 py-3 sm:py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-teal-700 transition'>
              Start Free Trial
              <ArrowRight size={20} />
            </button>
            <Link to='footer' smooth={true} duration={700}>
              <button className='cta-btn border-2 border-primary text-primary px-8 sm:px-10 py-3 sm:py-4 rounded-xl font-semibold hover:bg-teal-50 transition'>
                Contact Us
              </button>
            </Link>
          </div>

          {/* FEATURES */}
          <div className='flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center items-center'>
            {features.map((feature, index) => (
              <div key={index} className='cta-feature flex items-center gap-2'>
                <Dot size={30} className='text-gray-800' strokeWidth={3} />
                <span className='text-gray-800 font-semibold text-sm sm:text-base'>
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
