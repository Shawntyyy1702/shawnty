import React from 'react';
import './SocialLinksPage.css';
import './SocialLinksPage.jsx';
import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';

// Path to profile picture in the public folder
const profilePic = "/shawnty.jpg";

function SocialLinksPage() {
  return (
    <div className="min-h-screen flex items-center justify-center social-bg px-4 py-10 font-[cursive]">
      <div className="bg-pink-100 border-2 border-[#8B5E3C] rounded-[20px] shadow-[5px_5px_0_rgba(0,0,0,0.25)] p-8 sm:p-10 max-w-xl w-full rotate-[2deg] relative">
        
        {/* Pin Dot */}
        <div className="absolute -top-3 -left-3 w-3 h-3 bg-red-500 rounded-full shadow-md z-10"></div>

        {/* Washi Tape */}
        <span className="absolute -top-2 -right-2 w-[32px] h-[18px] bg-[#f5cbd3] rotate-[-8deg] rounded shadow-sm opacity-80"></span>

        <h2 className="text-3xl sm:text-4xl font-bold text-[#B55A30] mb-5 text-center">Connect with Me</h2>

        {/* Profile Image */}
        <div className="flex justify-center mb-6">
          <img
            src={profilePic}
            alt="Profile"
            className="w-24 h-24 rounded-full border-4 border-[#B55A30] shadow-lg object-cover"
          />
        </div>

        {/* Social Links - Centered */}
        <ul className="text-[#4B2F1B] text-base sm:text-lg leading-relaxed list-none space-y-4 flex flex-col items-center">
          <li className="flex items-center gap-3 justify-center">
            <FaGithub className="text-xl text-purple-700" />
            <a
              href="https://github.com/Shawntyyy1702"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline text-purple-700 font-medium"
            >
              GitHub
            </a>
          </li>
          <li className="flex items-center gap-3 justify-center">
            <FaLinkedin className="text-xl text-blue-700" />
            <a
              href="https://www.linkedin.com/in/shawn-gayares-901541361?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline text-blue-700 font-medium"
            >
              LinkedIn
            </a>
          </li>
          <li className="flex items-center gap-3 justify-center">
            <FaFacebook className="text-xl text-blue-500" />
            <a
              href="https://www.facebook.com/share/1AQjFSrKtm/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline text-blue-500 font-medium"
            >
              Facebook
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default SocialLinksPage;
