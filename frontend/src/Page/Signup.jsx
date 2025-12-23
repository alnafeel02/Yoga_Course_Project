import React, { useState, useRef, useEffect } from "react";
import { Eye, EyeOff, User, Mail, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap"; // Import GSAP
import API from "../api";

const SignUpPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    agreeTerms: false,
  });

  // --- GSAP REFS ---
  const formRef = useRef(null);
  const inputRefs = useRef([]);
  const imageRef = useRef(null);
  // --- END REFS ---

  // --- GSAP EFFECT ---
  useEffect(() => {
    // 1. Initial State Setup using gsap.set()
    // We use autoAlpha for reliable opacity + visibility hiding
    gsap.set(formRef.current, { x: -50, autoAlpha: 0 });
    gsap.set(imageRef.current, { scale: 1.05, autoAlpha: 0 });
    gsap.set(inputRefs.current, { y: 20, autoAlpha: 0 });

    // 2. Create a GSAP Timeline
    const tl = gsap.timeline({
      defaults: { duration: 0.8, ease: "power3.out" },
    });

    // 3. Animate TO the final state (x: 0, scale: 1, autoAlpha: 1)
    tl.to(formRef.current, { x: 0, autoAlpha: 1, duration: 1 })
      // Animate the Image Side (Right Panel) at the same time ("<")
      .to(imageRef.current, { scale: 1, autoAlpha: 1, duration: 1.2 }, "<")
      // Stagger the Input Fields
      .to(
        inputRefs.current,
        {
          y: 0,
          autoAlpha: 1,
          stagger: 0.15,
          duration: 0.6,
        },
        "-=0.5"
      ); // Start this sequence a little before the main containers finish
  }, []);
  // --- END EFFECT ---

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);

    // Animate the button click
    gsap.to(e.currentTarget.querySelector('button[type="submit"]'), {
      scale: 0.98,
      yoyo: true,
      repeat: 1,
      duration: 0.1,
      ease: "power1.inOut",
    });

    try {
      await API.post("/api/auth/signup", formData);
      alert("Account created, you can login now");
      navigate("/signin");
    } catch (error) {
      console.error("Sign up failed:", error);
      alert("Sign up failed. Please check your details.");
    }
  };

  return (
    <div className='w-full min-h-screen flex flex-col lg:flex-row bg-dark'>
      {/* Left Side - Form (Added formRef and z-index for stacking context) */}
      <div
        ref={formRef}
        className='w-full lg:w-1/2 px-6 sm:px-8 lg:px-12 py-2 lg:py-16 flex flex-col justify-center relative z-10' // <- z-10 added
      >
        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className='flex items-center gap-2 mb-12'
        >
          <div className='w-10 h-10 bg-primary rounded-full flex items-center justify-center'>
            <span className='text-white font-bold text-lg'>Y</span>
          </div>
          <div className='flex gap-1'>
            <span className='font-bold text-xl text-white'>Yoga</span>
            <span className='font-bold text-xl text-primary'>Flow</span>
          </div>
        </div>

        {/* Form Header */}
        <div className='mb-8'>
          <h1 className='text-4xl lg:text-5xl font-bold text-white mb-3'>
            Create Account
          </h1>
          <p className='text-gray-100 text-lg'>
            Start your 7-day free trial today
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Form */}
          <div className='space-y-6'>
            {/* Full Name (Added ref to inputRefs array) */}
            <div ref={(el) => (inputRefs.current[0] = el)}>
              <label className='block text-white font-semibold mb-3'>
                Full Name
              </label>
              <div className='relative'>
                <User
                  size={20}
                  className='absolute left-4 top-4 text-gray-400'
                />
                <input
                  type='text'
                  name='name'
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder='Enter your name'
                  className='w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-gray-200 placeholder-gray-400'
                />
              </div>
            </div>

            {/* Email (Added ref to inputRefs array) */}
            <div ref={(el) => (inputRefs.current[1] = el)}>
              <label className='block text-white font-semibold mb-3'>
                Email Address
              </label>
              <div className='relative'>
                <Mail
                  size={20}
                  className='absolute left-4 top-4 text-gray-400'
                />
                <input
                  type='email'
                  name='email'
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder='you@example.com'
                  className='w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-gray-200 placeholder-gray-400'
                />
              </div>
            </div>

            {/* Password (Added ref to inputRefs array) */}
            <div ref={(el) => (inputRefs.current[2] = el)}>
              <label className='block text-white font-semibold mb-3'>
                Password
              </label>
              <div className='relative'>
                <Lock
                  size={20}
                  className='absolute left-4 top-4 text-gray-400'
                />
                <input
                  type={showPassword ? "text" : "password"}
                  name='password'
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder='Create a strong password'
                  className='w-full pl-12 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-gray-200 placeholder-gray-400'
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-4 top-4 text-gray-400 hover:text-gray-100'
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              <p className='text-gray-100 text-sm mt-2'>
                Must be at least 8 characters long
              </p>
            </div>

            {/* Terms Checkbox (Added ref to inputRefs array) */}
            <div
              className='flex items-center gap-3 py-2'
              ref={(el) => (inputRefs.current[3] = el)}
            >
              <input
                type='checkbox'
                name='agreeTerms'
                checked={formData.agreeTerms}
                onChange={handleInputChange}
                className='w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer'
              />
              <label className='text-gray-200 text-sm cursor-pointer'>
                I agree to the{" "}
                <span className='text-primary hover:underline'>
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className='text-primary hover:underline'>
                  Privacy Policy
                </span>
              </label>
            </div>

            {/* Submit Button (Part of inputRefs for staggered fade-in) */}
            <button
              type='submit'
              className='w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition duration-300 mt-8'
              ref={(el) => (inputRefs.current[4] = el)} // Added ref for stagger
            >
              Create Account
            </button>
          </div>
        </form>

        
        {/* Sign In Link (Part of inputRefs for staggered fade-in) */}
        <p
          className='text-center text-gray-100 mt-6'
          ref={(el) => (inputRefs.current[6] = el)}
        >
          Already have an account?{" "}
          <span
            onClick={() => navigate("/signin")}
            className='text-primary font-semibold hover:underline cursor-pointer'
          >
            Sign in
          </span>
        </p>
      </div>

      {/* Right Side - Image with Quote (Added imageRef) */}
      <div
        ref={imageRef}
        className='hidden h-250 lg:flex w-full lg:w-1/2 bg-gradient-to-br from-teal-400 via-teal-500 to-primary relative overflow-hidden'
      >
        <img
          src='https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=1200&fit=crop'
          alt='Yoga practice'
          className='w-full h-full object-cover opacity-70'
        />

        {/* Quote Overlay */}
        <div className='absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-teal-700 via-transparent to-transparent p-8'>
          <div className='text-center max-w-md'>
            <p className='text-white text-2xl lg:text-3xl font-light italic mb-8 leading-relaxed'>
              "Yoga is the journey of the self, through the self, to the self."
            </p>
            <p className='text-teal-100 text-lg'>— The Bhagavad Gita</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
