import React, { useState, useContext, useRef, useEffect } from "react"; // Added useRef, useEffect
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap"; // Import GSAP
import { AuthContext } from "../context/AuthContext";
import API from "../api";

const SignInPage = () => {
  const { login, adminLogin } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [currentPage, setCurrentPage] = useState("user-login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });


  const formRef = useRef(null);
  const inputRefs = useRef([]); 
  const imageRef = useRef(null); 
 
  useEffect(() => {
    gsap.set(formRef.current, { x: -50, autoAlpha: 0 });
    gsap.set(imageRef.current, { scale: 1.05, autoAlpha: 0 });
    gsap.set(inputRefs.current, { y: 20, autoAlpha: 0 });

    const tl = gsap.timeline({
      defaults: { duration: 0.8, ease: "power3.out" },
    });

    
    tl.to(formRef.current, { x: 0, autoAlpha: 1, duration: 1 })
    
      .to(imageRef.current, { scale: 1, autoAlpha: 1, duration: 1.2 }, "<")
     
      .to(
        inputRefs.current,
        {
          y: 0,
          autoAlpha: 1,
          stagger: 0.15,
          duration: 0.6,
        },
        "-=0.5"
      ); 
  }, [currentPage]); 
  

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setError("");
  };

  const resetForm = () => {
    setFormData({ email: "", password: "", rememberMe: false });
    setError("");
  };

  // User Login Submit Handler
  const handleUserSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      return;
    }
    setLoading(true);
    // Button click animation
    gsap.to(e.currentTarget.querySelector('button[type="submit"]'), {
      scale: 0.98,
      yoyo: true,
      repeat: 1,
      duration: 0.1,
      ease: "power1.inOut",
    });

    try {
      const res = await API.post("/api/auth/login", {
        email: formData.email,
        password: formData.password,
      });
      if (res.data.success) {
        login(res.data.user, res.data.token);
        localStorage.setItem("token", res.data.token);
        navigate("/");
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        "Login failed. Please check your credentials.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Admin Login Submit Handler
  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      return;
    }
    setLoading(true);
    // Button click animation
    gsap.to(e.currentTarget.querySelector('button[type="submit"]'), {
      scale: 0.98,
      yoyo: true,
      repeat: 1,
      duration: 0.1,
      ease: "power1.inOut",
    });

    try {
      const res = await API.post("/api/admin/auth/login", {
        email: formData.email,
        password: formData.password,
      });
      if (res.data.success) {
        adminLogin(res.data.admin, res.data.token);
        localStorage.setItem("adminToken", res.data.token);
        navigate("/admin/dashboard");
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        "Admin login failed. Please check your credentials.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // --- USER LOGIN VIEW ---
  if (currentPage === "user-login") {
    return (
      <div className='w-full min-h-screen flex flex-col lg:flex-row bg-gray-50'>
        {/* Left Side - Form Container (Added formRef) */}
        <div
          ref={formRef} // Ref added here
          className='w-full lg:w-1/2 px-6 sm:px-8 lg:px-12 py-8 lg:py-0 flex flex-col justify-center bg-dark relative z-10' // z-10 added
        >
          <div
            onClick={() => navigate("/")}
            className='flex items-center gap-2 mb-8 lg:mb-16 cursor-pointer hover:opacity-80 transition'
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
          <div className='mb-8' ref={(el) => (inputRefs.current[0] = el)}>
            {" "}
            {/* Added ref for stagger */}
            <h1 className='text-4xl lg:text-5xl font-bold text-white mb-3'>
              Welcome Back
            </h1>
            <p className='text-gray-100 text-lg'>
              Sign in to continue your yoga journey
            </p>
          </div>

          {error && (
            <div className='mb-6 p-4 bg-red-100 border border-red-400 rounded-lg'>
              <p className='text-red-800 font-semibold'>{error}</p>
            </div>
          )}

          <form onSubmit={handleUserSubmit}>
            <div className='space-y-6 '>
              {/* Email Input (Added ref for stagger) */}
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
                    className='w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-gray-200'
                  />
                </div>
              </div>

              {/* Password Input (Added ref for stagger) */}
              <div ref={(el) => (inputRefs.current[2] = el)}>
                <div className='flex items-center justify-between mb-3'>
                  <label className='block text-white font-semibold'>
                    Password
                  </label>
                </div>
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
                    placeholder='Enter your password'
                    className='w-full pl-12 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-gray-200'
                  />
                  <button
                    type='button'
                    onClick={() => setShowPassword(!showPassword)}
                    className='absolute right-4 top-4 text-gray-400 hover:text-gray-100'
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Remember Me Checkbox (Added ref for stagger) */}
              <div
                className='flex items-center gap-3 py-2'
                ref={(el) => (inputRefs.current[3] = el)}
              >
                <input
                  type='checkbox'
                  name='rememberMe'
                  checked={formData.rememberMe}
                  onChange={handleInputChange}
                  className='w-5 h-5 rounded border-gray-300 text-primary'
                />
                <label className='text-gray-200 text-sm'>
                  Remember me for 30 days
                </label>
              </div>

              {/* Sign In Button (Added ref for stagger) */}
              <button
                type='submit'
                disabled={loading}
                className='w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition duration-300 mt-8 disabled:opacity-50'
                ref={(el) => (inputRefs.current[4] = el)} // Ref added here
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </div>
          </form>

          {/* Sign Up Link (Added ref for stagger) */}
          <p
            className='text-center text-gray-100 mt-8'
            ref={(el) => (inputRefs.current[5] = el)}
          >
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className='text-primary font-semibold hover:underline cursor-pointer'
            >
              Sign up for free
            </span>
          </p>

          {/* Admin Login Link (Added ref for stagger) */}
          <p
            className='text-center text-gray-100 mt-4'
            ref={(el) => (inputRefs.current[6] = el)}
          >
            Are you an admin?{" "}
            <span
              onClick={() => {
                setCurrentPage("admin-login");
                resetForm();
              }}
              className='text-primary font-semibold hover:underline cursor-pointer'
            >
              Admin login
            </span>
          </p>
        </div>

        {/* Right Side - Image with Quote (Added imageRef) */}
        <div
          ref={imageRef} // Ref added here
          className='hidden h-screen lg:flex w-full lg:w-1/2 bg-gradient-to-br from-teal-400 via-teal-500 to-primary relative overflow-hidden'
        >
          <img
            src='https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=800&fit=crop'
            alt='Yoga practice'
            className='w-full h-full object-cover opacity-60'
          />
          <div className='absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-teal-900 via-transparent to-transparent p-8'>
            <div className='text-center max-w-md'>
              <p className='text-white text-2xl lg:text-4xl font-light italic mb-8 leading-relaxed'>
                "Yoga is the journey of the self, through the self, to the
                self."
              </p>
              <p className='text-teal-100 text-lg'>— The Bhagavad Gita</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- ADMIN LOGIN VIEW ---
  return (
    <div className='w-full min-h-screen flex flex-col lg:flex-row bg-gray-50'>
      {/* Left Side - Form Container (Added formRef) */}
      <div
        ref={formRef} // Ref added here
        className='w-full lg:w-1/2 px-6 sm:px-8 lg:px-12 py-8 lg:py-0 flex flex-col justify-center bg-dark relative z-10' // z-10 added
      >
        <div
          onClick={() => navigate("/")}
          className='flex items-center gap-2 mb-8 lg:mb-16 cursor-pointer hover:opacity-80 transition'
        >
          <div className='w-10 h-10 bg-primary rounded-full flex items-center justify-center'>
            <span className='text-white font-bold text-lg'>Y</span>
          </div>
          <div className='flex gap-1'>
            <span className='font-bold text-xl text-white'>Yoga</span>
            <span className='font-bold text-xl text-primary'>Flow</span>
          </div>
        </div>

        {/* Form Header (Added ref for stagger) */}
        <div className='mb-8' ref={(el) => (inputRefs.current[0] = el)}>
          <h1 className='text-4xl lg:text-5xl font-bold text-white mb-3'>
            Admin Login
          </h1>
          <p className='text-gray-100 text-lg'>Access the admin dashboard</p>
        </div>

        {error && (
          <div className='mb-6 p-4 bg-red-100 border border-red-400 rounded-lg'>
            <p className='text-red-800 font-semibold'>{error}</p>
          </div>
        )}

        <form onSubmit={handleAdminSubmit}>
          <div className='space-y-6 '>
            {/* Email Input (Added ref for stagger) */}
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
                  placeholder='admin@yogaflow.com'
                  className='w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-gray-400'
                />
              </div>
            </div>

            {/* Password Input (Added ref for stagger) */}
            <div ref={(el) => (inputRefs.current[2] = el)}>
              <div className='flex items-center justify-between mb-3'>
                <label className='block text-white font-semibold'>
                  Password
                </label>
                <a
                  href='#forgot'
                  className='text-primary hover:underline text-sm font-semibold'
                >
                  Forgot password?
                </a>
              </div>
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
                  placeholder='Enter your password'
                  className='w-full pl-12 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-gray-200'
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-4 top-4 text-gray-400 hover:text-gray-100'
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Admin Login Button (Added ref for stagger) */}
            <button
              type='submit'
              disabled={loading}
              className='w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition duration-300 mt-8 disabled:opacity-50'
              ref={(el) => (inputRefs.current[3] = el)} // Ref added here
            >
              {loading ? "Logging in..." : "Admin Login"}
            </button>
          </div>
        </form>

        {/* User Login Link (Added ref for stagger) */}
        <p
          className='text-center text-gray-100 mt-8'
          ref={(el) => (inputRefs.current[4] = el)}
        >
          Not an admin?{" "}
          <span
            onClick={() => {
              setCurrentPage("user-login");
              resetForm();
            }}
            className='text-primary font-semibold hover:underline cursor-pointer'
          >
            User login
          </span>
        </p>
      </div>

      {/* Right Side - Image with Quote (Added imageRef) */}
      <div
        ref={imageRef} // Ref added here
        className='hidden h-screen lg:flex w-full lg:w-1/2 bg-gradient-to-br from-teal-400 via-teal-500 to-primary relative overflow-hidden'
      >
        <img
          src='https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=800&fit=crop'
          alt='Yoga practice'
          className='w-full h-full object-cover opacity-60'
        />
        <div className='absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-teal-900 via-transparent to-transparent p-8'>
          <div className='text-center max-w-md'>
            <p className='text-white text-2xl lg:text-4xl font-light italic mb-8 leading-relaxed'>
              "Leadership is about making others better as a result of your
              presence."
            </p>
            <p className='text-teal-100 text-lg'>— YogaFlow Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
