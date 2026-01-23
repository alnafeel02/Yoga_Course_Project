import React, { useState, useEffect } from "react";
import { Clock, Users, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { gsap } from "gsap"; // Ensure GSAP is imported correctly
import { ScrollTrigger } from "gsap/ScrollTrigger"; // Ensure ScrollTrigger is imported

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);
const CourseSkeleton = () => (
  <div className='bg-gray-800 rounded-2xl overflow-hidden shadow-lg w-full sm:w-80 lg:w-96 animate-pulse'>
    {/* Image Placeholder */}
    <div className='h-48 lg:h-56 bg-gray-700'></div>

    {/* Content Placeholder */}
    <div className='p-6 lg:p-8'>
      <div className='h-6 bg-gray-700 rounded w-3/4 mb-4'></div>
      <div className='space-y-2 mb-6'>
        <div className='h-4 bg-gray-700 rounded w-full'></div>
        <div className='h-4 bg-gray-700 rounded w-5/6'></div>
      </div>

      {/* Stats Placeholder */}
      <div className='flex items-center gap-6 mb-6 pb-6 border-b border-gray-700'>
        <div className='h-4 bg-gray-700 rounded w-12'></div>
        <div className='h-4 bg-gray-700 rounded w-12'></div>
        <div className='h-4 bg-gray-700 rounded w-12'></div>
      </div>

      {/* Button Placeholder */}
      <div className='h-12 bg-gray-700 rounded-lg w-full'></div>
    </div>
  </div>
);

const CoursesSection = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // Fetch courses
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const res = await API.get("/api/courses");
        if (res.data.success) {
          setCourses(res.data.courses);
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewCourse = (courseId) => {
    navigate(`/course/${courseId}`);
  };

  // --- GSAP Scroll-Trigger Animation ---
  useEffect(() => {
    // 1. Ensure ScrollTrigger is ready and we have courses to animate
    if (!loading && filteredCourses.length > 0) {
      // 2. Clear any old ScrollTrigger instances to prevent conflicts on data changes
      ScrollTrigger.getAll().forEach((st) => st.kill());

      const cards = gsap.utils.toArray(".course-card");

      // 3. Animate each card individually using its own ScrollTrigger
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            // Start State: completely hidden, slightly scaled down, and pushed below
            opacity: 0,
            y: 70,
            scale: 0.9,
          },
          {
            // End State: fully visible, original position, and scale
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.0, // Smooth duration
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              // Start the animation when the top of the card hits 90% down the viewport
              start: "top 90%",
              // Ensures the animation reverses smoothly if the user scrolls back up
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }
  }, [loading, filteredCourses]); // Re-run effect when courses finish loading or are filtered
  // --- END GSAP Animation ---

 if (loading) {
   return (
     <section className='w-full bg-gradient-to-br from-gray-700 to-gray-900 py-16 lg:py-24'>
       <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
         {/* Same Header as main UI */}
         <div className='text-center mb-12 lg:mb-16'>
           <p className='text-teal-500 font-semibold text-xl mb-4'>
             Our Courses
           </p>
           <h2 className='text-4xl text-white lg:text-5xl font-bold mb-6'>
             Transform Your Practice
           </h2>
         </div>

         {/* Skeleton Grid (Showing 3 cards as placeholders) */}
         <div className='flex flex-wrap gap-6 lg:gap-8 justify-center'>
           {[1, 2, 3].map((n) => (
             <CourseSkeleton key={n} />
           ))}
         </div>
       </div>
     </section>
   );
 }

  return (
    <section
      name='courses'
      className='w-full bg-gradient-to-br from-gray-700 to-gray-900 py-16 lg:py-24'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Header Section */}
        <div className='text-center mb-12 lg:mb-16'>
          <p className='text-teal-500  font-semibold text-xl mb-4'>
            Our Courses
          </p>
          <h2 className='text-4xl text-white lg:text-5xl font-bold text-dark mb-6'>
            Transform Your Practice
          </h2>
          <p className='text-dark text-white text-base lg:text-lg max-w-2xl mx-auto'>
            Explore our carefully crafted courses designed for every level. From
            beginners to advanced practitioners, find your perfect path.
          </p>
        </div>

        {/* Search Bar */}
        <div className='mb-12 text-white flex justify-center'>
          <input
            type='text'
            placeholder='Search courses...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='w-full max-w-md px-6 py-3 border-2 border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 text-dark'
          />
        </div>

        {/* Courses Grid */}
        <div className='flex flex-wrap gap-6 lg:gap-8 justify-center'>
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <div
                key={course._id}
                // --- IMPORTANT: Keep the 'course-card' class for GSAP targeting ---
                className='course-card bg-dark rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 w-full sm:w-80 lg:w-96'
              >
                {/* Image Container */}
                <div className='relative h-48 lg:h-56 overflow-hidden bg-gray-300'>
                  <img
                    src={course.image}
                    alt={course.title}
                    className='w-full h-full object-cover hover:scale-105 transition-transform duration-300'
                  />
                  {/* Level Badge */}
                  <div className='absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold'>
                    {course.level}
                  </div>
                  {/* Price Badge */}
                  <div className='absolute top-4 right-4 bg-dark text-white px-3 py-1 rounded-full text-sm font-bold'>
                    {course.price}
                  </div>
                </div>

                {/* Content Container */}
                <div className='p-6 lg:p-8'>
                  <h3 className='text-2xl font-bold text-white mb-3'>
                    {course.title}
                  </h3>
                  <p className='text-gray-100 text-sm lg:text-base mb-6 leading-relaxed line-clamp-2'>
                    {course.description}
                  </p>

                  {/* Stats */}
                  <div className='flex items-center gap-6 mb-6 pb-6 border-b border-gray-200'>
                    <div className='flex items-center gap-2'>
                      <Clock size={18} className='text-gray-300' />
                      <span className='text-gray-100 text-sm'>
                        {course.duration}
                      </span>
                    </div>
                    <div className='flex items-center gap-2'>
                      <Users size={18} className='text-gray-300' />
                      <span className='text-gray-100 text-sm'>
                        {course.students}
                      </span>
                    </div>
                    <div className='flex items-center gap-2'>
                      <Star
                        size={18}
                        className='text-yellow-400 fill-yellow-400'
                      />
                      <span className='text-gray-100 text-sm'>
                        {course.rating}
                      </span>
                    </div>
                  </div>

                  {/* View Course Button */}
                  <button
                    onClick={() => handleViewCourse(course._id)}
                    className='w-full border-2 border-primary text-primary py-3 rounded-lg font-semibold hover:bg-teal-800 hover:text-white transition duration-300'
                  >
                    View Course
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className='col-span-full text-center py-12'>
              <p className='text-gray-600 text-lg'>
                No courses found matching "{searchTerm}"
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
