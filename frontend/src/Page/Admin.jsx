import React, { useState, useEffect, useLayoutEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  LogOut,
  BarChart3,
  Users,
  BookOpen,
  MessageSquare,
  Settings,
  Home,
  Eye,
  EyeOff,
  TrendingUp,
  PieChart,
  Plus,
  Edit2,
  Trash2,
  Check,
  Calendar,
  Bell
} from "lucide-react";
// --- GSAP Imports ---
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import API from "../api";
// --------------------

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loginActivity, setLoginActivity] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);

 const apiCall = async (method, endpoint, data = null) => {
   try {
     const response = await API({
       method,
       url: endpoint, // No need for API_BASE_URL here; Axios uses the one in api.js
       data,
       headers: {
         Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
       },
     });
     return response.data;
   } catch (error) {
     const message = error.response?.data?.message || "Something went wrong";
     throw new Error(message);
   }
 };


  const [formData, setFormData] = useState({
    title: "",
    level: "Beginner",
    price: "",
    description: "",
    fullDescription: "",
    whatYouLearn: "",
    includes: "",
    instructorBio: "",
    schedule: "",
    duration: "",
    instructor: "Expert Instructor",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=300&fit=crop",
    status: "Active",
    students: "0",
    rating: "5",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(formData.image);

  const totalRevenue = enrollments.reduce((sum, c) => {
    // Remove any non-digit characters and parse as float
    const price = c.proratedPrice
      ? parseFloat(c.proratedPrice.toString().replace(/[^0-9.]/g, ""))
      : 0;
    return sum + (isNaN(price) ? 0 : price);
  }, 0);
  const parseStudents = (value) => {
    if (!value) return 0;

    const str = value.toString().toUpperCase().trim();

    if (str.endsWith("K")) {
      return parseFloat(str.replace("K", "")) * 1000;
    }

    if (str.endsWith("M")) {
      return parseFloat(str.replace("M", "")) * 1000000;
    }

    const num = parseInt(str);
    return isNaN(num) ? 0 : num;
  };

  const statsData = [
    {
      label: "Total Users",
      value: loginActivity.length.toString(),
      icon: Users,
      color: "bg-blue-100",
      textColor: "text-blue-600",
    },
    {
      label: "Active Courses",
      value: courses.filter((c) => c.status === "Active").length.toString(),
      icon: BookOpen,
      color: "bg-green-100",
      textColor: "text-green-600",
    },
    {
      label: "Total Revenue",
      value: "$" + totalRevenue.toLocaleString(),
      icon: TrendingUp,
      color: "bg-purple-100",
      textColor: "text-purple-600",
    },
    {
      label: "Total Students",
      value: courses
        .reduce((sum, c) => sum + parseStudents(c.students), 0)
        .toLocaleString(),
      icon: MessageSquare,
      color: "bg-orange-100",
      textColor: "text-orange-600",
    },
  ];

  const sidebarItems = [
    { icon: Home, label: "Overview", id: "overview" },
    { icon: Users, label: "Login Activity", id: "login-activity" },
    { icon: BookOpen, label: "Courses", id: "courses" },
    { icon: TrendingUp, label: "Enrollments", id: "enrollments" },
    { icon: Calendar, label: "Bookings", id: "bookings" },
  ];

  useEffect(() => {
    if (activeTab === "courses") {
      fetchCourses();
    }
    if (activeTab === "enrollments") {
      fetchEnrollments();
    }
    if (activeTab === "login-activity") fetchLoginActivity();
    if (activeTab === "bookings") fetchBookings();
  }, [activeTab]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin");
    navigate("/signin");
  };

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await apiCall("GET", "/api/courses");
      if (res.success) {
        setCourses(res.courses);
      }
    } catch (error) {
      console.error("Error fetching courses:", error);
      alert("Error loading courses: " + error.message);
    } finally {
      setLoading(false);
    }
  };
  const fetchEnrollments = async () => {
    try {
      setLoading(true);
      const res = await apiCall("GET", "/api/enrollments"); // backend endpoint
      if (res.success) {
        setEnrollments(res.enrollments);
      }
    } catch (error) {
      console.error("Error fetching enrollments:", error);
      alert("Error loading enrollments: " + error.message);
    } finally {
      setLoading(false);
    }
  };
  const fetchLoginActivity = async () => {
    try {
      setLoading(true);
      const res = await apiCall("GET", "/api/login-activity");
      if (res.success) {
        setLoginActivity(res.logs);
      }
    } catch (err) {
      alert("Error fetching login activity: " + err.message);
    } finally {
      setLoading(false);
    }
  };
  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await apiCall("GET", "/api/bookings");
      if (res.success) {
        setBookings(res.bookings);
      }
    } catch (error) {
      console.error("Error fetching bookings:", error);
      alert("Error loading bookings: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBooking = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?"))
      return;

    try {
      setLoading(true);
      await apiCall("DELETE", `/api/bookings/${id}`);
      alert("Booking deleted successfully!");
      fetchBookings();
    } catch (error) {
      alert("Error deleting booking: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const updateBookingStatus = async (id, status) => {
    try {
      setLoading(true);
      await apiCall("PUT", `/api/bookings/${id}/status`, {
        bookingStatus: status,
      });
      alert("Booking status updated successfully!");
      fetchBookings();
    } catch (error) {
      alert("Error updating booking: " + error.message);
    } finally {
      setLoading(false);
    }
  };
  
const fetchUnreadNotifications = async () => {
  try {
    const res = await apiCall("GET", "/api/notifications/unread");
    if (res.success) {
      setNotifications(res.notifications);
      setUnreadCount(res.unreadCount);
    }
  } catch (error) {
    console.error("Error fetching notifications:", error);
  }
};

const markNotificationAsRead = async (id) => {
  try {
    await apiCall("PUT", `/api/notifications/${id}/read`);
    fetchUnreadNotifications(); // Refresh notifications
  } catch (error) {
    console.error("Error marking notification as read:", error);
  }
};

const deleteNotification = async (id) => {
  try {
    await apiCall("DELETE", `/api/notifications/${id}`);
    fetchUnreadNotifications(); // Refresh notifications
  } catch (error) {
    console.error("Error deleting notification:", error);
  }
};
useEffect(() => {
  fetchUnreadNotifications(); 
  const interval = setInterval(() => {
    fetchUnreadNotifications();
  }, 30000);

  return () => clearInterval(interval);
}, []);


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOpenModal = (course = null) => {
    if (course) {
      setFormData({
        title: course.title,
        level: course.level,
        price: course.price.toString(),
        description: course.description,
        includes: Array.isArray(course.includes)
          ? course.includes.join(", ")
          : course.includes,

        whatYouLearn: Array.isArray(course.whatYouLearn)
          ? course.whatYouLearn.join(", ")
          : course.whatYouLearn,

        instructorBio: course.instructorBio,
        schedule: course.schedule,
        duration: course.duration,
        instructor: course.instructor,
        image: course.image,
        status: course.status,
        students: course.students,
        rating: course.rating,
      });
      setPreviewImage(course.image);
      setSelectedFile(null);
      setEditingId(course._id);
    } else {
      setFormData({
        title: "",
        level: "Beginner",
        price: "",
        description: "",
        whatYouLearn: "",
        includes: "",
        instructorBio: "",
        schedule: "",
        duration: "",
        instructor: "Expert Instructor",
        image:
          "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=300&fit=crop",
        status: "Active",
        students: "0",
        rating: "5",
      });
      setPreviewImage(
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=300&fit=crop"
      );
      setSelectedFile(null);
      setEditingId(null);
    }
    setShowModal(true);
  };
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const handleSaveCourse = async () => {
    if (
      !formData.title ||
      !formData.price ||
      !formData.description ||
      !formData.duration
    ) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      setLoading(true);
      const form = new FormData();

      // Append fields
      form.append("title", formData.title);
      form.append("level", formData.level);
      form.append("price", formData.price);
      form.append("description", formData.description);
      form.append("duration", formData.duration);
      form.append("students", formData.students);
      form.append("rating", formData.rating);
      form.append("instructor", formData.instructor);
      form.append("instructorBio", formData.instructorBio);
      form.append("schedule", formData.schedule);
      form.append("status", formData.status);

      form.append(
        "whatYouLearn",
        JSON.stringify(
          Array.isArray(formData.whatYouLearn)
            ? formData.whatYouLearn
            : formData.whatYouLearn.split(",").map((s) => s.trim())
        )
      );

      form.append(
        "includes",
        JSON.stringify(
          Array.isArray(formData.includes)
            ? formData.includes
            : formData.includes.split(",").map((s) => s.trim())
        )
      );

      // Append file if selected
      if (selectedFile) {
        form.append("image", selectedFile);
      }

      if (editingId) {
        await apiCall("PUT", `/api/courses/${editingId}`, form);
        alert("Course updated successfully!");
      } else {
        await apiCall("POST", "/api/courses", form);
        alert("Course created successfully!");
      }
      fetchCourses();
      handleCloseModal();
    } catch (error) {
      alert("Error saving course: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCourse = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      setLoading(true);
      await apiCall("DELETE", `/api/courses/${id}`);
      alert("Course deleted successfully!");
      fetchCourses();
    } catch (error) {
      alert("Error deleting course: " + error.message);
    } finally {
      setLoading(false);
    }
  };
  const handleDeleteEnrollment = async (id) => {
    if (!window.confirm("Are you sure you want to delete this enrollment?"))
      return;

    try {
      setLoading(true);
      await apiCall("DELETE", `/api/enrollments/${id}`);
      alert("Enrollment deleted successfully!");
      fetchEnrollments();
    } catch (error) {
      alert("Error deleting enrollment: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const recentUsers = loginActivity.slice(0, 5).map((log) => ({
    id: log._id,
    name: log.userId?.name || "Unknown User",
    email: log.userId?.email || "No Email",
    status: "Active",
    joinDate: new Date(log.createdAt).toLocaleDateString(),
  }));

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const allContentBlocks = gsap.utils.toArray([
        ".stats-card",
        ".chart-card",
        ".recent-users-table",
        ".manage-courses-header", // Header for Courses tab
        ".courses-table", // Table for Courses tab
        ".login-activity-table", // Table for Login tab
        ".enrollments-table",
        ".bookings-table" // Table for Enrollments tab
      ]);

      // 2. Set the initial state (hidden, slightly below position)
      gsap.set(allContentBlocks, {
        opacity: 0,
        y: 30,
      });

      // 3. Animate the elements to their final state
      gsap.to(allContentBlocks, {
        opacity: 1,
        y: 0,
        duration: 0.7, // Slightly longer duration for a smoother feel
        stagger: 0.1, // Stagger the animation of elements
        ease: "power3.out", // Smooth easing function
      });
    }, ".main-content-area"); // Scope the context to the main content area

    // Cleanup function
    return () => ctx.revert();
  }, [activeTab]);
  // --- END GSAP Animation Logic ---

  return (
    <div className='flex h-screen bg-gray-50'>
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-gray-900 text-white transition-all duration-300 fixed h-full z-40 overflow-y-auto`}
      >
        {/* Logo */}
        <div className='flex items-center justify-between p-6 border-b border-gray-800'>
          {sidebarOpen && (
            <div className='flex items-center gap-2'>
              <div className='w-8 h-8 bg-primary rounded-full flex items-center justify-center'>
                <span className='text-white font-bold text-sm'>Y</span>
              </div>
              <span className='font-bold text-lg'>YogaFlow</span>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className='p-2 hover:bg-gray-800 rounded-lg transition duration-300'
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Menu Items */}
        <nav className='p-4 space-y-2 mt-8'>
          {sidebarItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition duration-300 ${
                  activeTab === item.id
                    ? "bg-primary text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <IconComponent size={20} />
                {sidebarOpen && (
                  <span className='font-medium'>{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className='absolute bottom-6 left-4 right-4'>
          <button
            onClick={handleLogout}
            className='w-full flex items-center gap-4 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition duration-300'
          >
            <LogOut size={20} />
            {sidebarOpen && <span className='font-medium'>Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div
        className={`${
          sidebarOpen ? "ml-64" : "ml-20"
        } flex-1 flex flex-col transition-all duration-300 overflow-hidden`}
      >
        {/* Top Header */}
        <header className='bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between flex-shrink-0'>
          <h1 className='text-2xl font-bold text-gray-900'>
            {sidebarItems.find((item) => item.id === activeTab)?.label ||
              "Dashboard"}
          </h1>
          <div className='flex items-center gap-4'>
            <input
              type='text'
              placeholder='Search...'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary w-48'
            />
            <div className='relative'>
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className='relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition'
              >
                <Bell size={24} />
                {unreadCount > 0 && (
                  <span className='absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold'>
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className='absolute right-0 mt-2 w-96 bg-white border border-gray-200 rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto'>
                  <div className='p-4 border-b border-gray-200'>
                    <h3 className='font-bold text-gray-900'>Notifications</h3>
                  </div>

                  {notifications.length > 0 ? (
                    <div className='divide-y divide-gray-200'>
                      {notifications.map((notification) => (
                        <div
                          key={notification._id}
                          className='p-4 hover:bg-gray-50 transition'
                        >
                          <div className='flex justify-between items-start'>
                            <div className='flex-1'>
                              <h4 className='font-semibold text-gray-900 text-sm'>
                                {notification.title}
                              </h4>
                              <p className='text-xs text-gray-600 mt-1'>
                                {notification.message}
                              </p>
                              <p className='text-xs text-gray-400 mt-2'>
                                {new Date(
                                  notification.createdAt
                                ).toLocaleString()}
                              </p>
                            </div>
                            <button
                              onClick={() =>
                                deleteNotification(notification._id)
                              }
                              className='text-red-600 hover:text-red-700 ml-2'
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          {!notification.isRead && (
                            <button
                              onClick={() =>
                                markNotificationAsRead(notification._id)
                              }
                              className='mt-2 text-xs text-primary hover:text-teal-700 font-medium'
                            >
                              Mark as read
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className='p-8 text-center text-gray-600'>
                      <p>No notifications</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className='w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold'>
              A
            </div>
          </div>
        </header>

        {/* Content Area - Added class 'main-content-area' for GSAP scope */}
        <main className='flex-1 overflow-auto p-6 main-content-area'>
          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <>
              {/* Added class 'stats-card' */}
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
                {statsData.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <div
                      key={index}
                      className='stats-card bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition duration-300'
                    >
                      <div className='flex items-center justify-between'>
                        <div>
                          <p className='text-gray-600 text-sm font-medium'>
                            {stat.label}
                          </p>
                          <p className='text-3xl font-bold text-gray-900 mt-2'>
                            {stat.value}
                          </p>
                        </div>
                        <div className={`${stat.color} p-4 rounded-lg`}>
                          <IconComponent size={24} className={stat.textColor} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Added class 'chart-card' */}
              <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8'>
                <div className='chart-card lg:col-span-2 bg-white rounded-lg p-6 border border-gray-200'>
                  <h2 className='text-xl font-bold text-gray-900 mb-6'>
                    Revenue Overview
                  </h2>
                  <div className='h-64 flex items-end justify-around gap-2'>
                    {[45, 38, 62, 52, 68, 55, 72].map((height, i) => (
                      <div
                        key={i}
                        className='flex-1 bg-gradient-to-t from-primary to-teal-400 rounded-t-lg'
                        style={{ height: `${height * 3}px` }}
                      ></div>
                    ))}
                  </div>
                </div>

                <div className='chart-card bg-white rounded-lg p-6 border border-gray-200'>
                  <h2 className='text-xl font-bold text-gray-900 mb-6'>
                    Statistics
                  </h2>
                  <div className='space-y-4'>
                    <div>
                      <div className='flex justify-between mb-2'>
                        <span className='text-sm font-medium text-gray-700'>
                          Completion Rate
                        </span>
                        <span className='text-sm font-bold text-gray-900'>
                          78%
                        </span>
                      </div>
                      <div className='w-full bg-gray-200 rounded-full h-2'>
                        <div
                          className='bg-primary h-2 rounded-full'
                          style={{ width: "78%" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Added class 'recent-users-table' */}
              <div className='recent-users-table bg-white rounded-lg border border-gray-200 overflow-hidden'>
                <div className='p-6 border-b border-gray-200'>
                  <h2 className='text-xl font-bold text-gray-900'>
                    Recent Users
                  </h2>
                </div>
                <div className='overflow-x-auto'>
                  <table className='w-full'>
                    <thead>
                      <tr className='bg-gray-50 border-b border-gray-200'>
                        <th className='px-6 py-3 text-left text-sm font-semibold text-gray-900'>
                          Name
                        </th>
                        <th className='px-6 py-3 text-left text-sm font-semibold text-gray-900'>
                          Status
                        </th>
                        <th className='px-6 py-3 text-left text-sm font-semibold text-gray-900'>
                          Join Date
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentUsers.map((user) => (
                        <tr
                          key={user.id}
                          className='border-b border-gray-200 hover:bg-gray-50'
                        >
                          <td className='px-6 py-4'>
                            <p className='text-sm font-medium text-gray-900'>
                              {user.name}
                            </p>
                            <p className='text-xs text-gray-500'>
                              {user.email}
                            </p>
                          </td>
                          <td className='px-6 py-4'>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                user.status === "Active"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-gray-100 text-gray-800"
                              }`}
                            >
                              {user.status}
                            </span>
                          </td>
                          <td className='px-6 py-4 text-sm text-gray-600'>
                            {user.joinDate}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* COURSES TAB */}
          {activeTab === "courses" && (
            <div className='space-y-6'>
              {/* Added class 'manage-courses-header' */}
              <div className='manage-courses-header flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>
                <div>
                  <h2 className='text-3xl font-bold text-gray-900'>
                    Manage Courses
                  </h2>
                  <p className='text-gray-600 mt-2'>
                    Add, edit, or remove courses
                  </p>
                </div>
                <button
                  onClick={() => handleOpenModal()}
                  className='bg-primary text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-teal-700 transition'
                >
                  <Plus size={20} />
                  Add New Course
                </button>
              </div>

              {/* Added class 'courses-table' */}
              <div className='courses-table bg-white rounded-lg border border-gray-200 overflow-hidden'>
                <div className='overflow-x-auto'>
                  <table className='w-full'>
                    <thead>
                      <tr className='bg-gray-50 border-b border-gray-200'>
                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                          Course Title
                        </th>
                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                          Level
                        </th>
                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                          Price
                        </th>
                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                          Duration
                        </th>
                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                          Status
                        </th>
                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCourses.length > 0 ? (
                        filteredCourses.map((course) => (
                          <tr
                            key={course._id}
                            className='border-b border-gray-200 hover:bg-gray-50'
                          >
                            <td className='px-6 py-4'>
                              <p className='text-sm font-medium text-gray-900'>
                                {course.title}
                              </p>
                              <p className='text-xs text-gray-500'>
                                {course.description
                                  ? course.description.substring(0, 40)
                                  : ""}
                                {course.description &&
                                course.description.length > 40
                                  ? "..."
                                  : ""}
                              </p>
                            </td>
                            <td className='px-6 py-4 text-sm text-gray-600'>
                              {course.level}
                            </td>
                            <td className='px-6 py-4 text-sm font-semibold text-gray-900'>
                              {course.price}
                            </td>
                            <td className='px-6 py-4 text-sm text-gray-600'>
                              {course.duration}
                            </td>
                            <td className='px-6 py-4'>
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-fit ${
                                  course.status === "Active"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-gray-100 text-gray-800"
                                }`}
                              >
                                {course.status === "Active" && (
                                  <Check size={14} />
                                )}
                                {course.status}
                              </span>
                            </td>
                            <td className='px-6 py-4'>
                              <div className='flex items-center gap-3'>
                                <button
                                  onClick={() => handleOpenModal(course)}
                                  className='p-2 hover:bg-blue-50 rounded-lg transition text-blue-600'
                                >
                                  <Edit2 size={18} />
                                </button>
                                <button
                                  onClick={() => handleDeleteCourse(course._id)}
                                  className='p-2 hover:bg-red-50 rounded-lg transition text-red-600'
                                >
                                  <Trash2 size={18} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan='6'
                            className='px-6 py-8 text-center text-gray-600'
                          >
                            No courses found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* USERS (LOGIN ACTIVITY) TAB */}
          {activeTab === "login-activity" && (
            // Added class 'login-activity-table'
            <div className='login-activity-table bg-white rounded-lg border border-gray-200 overflow-hidden'>
              <div className='p-6 border-b border-gray-200'>
                <h2 className='text-xl font-bold text-gray-900'>
                  Login Activity
                </h2>
              </div>

              <div className='overflow-x-auto'>
                <table className='w-full'>
                  <thead>
                    <tr className='bg-gray-50 border-b border-gray-200'>
                      <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                        User
                      </th>
                      <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                        Email
                      </th>
                      <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                        Login Time
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {loginActivity.length > 0 ? (
                      loginActivity.map((log) => (
                        <tr
                          key={log._id}
                          className='border-b border-gray-200 hover:bg-gray-50'
                        >
                          <td className='px-6 py-4 text-sm font-medium text-gray-900'>
                            {log.userId?.name || "Unknown User"}
                          </td>

                          <td className='px-6 py-4 text-sm text-gray-600'>
                            {log.userId?.email || "No Email"}
                          </td>

                          <td className='px-6 py-4 text-sm text-gray-600'>
                            {new Date(log.createdAt).toLocaleString()}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan='4'
                          className='px-6 py-8 text-center text-gray-600'
                        >
                          No login records found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ENROLLMENTS TAB */}
          {activeTab === "enrollments" && (
            // Added class 'enrollments-table'
            <div className='enrollments-table bg-white rounded-lg border border-gray-200 overflow-hidden'>
              <div className='p-6 border-b border-gray-200'>
                <h2 className='text-xl font-bold text-gray-900'>Enrollments</h2>
              </div>
              <div className='overflow-x-auto'>
                <table className='w-full'>
                  <thead>
                    <tr className='bg-gray-50 border-b border-gray-200'>
                      <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                        User
                      </th>
                      <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                        Email
                      </th>
                      <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                        Course
                      </th>
                      <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                        Sessions/Week
                      </th>
                      <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                        Base Price
                      </th>
                      <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                        Price (Prorated)
                      </th>
                      <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                        Enrolled At
                      </th>
                      <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {enrollments.length > 0 ? (
                      enrollments.map((enroll) => (
                        <tr
                          key={enroll._id}
                          className='border-b border-gray-200 hover:bg-gray-50'
                        >
                          <td className='px-6 py-4 text-sm font-medium text-gray-900'>
                            {enroll.user ? enroll.user.name : "Deleted User"}
                          </td>

                          <td className='px-6 py-4 text-sm text-gray-600'>
                            {enroll.user ? enroll.user.email : "No Email"}
                          </td>

                          <td className='px-6 py-4 text-sm text-gray-600'>
                            {enroll.course
                              ? enroll.course.title
                              : "[Course Deleted]"}
                          </td>
                          <td className='px-6 py-4 text-sm text-gray-600'>
                            {enroll.sessionsPerWeek}
                          </td>
                          <td className='px-6 py-4 text-sm text-gray-600'>
                            ${enroll.basePrice}
                          </td>
                          <td className='px-6 py-4 text-sm font-semibold text-gray-900'>
                            ${enroll.proratedPrice}
                          </td>
                          <td className='px-6 py-4 text-sm text-gray-600'>
                            {new Date(enroll.enrolledAt).toLocaleDateString()}
                          </td>
                          <td className='px-6 py-4'>
                            <button
                              onClick={() => handleDeleteEnrollment(enroll._id)}
                              className='p-2 hover:bg-red-50 rounded-lg transition text-red-600'
                            >
                              <Trash2 size={18} />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan='8'
                          className='px-6 py-8 text-center text-gray-600'
                        >
                          No enrollments found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {/* BOOKINGS TAB */}
          {activeTab === "bookings" && (
            <div className='bookings-table space-y-6'>
              <div>
                <h2 className='text-3xl font-bold text-gray-900'>Bookings</h2>
                <p className='text-gray-600 mt-2'>
                  Manage all customer slot bookings
                </p>
              </div>

              <div className='bg-white rounded-lg border border-gray-200 overflow-hidden'>
                <div className='overflow-x-auto'>
                  <table className='w-full'>
                    <thead>
                      <tr className='bg-gray-50 border-b border-gray-200'>
                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                          Name
                        </th>
                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                          Email
                        </th>
                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                          Phone
                        </th>
                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                          Course
                        </th>
                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                          Date
                        </th>
                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                          Time
                        </th>
                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                          Status
                        </th>
                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.length > 0 ? (
                        bookings.map((booking) => (
                          <tr
                            key={booking._id}
                            className='border-b border-gray-200 hover:bg-gray-50'
                          >
                            <td className='px-6 py-4 text-sm font-medium text-gray-900'>
                              {booking.fullName}
                            </td>
                            <td className='px-6 py-4 text-sm text-gray-600'>
                              {booking.email}
                            </td>
                            <td className='px-6 py-4 text-sm text-gray-600'>
                              {booking.phone}
                            </td>
                            <td className='px-6 py-4 text-sm text-gray-600'>
                              {booking.course}
                            </td>
                            <td className='px-6 py-4 text-sm text-gray-600'>
                              {new Date(
                                booking.selectedDate
                              ).toLocaleDateString()}
                            </td>
                            <td className='px-6 py-4 text-sm text-gray-600'>
                              {booking.selectedTime}
                            </td>
                            <td className='px-6 py-4'>
                              <select
                                value={booking.bookingStatus}
                                onChange={(e) =>
                                  updateBookingStatus(
                                    booking._id,
                                    e.target.value
                                  )
                                }
                                className={`px-3 py-1 rounded-full text-xs font-semibold border-0 cursor-pointer ${
                                  booking.bookingStatus === "Confirmed"
                                    ? "bg-green-100 text-green-800"
                                    : booking.bookingStatus === "Pending"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-red-100 text-red-800"
                                }`}
                              >
                                <option value='Confirmed'>Confirmed</option>
                                <option value='Pending'>Pending</option>
                                <option value='Cancelled'>Cancelled</option>
                              </select>
                            </td>
                            <td className='px-6 py-4'>
                              <button
                                onClick={() => handleDeleteBooking(booking._id)}
                                className='p-2 hover:bg-red-50 rounded-lg transition text-red-600'
                              >
                                <Trash2 size={18} />
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan='8'
                            className='px-6 py-8 text-center text-gray-600'
                          >
                            No bookings yet
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Modal is unchanged (not included in the diff for brevity) */}
      {/* ... Modal content ... */}

      {/* Modal */}
      {showModal && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
          <div className='bg-white rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto'>
            <h2 className='text-2xl font-bold text-gray-900 mb-6'>
              {editingId ? "Edit Course" : "Add New Course"}
            </h2>

            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-semibold text-gray-900 mb-2'>
                  Course Title *
                </label>
                <input
                  type='text'
                  name='title'
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder='Enter course title'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600'
                />
              </div>

              <div>
                <label className='block text-sm font-semibold text-gray-900 mb-2'>
                  Level
                </label>
                <select
                  name='level'
                  value={formData.level}
                  onChange={handleInputChange}
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600'
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                  <option>All Levels</option>
                </select>
              </div>

              <div>
                <label className='block text-sm font-semibold text-gray-900 mb-2'>
                  Price ($) *
                </label>
                <input
                  type='number'
                  name='price'
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder='e.g., 49'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600'
                />
              </div>

              <div>
                <label className='block text-sm font-semibold text-gray-900 mb-2'>
                  Duration *
                </label>
                <input
                  type='text'
                  name='duration'
                  value={formData.duration}
                  onChange={handleInputChange}
                  placeholder='e.g., 6 weeks'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600'
                />
              </div>

              <div>
                <label className='block text-sm font-semibold text-gray-900 mb-2'>
                  Description *
                </label>
                <textarea
                  name='description'
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder='Brief course description'
                  rows='3'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600'
                />
              </div>

              <div>
                <label className='block text-sm font-semibold text-gray-900 mb-2'>
                  What You Learn (comma separated)
                </label>
                <input
                  type='text'
                  name='whatYouLearn'
                  value={formData.whatYouLearn}
                  onChange={handleInputChange}
                  placeholder='e.g., Flexibility, Breathing, Postures'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600'
                />
              </div>

              <div>
                <label className='block text-sm font-semibold text-gray-900 mb-2'>
                  Includes (comma separated)
                </label>
                <input
                  type='text'
                  name='includes'
                  value={formData.includes}
                  onChange={handleInputChange}
                  placeholder='e.g., Certificate, Notes PDF, Lifetime Access'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600'
                />
              </div>

              <div>
                <label className='block text-sm font-semibold text-gray-900 mb-2'>
                  Instructor Bio
                </label>
                <textarea
                  name='instructorBio'
                  value={formData.instructorBio}
                  onChange={handleInputChange}
                  placeholder='Bio of the instructor'
                  rows='3'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600'
                />
              </div>

              <div>
                <label className='block text-sm font-semibold text-gray-900 mb-2'>
                  Schedule
                </label>
                <input
                  type='text'
                  name='schedule'
                  value={formData.schedule}
                  onChange={handleInputChange}
                  placeholder='e.g., Mon–Fri, 6 AM – 7 AM'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600'
                />
              </div>

              <div>
                <label className='block text-sm font-semibold text-gray-900 mb-2'>
                  Status
                </label>
                <select
                  name='status'
                  value={formData.status}
                  onChange={handleInputChange}
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600'
                >
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Pending</option>
                </select>
              </div>

              <div>
                <label className='block text-sm font-semibold text-gray-900 mb-2'>
                  Instructor
                </label>
                <input
                  type='text'
                  name='instructor'
                  value={formData.instructor}
                  onChange={handleInputChange}
                  placeholder='Instructor name'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600'
                />
              </div>

              <div>
                <label className='block text-sm font-semibold text-gray-900 mb-2'>
                  Course Image
                </label>
                <input
                  type='file'
                  accept='image/*'
                  onChange={handleFileChange}
                  className='w-full'
                />
                {previewImage && (
                  <img
                    src={previewImage}
                    alt='Preview'
                    className='mt-2 w-48 h-32 object-cover rounded-lg border border-gray-300'
                  />
                )}
              </div>

              <div>
                <label className='block text-sm font-semibold text-gray-900 mb-2'>
                  Students
                </label>
                <input
                  type='text'
                  name='students'
                  value={formData.students}
                  onChange={handleInputChange}
                  placeholder='e.g., 12.5K'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600'
                />
              </div>

              <div>
                <label className='block text-sm font-semibold text-gray-900 mb-2'>
                  Rating
                </label>
                <input
                  type='text'
                  name='rating'
                  value={formData.rating}
                  onChange={handleInputChange}
                  placeholder='e.g., 4.9'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600'
                />
              </div>

              <div className='flex gap-4 pt-4'>
                <button
                  onClick={handleCloseModal}
                  className='flex-1 px-4 py-2 border border-gray-300 text-gray-900 rounded-lg font-semibold hover:bg-gray-50 transition'
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveCourse}
                  disabled={loading}
                  className='flex-1 px-4 py-2 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition disabled:opacity-50'
                >
                  {loading
                    ? "Saving..."
                    : editingId
                    ? "Update Course"
                    : "Add Course"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
