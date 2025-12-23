import React from "react";
import {
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { Link } from "react-scroll";

const Footer = () => {
  const coursesLinks = [
    "Beginner Yoga",
    "Vinyasa Flow",
    "Hatha Yoga",
    "Meditation",
  ];

  const companyLinks = [
    { name: "About Us", path: "about" },
    { name: "Courses", path: "courses" },
    { name: "Contact", path: "contact" },
  ];

  const contactInfo = [
    {
      icon: MapPin,
      text: "123 Serenity Lane, Wellness City, WC 12345",
    },
    {
      icon: Phone,
      text: "+1 (555) 123-4567",
    },
    {
      icon: Mail,
      text: "hello@yogaflow.com",
    },
  ];

  const socialLinks = [
    { icon: Instagram, label: "Instagram" },
    { icon: Facebook, label: "Facebook" },
    { icon: Twitter, label: "Twitter" },
    { icon: Youtube, label: "YouTube" },
  ];

  return (
    <footer name='footer' className='w-full bg-teal-700 text-gray-100'>
      {/* Main Footer Content */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12'>
          {/* Brand Section */}
          <div className='col-span-1'>
            <div className='flex items-center gap-2 mb-6'>
              <div className='w-10 h-10 bg-white rounded-full flex items-center justify-center'>
                <span className='text-teal-700 font-bold text-lg'>Y</span>
              </div>
              <span className='font-bold text-xl text-white'>YogaFlow</span>
            </div>
            <p className='text-gray-200 text-sm leading-relaxed mb-6'>
              Transform your life through the ancient practice of yoga. Join our
              community and begin your journey to inner peace.
            </p>

            {/* Social Icons */}
            <div className='flex gap-4'>
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <button
                    key={index}
                    className='w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center hover:bg-primary hover:border-white transition duration-300'
                    aria-label={social.label}
                  >
                    <IconComponent size={18} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Courses Links */}
          <div className='col-span-1'>
            <h3 className='text-white font-bold text-lg mb-6'>Courses</h3>
            <ul className='space-y-3'>
              {coursesLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href='#'
                    className='text-gray-200 hover:text-white transition duration-300 text-sm lg:text-base'
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className='col-span-1'>
            <h3 className='text-white font-bold text-lg mb-6'>Company</h3>
            <ul className='space-y-3'>
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    smooth={true}
                    duration={700}
                    className='text-gray-200 hover:text-white transition duration-300 text-sm lg:text-base cursor-pointer'
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className='col-span-1'>
            <h3 className='text-white font-bold text-lg mb-6'>Contact</h3>
            <div className='space-y-4'>
              {contactInfo.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={index}
                    href='#'
                    className='flex items-start gap-3 text-gray-200 hover:text-white transition duration-300 group'
                  >
                    <IconComponent
                      size={20}
                      className='flex-shrink-0 mt-0.5 group-hover:text-white'
                    />
                    <span className='text-sm lg:text-base leading-relaxed'>
                      {item.text}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className='border-t border-primary pt-8'>
          {/* Copyright */}
          <p className='text-center text-gray-300 text-sm'>
            © 2025 YogaFlow. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
