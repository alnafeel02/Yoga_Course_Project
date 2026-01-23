import { useNavigate } from "react-router-dom";
import { Link } from "react-scroll";
import { useState } from "react";
import {
  Menu,
  X,
  Home,
  BookOpen,
  Info,
  Mail,
  Calendar,
  User,
  LogOut,
} from "lucide-react";


// Navigation Component
const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const menuItems = [
    { icon: Home, label: "Home", href: "hero" },
    { icon: BookOpen, label: "Courses", href: "courses" },
    { icon: Info, label: "About", href: "about" },
    { icon: Mail, label: "Contact", href: "contact" },
  ];
   const handleBookSlot = () => {
     navigate("/book-slot");
     setIsOpen(false);
   };
   const handleLogout = () => {
     localStorage.removeItem("user");
     localStorage.removeItem("token");
     setUser(null); // Update state to re-render UI
     navigate("/");
     setIsOpen(false);
   };
  return (
    <nav className='flex justify-between items-center backdrop-blur-md px-6 lg:px-12 py-4 bg-slate-900/40 border-white/10 fixed top-0 left-0 w-full z-50'>
      <div className='flex items-center gap-2'>
        <div className='w-10 h-10 bg-primary rounded-full flex items-center justify-center'>
          <span className='text-white font-bold text-lg'>Y</span>
        </div>
        <div
          className='flex gap-1 cursor-pointer'
          onClick={() => navigate("/")}
        >
          <span className='font-bold text-xl text-white'>Yoga</span>
          <span className='font-bold text-xl text-primary'>Flow</span>
        </div>
      </div>

      <div className='hidden md:hidden lg:flex items-center gap-8'>
        <Link
          to='hero'
          smooth={true}
          duration={700}
          className='text-white font-medium cursor-pointer'
        >
          Home
        </Link>
        <Link
          to='courses'
          smooth={true}
          duration={700}
          className='text-white font-medium cursor-pointer'
        >
          Courses
        </Link>
        <Link
          to='about'
          smooth={true}
          duration={700}
          className='text-white font-medium cursor-pointer'
        >
          About
        </Link>
        <Link
          to='contact'
          smooth={true}
          duration={700}
          className='text-white font-medium cursor-pointer'
        >
          Contact
        </Link>
      </div>

      <div className='hidden md:hidden lg:flex items-center gap-4'>
        <button
          onClick={handleBookSlot}
          className='w-34 flex items-center justify-center gap-2 bg-teal-500 text-white py-2 rounded-lg font-semibold hover:bg-teal-600 transition duration-300'
        >
          <Calendar size={20} />
          Book a Slot
        </button>
        {user ? (
          <button
            onClick={handleLogout}
            className='flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-teal-700 transition'
          >
            <LogOut size={18} />
            Logout
          </button>
        ) : (
          <button
            onClick={() => navigate("/signup")}
            className='bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-teal-700'
          >
            Get Started
          </button>
        )}
      </div>
      {/* Hamburger Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='lg:hidden p-2 rounded-lg hover:bg-gray-100 transition duration-300'
      >
        {isOpen ? (
          <X size={24} className='text-white' />
        ) : (
          <Menu size={24} className='text-white' />
        )}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className='lg:hidden bg-dark border-t border-gray-200'>
          <div className='px-4 py-2 space-y-1'>
            {menuItems.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <Link
                  key={index}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  smooth={true}
                  duration={700}
                  className='flex items-center gap-3 px-4 py-3 rounded-lg text-gray-200 hover:bg-teal-50 hover:text-primary transition duration-300'
                >
                  <IconComponent size={20} />
                  <span className='font-medium'>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Mobile Buttons */}
          <div className='border-t border-gray-200 px-4 py-4 space-y-3'>
            <button
              onClick={handleBookSlot}
              className='w-34 flex items-center justify-center gap-2 bg-teal-500 text-white py-2 rounded-lg font-semibold hover:bg-teal-600 transition duration-300'
            >
              <Calendar size={20} />
              Book a Slot
            </button>
            {user ? (
              <button
                onClick={handleLogout}
                className='w-full flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-lg font-semibold'
              >
                <LogOut size={20} />
                Logout
              </button>
            ) : (
              <button
                onClick={() => {
                  navigate("/signup");
                  setIsOpen(false);
                }}
                className='w-full bg-primary text-white py-3 rounded-lg font-semibold'
              >
                Get Started
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
export default Navbar;
