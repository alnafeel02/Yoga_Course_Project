import React, { useEffect, useState, useLayoutEffect } from "react";
import { ArrowLeft, Clock, Users, Star, Check } from "lucide-react";
import { useParams } from "react-router-dom";
import API from "../api";
import axios from "axios";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { toast } from "react-toastify";
gsap.registerPlugin(ScrollTrigger);

const DetailSkeleton = () => (
  <div className='w-full bg-dark animate-pulse'>
    {/* Header Placeholder */}
    <div className='bg-dark border-b border-gray-700 py-4 h-16'></div>

    <div className='bg-gray-800'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
          {/* Left Content Skeleton */}
          <div className='lg:col-span-2'>
            <div className='h-8 w-32 bg-gray-700 rounded-full mb-4'></div>
            <div className='h-12 w-3/4 bg-gray-700 rounded mb-4'></div>
            <div className='h-20 w-full bg-gray-700 rounded mb-6'></div>

            <div className='flex gap-6 mb-8'>
              <div className='h-12 w-24 bg-gray-700 rounded'></div>
              <div className='h-12 w-24 bg-gray-700 rounded'></div>
              <div className='h-12 w-24 bg-gray-700 rounded'></div>
            </div>

            {/* Session Grid Placeholder */}
            <div className='bg-gray-700 rounded-lg p-8 space-y-4'>
              <div className='h-8 w-1/2 bg-gray-600 rounded mb-6'></div>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className='h-20 bg-gray-600 rounded-lg'></div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar Skeleton */}
          <div className='lg:col-span-1'>
            <div className='bg-gray-700 rounded-lg overflow-hidden shadow-xl'>
              <div className='h-48 bg-gray-600 w-full'></div>
              <div className='p-6 space-y-6'>
                <div className='h-10 w-1/2 bg-gray-600 rounded'></div>
                <div className='h-12 w-full bg-gray-600 rounded-lg'></div>
                <div className='space-y-3'>
                  <div className='h-4 w-full bg-gray-600 rounded'></div>
                  <div className='h-4 w-full bg-gray-600 rounded'></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const CourseDetailPage = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSessions, setSelectedSessions] = useState({});
  const parsePrice = (price) => {
    if (typeof price === "string") {
      return parseFloat(price.replace(/[^0-9.]/g, ""));
    }
    return parseFloat(price) || 0;
  };
  const weeklyClasses = [
    { day: "Monday", time: "7:00 AM", availability: 12 },
    { day: "Tuesday", time: "6:00 PM", availability: 5 },
    { day: "Wednesday", time: "7:00 AM", availability: 15 },
    { day: "Thursday", time: "6:00 PM", availability: 8 },
    { day: "Friday", time: "5:30 PM", availability: 3 },
    { day: "Saturday", time: "9:00 AM", availability: 2 },
    { day: "Sunday", time: "10:00 AM", availability: 18 },
  ];

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/api/courses/${id}`);
      if (res.data.success) {
        setCourse(res.data.course);
      }
    } catch (error) {
      console.error("Error fetching course:", error);
    } finally {
      setLoading(false);
    }
  };

  // --- FIXED GSAP Animation Logic using useLayoutEffect ---
  useLayoutEffect(() => {
    let ctx;

    // Only run animation after data is loaded
    if (!loading && course) {
      ctx = gsap.context(() => {

        const contentBlocks = gsap.utils.toArray([
          ".hero-content-block",
          ".key-info-cards",
          ".sessions-section",
          ".instructor-section",
          ".learn-section",
          ".includes-section",
          ".sidebar-card",
        ]);

        const headerIntro = gsap.utils.toArray([
          ".header-intro-element-1", // Level
          ".header-intro-element-2", // Title
        ]);

        gsap.set(contentBlocks, { opacity: 0, y: 30 });
        gsap.set(headerIntro, { opacity: 0, y: -20 });

        gsap.to(headerIntro, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
        });
        gsap.to(contentBlocks, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        });
      });
    }

    // Cleanup function
    return () => ctx && ctx.revert();
  }, [loading, course]);
  // --- END GSAP Animation Logic ---

  if (loading) {
    return <DetailSkeleton />;
  }
  if (!course) {
    return (
      <div className='text-center py-20 text-gray-100 text-xl'>
        Course not found
      </div>
    );
  }

  const toggleSessionSelection = (day) => {
    setSelectedSessions((prev) => ({
      ...prev,
      [day]: !prev[day],
    }));
  };

  const selectedSessionsCount =
    Object.values(selectedSessions).filter(Boolean).length;
  const totalCost = (parsePrice(course.price) * selectedSessionsCount) / 4; // Prorated cost

  const handleEnroll = async () => {
    try {
      if (selectedSessionsCount === 0) {
        alert("Please select at least one session to enroll.");
        return;
      }
      // Get logged-in user
      const currentUser = JSON.parse(localStorage.getItem("user"));
      console.log(currentUser);
      if (!currentUser) {
        alert("Please login first to enroll.");
        return;
      }

      if (!course || !course._id) {
        alert("Course data is not loaded properly.");
        return;
      }

      // Call enrollment API
      const res = await axios.post("http://localhost:5000/api/enrollments", {
        userId: currentUser.id,
        courseId: course._id,
        selectedSessions,
      });

      if (res.data.success) {
        toast.success(
          `Successfully enrolled in: ${
            course.title
          }\nProrated Price: $${totalCost.toFixed(2)}`
        );
        // Update student count in UI
        setCourse((prev) => ({
          ...prev,
          students: (parseInt(prev.students) || 0) + 1,
        }));
        setSelectedSessions({});
      }
    } catch (error) {
      console.error("Enrollment error:", error || error.message);
      toast.error(error.response?.data?.message || "Error enrolling in course");
    }
  };

  const handleBackClick = () => {
    window.history.back();
  };

  return (
    <div className='w-full bg-dark'>
      {/* Header (No animation needed, as it's sticky/global) */}
      <header className='bg-dark border-b border-gray-200 sticky top-0 z-40'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between'>
          <button
            onClick={handleBackClick}
            className='flex items-center gap-2 text-primary hover:text-teal-700 font-semibold transition'
          >
            <ArrowLeft size={20} />
            Back to Courses
          </button>
          <div className='flex items-center gap-2'>
            <div className='w-10 h-10 bg-primary rounded-full flex items-center justify-center'>
              <span className='text-white font-bold'>Y</span>
            </div>
            <span className='font-bold text-lg text-primary'>YogaFlow</span>
          </div>
        </div>
      </header>

      {/* Course Hero Section */}
      <div className='bg-gray-800'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            {/* Left Content */}
            <div className='lg:col-span-2'>
              {/* Animation Target 1: Level Badge */}
              <div className='header-intro-element-1 inline-flex items-center gap-2 bg-teal-100 px-4 py-2 rounded-full mb-4'>
                <span className='text-primary font-semibold text-sm'>
                  {course.level}
                </span>
              </div>

              {/* Animation Target 2: Title */}
              <h1 className='header-intro-element-2 text-4xl lg:text-5xl font-bold text-white mb-4'>
                {course.title}
              </h1>

              {/* Animation Target 3: Description */}
              <p className='hero-content-block text-gray-300 text-lg mb-6 leading-relaxed'>
                {course.description}
              </p>

              {/* Animation Target 4: Key Info Cards */}
              <div className='key-info-cards flex flex-wrap gap-6 mb-8'>
                <div className='flex items-center gap-2'>
                  <Clock size={20} className='text-primary' />
                  <div>
                    <p className='text-sm text-gray-200'>Duration</p>
                    <p className='font-semibold text-gray-100'>
                      {course.duration}
                    </p>
                  </div>
                </div>
                <div className='flex items-center gap-2'>
                  <Users size={20} className='text-primary' />
                  <div>
                    <p className='text-sm text-gray-200'>Students</p>
                    <p className='font-semibold text-gray-100'>
                      {course.students}
                    </p>
                  </div>
                </div>
                <div className='flex items-center gap-2'>
                  <Star size={20} className='text-yellow-400 fill-yellow-400' />
                  <div>
                    <p className='text-sm text-gray-200'>Rating</p>
                    <p className='font-semibold text-gray-100'>
                      {course.rating}
                    </p>
                  </div>
                </div>
              </div>

            
              <div className='sessions-section bg-gray-700 rounded-lg p-8'>
                <h2 className='text-2xl font-bold text-gray-100 mb-6'>
                  Select Your Weekly Sessions
                </h2>
                <p className='text-gray-200 mb-6'>
                  Choose which days and times work best for you. All classes are
                  60 minutes each.
                </p>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                  {weeklyClasses.map((cls, idx) => (
                    <div
                      key={idx}
                      onClick={() => toggleSessionSelection(cls.day)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedSessions[cls.day]
                          ? "border-primary bg-dark hover:border-primary border-teal-300"
                          : " bg-dark hover:border-teal-300"
                      }`}
                    >
                      <div className='flex items-start justify-between'>
                        <div>
                          <h3 className='font-semibold text-gray-100'>
                            {cls.day}
                          </h3>
                          <p className='text-primary text-sm mt-1'>
                            {cls.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className='mt-6 p-4 bg-dark border border-blue-200 rounded-lg'>
                  <p className='text-blue-200 text-sm'>
                    <strong>Selected Sessions:</strong> {selectedSessionsCount}{" "}
                    per week
                    {selectedSessionsCount > 0 &&
                      ` • Prorated cost: $${totalCost.toFixed(2)}`}
                  </p>
                </div>
              </div>

              <div className='instructor-section bg-gray-700 rounded-lg p-6 mb-8 mt-8'>
                <h3 className='text-xl font-bold text-gray-100 mb-4'>
                  About the Instructor
                </h3>
                <div className='flex items-center gap-4'>
                  <div className='w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0'>
                    {course.instructor.charAt(0)}
                  </div>
                  <div>
                    <p className='font-semibold text-gray-100 text-lg'>
                      {course.instructor}
                    </p>
                    <p className='text-gray-200'>{course.instructorBio}</p>
                  </div>
                </div>
              </div>

          
              <div className='learn-section bg-gray-700 rounded-lg p-6 mb-8'>
                <h3 className='text-xl font-bold text-gray-100 mb-6'>
                  What You'll Learn
                </h3>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                  {course.whatYouLearn.map((item, index) => (
                    <div key={index} className='flex items-start gap-3'>
                      <span className='text-primary font-bold text-2xl flex-shrink-0 mt-0.5'>
                        ✓
                      </span>
                      <p className='text-gray-300'>{item}</p>
                    </div>
                  ))}
                </div>
              </div>

            
              <div className='includes-section bg-gray-700 rounded-lg p-6'>
                <h3 className='text-xl font-bold text-gray-100 mb-6'>
                  This Course Includes
                </h3>
                <div className='space-y-3'>
                  {course.includes.map((item, index) => (
                    <div key={index} className='flex items-center gap-3'>
                      <span className='text-primary font-bold text-2xl'>✓</span>
                      <p className='text-gray-300'>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className='lg:col-span-1'>
              <div className='sidebar-card sticky top-24 bg-gray-700 rounded-lg border border-gray-200 overflow-hidden shadow-xl'>
                <img
                  src={course.image}
                  alt={course.title}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6 space-y-6'>
                 
                  <div>
                    <p className='text-gray-200 text-sm mb-2'>Course Price</p>
                    <p className='text-4xl font-bold text-gray-100'>
                      $
                      {selectedSessionsCount > 0
                        ? totalCost.toFixed(2)
                        : parsePrice(course.price).toFixed(2)}
                    </p>
                  </div>
                  <button
                    onClick={handleEnroll}
                    className='w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition duration-300'
                  >
                    Enroll Now
                  </button>

                  <p className='text-gray-200 text-sm text-center'>
                    ✓ 30-day money-back guarantee
                  </p>
                  <div className='border-t border-gray-200'></div>
                  <div className='space-y-4'>
                    <div className='flex items-start gap-3'>
                      <Clock
                        size={18}
                        className='text-gray-300 mt-1 flex-shrink-0'
                      />
                      <div>
                        <p className='text-xs text-gray-100'>Schedule</p>
                        <p className='text-sm text-gray-300 font-medium'>
                          {course.schedule}
                        </p>
                      </div>
                    </div>
                    <div className='flex items-start gap-3'>
                      <Users
                        size={18}
                        className='text-gray-300 mt-1 flex-shrink-0'
                      />
                      <div>
                        <p className='text-xs text-gray-100'>
                          Enrolled Students
                        </p>
                        <p className='text-sm text-gray-300 font-medium'>
                          {course.students}
                        </p>
                      </div>
                    </div>
                    <div className='flex items-start gap-3'>
                      <Star
                        size={18}
                        className='text-yellow-400 fill-yellow-400 mt-1 flex-shrink-0'
                      />
                      <div>
                        <p className='text-xs text-gray-100'>Course Rating</p>
                        <p className='text-sm text-gray-300 font-medium'>
                          {course.rating}/5 stars
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
