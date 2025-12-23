import React, { useEffect, useRef,useState } from "react";
import { Play } from "lucide-react";
import Banner from "../assets/Banner.avif";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import X from "lucide-react/dist/esm/icons/x.js";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-badge", {
        opacity: 0,
        y: -30,
        duration: 0.6,
        ease: "power3.out",
      });

      gsap.from(".hero-title", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });

      gsap.from(".hero-desc", {
        opacity: 0,
        y: 30,
        duration: 0.6,
        delay: 0.4,
      });

      gsap.from(".hero-buttons", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 0.6,
      });

      gsap.from(".hero-stats > div", {
        opacity: 0,
        y: 30,
        stagger: 0.2,
        duration: 0.6,
        delay: 0.8,
      });

      gsap.from(".hero-image", {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: "power3.out",
      });
    }, heroRef);

    return () => ctx.revert(); // 🔥 SAFE CLEANUP
  }, []);
  
  const handleWatchDemo = () => {
    setShowModal(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setShowModal(false);
    document.body.style.overflow = "auto";
  };


  return (
    <section name='hero' ref={heroRef} className='w-full bg-dark py-8 lg:py-16'>
      <div className='max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
        {/* LEFT */}
        <div className='flex flex-col justify-center py-10'>
          <div className='hero-badge inline-flex items-center gap-2 bg-teal-100 px-4 py-2 rounded-full mb-6 w-fit'>
            <span className='text-primary'>★</span>
            <span className='text-primary font-medium text-sm'>
              Rated #1 Online Yoga Platform
            </span>
          </div>

          <h1 className='hero-title text-4xl lg:text-6xl font-bold text-white'>
            Find Your Inner
          </h1>
          <h2 className='hero-title text-4xl lg:text-6xl font-bold text-primary mb-6'>
            Peace & Balance
          </h2>

          <p className='hero-desc text-gray-700 max-w-md mb-8'>
            Transform your body and mind with expert-led yoga courses.
          </p>

          <div className='hero-buttons flex gap-4 mb-12'>
            <button
              onClick={() => navigate("/signup")}
              className='bg-primary text-white px-8 py-3 rounded-lg font-semibold'
            >
              Start Free Trial
            </button>

            <button
              onClick={handleWatchDemo}
              className='border-2 border-primary text-primary px-8 py-3 rounded-lg flex items-center gap-2'
            >
              <Play size={20} />
              Watch Demo
            </button>
          </div>

          <div className='hero-stats flex gap-12'>
            <div>
              <div className='text-3xl font-bold text-white'>50K+</div>
              <p className='text-gray-600 text-sm'>Active Users</p>
            </div>
            <div>
              <div className='text-3xl font-bold text-white'>200+</div>
              <p className='text-gray-600 text-sm'>Courses</p>
            </div>
            <div>
              <div className='text-3xl font-bold text-white'>4.9</div>
              <p className='text-gray-600 text-sm'>Rating</p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className='hero-image'>
          <img
            src={Banner}
            alt='Yoga'
            className='rounded-3xl w-full h-96 object-cover'
          />
        </div>
      </div>

      {/* VIDEO MODAL */}
      {showModal && (
        <div
          className='fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4'
          onClick={closeModal}
        >
          <div
            className='relative bg-slate-900 rounded-2xl overflow-hidden max-w-4xl w-full aspect-video'
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className='absolute top-4 right-4 bg-teal-500 hover:bg-teal-600 text-white p-2 rounded-full z-10 transition-all duration-300'
            >
              <X size={24} />
            </button>

            {/* Video Container */}
            <iframe
              width='100%'
              height='100%'
              src='https://www.youtube.com/embed/v7AYKMP6rOE'
              title='Yoga Course Demo'
              frameBorder='0'
              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
              allowFullScreen
              className='w-full h-full'
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
