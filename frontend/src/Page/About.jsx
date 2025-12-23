import React, { useEffect, useRef } from "react";
import { featuresData, imagesData } from "../Data/About";
import gsap from "gsap";

const About = () => {
  const sectionRef = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;

          // LEFT CONTENT
          gsap.from(section.querySelectorAll(".about-left > *"), {
            opacity: 0,
            y: 30,
            stagger: 0.15,
            duration: 0.6,
            ease: "power2.out",
          });

          // FEATURES
          gsap.from(section.querySelectorAll(".about-feature"), {
            opacity: 0,
            x: -20,
            stagger: 0.15,
            duration: 0.5,
            ease: "power2.out",
            delay: 0.3,
          });

          // IMAGES
          gsap.from(section.querySelectorAll(".about-image"), {
            opacity: 0,
            scale: 0.95,
            stagger: 0.2,
            duration: 0.7,
            ease: "power2.out",
            delay: 0.4,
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
      name='about'
      className='w-full bg-dark py-16 lg:py-24'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16'>
          {/* LEFT */}
          <div className='about-left'>
            <p className='text-primary font-semibold text-xl mb-4'>
              Why Choose Us
            </p>

            <h2 className='text-4xl lg:text-5xl font-bold text-white mb-6'>
              Everything You Need for Your Yoga Journey
            </h2>

            <p className='text-gray-200 text-lg mb-8'>
              We've created the perfect environment for you to grow, learn, and
              transform.
            </p>

            <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
              {featuresData.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.id} className='about-feature flex gap-4'>
                    <div className='flex items-center justify-center h-12 w-12 px-2 rounded-lg bg-teal-100'>
                      <Icon size={24} className='text-primary' />
                    </div>
                    <div>
                      <h3 className='font-bold text-white'>
                        {feature.title}
                      </h3>
                      <p className='text-gray-200 text-sm'>
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT */}
          <div className='grid grid-cols-2 gap-4'>
            {imagesData.map((img, i) => (
              <div key={i} className='about-image'>
                <img
                  src={img.src}
                  alt='Yoga'
                  loading='lazy'
                  className={`w-full h-full object-cover rounded-xl ${img.className}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
