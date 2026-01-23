import React, { useState, useLayoutEffect, useRef } from "react";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  CheckCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import gsap from "gsap";
import API from "../api"
import { toast } from "react-toastify";

const BookSlotPage = () => {
  const navigate = useNavigate();
  const componentRoot = useRef(null); // Ref for GSAP scoping

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    course: "",
    selectedDate: "",
    selectedTime: "",
    notes: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

 

  // --- GSAP Implementation (Zero changes to your existing structure) ---
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".gsap-card", {
        y: 40,
        opacity: 0,
        duration: 1,
      }).from(
        ".gsap-item",
        {
          y: 20,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
        },
        "-=0.5"
      );
    }, componentRoot);

    return () => ctx.revert();
  }, []);

  const courses = [
    { id: 1, name: "Yoga for Beginners", instructor: "Sarah Mitchell" },
    { id: 2, name: "Vinyasa Flow Mastery", instructor: "Michael Chen" },
    { id: 3, name: "Advanced Yoga", instructor: "Emma Rodriguez" },
    { id: 4, name: "Meditation & Mindfulness", instructor: "John Wilson" },
  ];

  const allTimeSlots = [
    "6:00 AM",
    "7:00 AM",
    "8:00 AM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDateChange = async (e) => {
    const date = e.target.value;
    setFormData((prev) => ({
      ...prev,
      selectedDate: date,
      selectedTime: "",
    }));

    if (formData.course && date) {
      await fetchAvailableSlots(formData.course, date);
    }
  };

  const handleCourseChange = async (e) => {
    const course = e.target.value;
    setFormData((prev) => ({
      ...prev,
      course,
      selectedTime: "",
    }));

    if (formData.selectedDate && course) {
      await fetchAvailableSlots(course, formData.selectedDate);
    }
  };

  const fetchAvailableSlots = async (course, date) => {
    try {
      setLoadingSlots(true);
      const response = await API.get(
        `/api/bookings/available-slots`,
        {
          params: { course, date },
        }
      );

      if (response.data.success) {
        setAvailableSlots(response.data.availableSlots);
      }
    } catch (error) {
      console.error("Error fetching available slots:", error);
      setAvailableSlots(allTimeSlots);
    } finally {
      setLoadingSlots(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.course ||
      !formData.selectedDate ||
      !formData.selectedTime
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      setLoading(true);
      const response = await API.post(`/api/bookings`, {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        course: formData.course,
        selectedDate: formData.selectedDate,
        selectedTime: formData.selectedTime,
        notes: formData.notes,
      });

      if (response.data.success) {
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
          navigate("/");
        }, 3000);
      }
    } catch (error) {
      console.error("Booking error:", error);
      toast.error(
        error.response?.data?.message || "Error booking slot: " + error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      ref={componentRoot}
      className='min-h-screen bg-gradient-to-br from-gray-700 to-gray-900'
    >
      <header className='bg-dark border-b border-gray-200 sticky top-0 z-40'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between'>
          <button
            onClick={() => navigate("/")}
            className='flex items-center gap-2 text-primary hover:text-teal-700 font-semibold transition'
          >
            <ArrowLeft size={20} />
            Back
          </button>
          <div className='flex items-center gap-2'>
            <div className='w-10 h-10 bg-primary rounded-full flex items-center justify-center'>
              <span className='text-white font-bold'>Y</span>
            </div>
            <span className='font-bold text-lg text-primary'>YogaFlow</span>
          </div>
        </div>
      </header>

      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='gsap-card bg-dark rounded-lg shadow-lg p-8 md:p-12'>
          <h1 className='gsap-item text-4xl font-bold text-white mb-2'>
            Book Your Yoga Slot
          </h1>
          <p className='gsap-item text-gray-400 text-lg mb-8'>
            Reserve your spot in your favorite yoga class
          </p>

          <div className='space-y-8'>
            <div className='space-y-6'>
              <h2 className='gsap-item text-2xl font-bold text-white border-b-2 border-primary pb-3'>
                Personal Information
              </h2>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div className='gsap-item'>
                  <label className='block text-sm font-semibold text-white mb-3'>
                    Full Name *
                  </label>
                  <div className='relative'>
                    <User
                      size={20}
                      className='absolute left-3 top-3.5 text-gray-400'
                    />
                    <input
                      type='text'
                      name='fullName'
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder='Enter your full name'
                      className='w-full pl-10 pr-4 py-3 border text-gray-50 placeholder:text-gray-400 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
                    />
                  </div>
                </div>

                <div className='gsap-item'>
                  <label className='block text-sm font-semibold text-white mb-3'>
                    Email *
                  </label>
                  <div className='relative'>
                    <Mail
                      size={20}
                      className='absolute left-3 top-3.5 text-gray-400'
                    />
                    <input
                      type='email'
                      name='email'
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder='Enter your email'
                      className='w-full pl-10 pr-4 py-3 border text-gray-50 placeholder:text-gray-400 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
                    />
                  </div>
                </div>

                <div className='md:col-span-2 gsap-item'>
                  <label className='block text-sm font-semibold text-white mb-3'>
                    Phone Number *
                  </label>
                  <div className='relative'>
                    <Phone
                      size={20}
                      className='absolute left-3 top-3.5 text-gray-400'
                    />
                    <input
                      type='tel'
                      name='phone'
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder='Enter your phone number'
                      className='w-full pl-10 pr-4 py-3 border text-gray-50 placeholder:text-gray-400 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className='space-y-6'>
              <h2 className='gsap-item text-2xl font-bold text-white border-b-2 border-primary pb-3'>
                Booking Details
              </h2>

              <div className='gsap-item'>
                <label className='block text-sm font-semibold text-white mb-3'>
                  Select Course *
                </label>
                <select
                  name='course'
                  value={formData.course}
                  onChange={handleCourseChange}
                  className='w-full px-4 py-3 border text-gray-50 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
                >
                  <option value='' className='bg-dark'>
                    -- Choose a course --
                  </option>
                  {courses.map((course) => (
                    <option
                      key={course.id}
                      value={course.name}
                      className='bg-dark'
                    >
                      {course.name} - {course.instructor}
                    </option>
                  ))}
                </select>
              </div>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div className='gsap-item'>
                  <label className='block text-sm font-semibold text-white mb-3'>
                    Select Date *
                  </label>
                  <div className='relative'>
                    <Calendar
                      size={20}
                      className='absolute left-3 top-3.5 text-gray-400 pointer-events-none'
                    />
                    <input
                      type='date'
                      name='selectedDate'
                      value={formData.selectedDate}
                      onChange={handleDateChange}
                      className='w-full pl-10 pr-4 py-3 border text-gray-50 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
                    />
                  </div>
                </div>

                <div className='gsap-item'>
                  <label className='block text-sm font-semibold text-white mb-3'>
                    Select Time *{" "}
                    {loadingSlots && (
                      <span className='text-xs text-gray-500'>
                        (Loading...)
                      </span>
                    )}
                  </label>
                  <div className='relative'>
                    <Clock
                      size={20}
                      className='absolute left-3 top-3.5 text-gray-400'
                    />
                    <select
                      name='selectedTime'
                      value={formData.selectedTime}
                      onChange={handleInputChange}
                      disabled={
                        !formData.course ||
                        !formData.selectedDate ||
                        loadingSlots
                      }
                      className='w-full pl-10 pr-4 py-3 border text-gray-50 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-800'
                    >
                      <option value='' className='bg-dark'>
                        -- Choose a time --
                      </option>
                      {(availableSlots.length > 0
                        ? availableSlots
                        : allTimeSlots
                      ).map((time) => (
                        <option key={time} className='bg-dark' value={time}>
                          {time}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className='gsap-item'>
              <label className='block text-sm font-semibold text-white mb-3'>
                Additional Notes
              </label>
              <textarea
                name='notes'
                value={formData.notes}
                onChange={handleInputChange}
                placeholder='Any special requests or medical conditions we should know about?'
                rows='4'
                className='w-full px-4 py-3 border text-gray-50 placeholder:text-gray-400 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
              />
            </div>

            <div className='flex gap-4 pt-8 gsap-item'>
              <button
                onClick={() => navigate("/")}
                className='flex-1 px-6 py-3 border-2 border-gray-300 text-white rounded-lg font-semibold hover:bg-gray-800 transition'
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className='flex-1 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-teal-700 transition disabled:opacity-50'
              >
                {loading ? "Booking..." : "Book Slot"}
              </button>
            </div>
          </div>
        </div>
        {isSubmitted && (
          <div className='mb-8 bg-green-50 border-2 border-green-200 rounded-lg p-6 flex items-center gap-4'>
            <CheckCircle size={32} className='text-green-600 flex-shrink-0' />
            <div>
              <h3 className='text-lg font-bold text-green-900'>
                Slot Booked Successfully!
              </h3>
              <p className='text-green-700'>
                Your booking has been confirmed. Redirecting you home...
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookSlotPage;
