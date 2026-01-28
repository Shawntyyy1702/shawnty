import React from 'react';
import './Navbar.jsx'; 

function Navbar({ onNavigate }) {
  const colors = ['bg-yellow-100', 'bg-orange-100', 'bg-amber-200', 'bg-rose-200'];
  const icons = ['🏠', '🧑‍🎨', '🎯', '📬'];
  const navItems = ['Home', 'About', 'Activities', 'Social', "Certificates"];

  return (
    <nav
      className="navbar-bg flex justify-center flex-wrap px-4 py-4 border-b-[6px] border-dashed border-[#7B4B2A] shadow-inner font-[cursive] gap-x-6 gap-y-4"
    >
      {navItems.map((item, index) => (
        <button
          key={item}
          onClick={() => onNavigate(item.toLowerCase())}
          className={`nav-btn relative w-20 h-20 sm:w-24 sm:h-24 ${colors[index % colors.length]} text-[#4B2F1B] border-2 border-[#8B5E3C] rounded-lg shadow-[3px_3px_0_rgba(0,0,0,0.25)] hover:shadow-[5px_5px_0_rgba(0,0,0,0.3)] transition-all duration-200 flex flex-col justify-center items-center text-xs sm:text-sm`}
          style={{
            transform: `rotate(${(index % 2 === 0 ? -1 : 1) * 2}deg)`,
          }}
        >
          {/* Pin Dot on Corner */}
          <div className="pin-dot absolute -top-2 -left-2 w-2.5 h-2.5 bg-red-500 rounded-full shadow-md z-10"></div>

          {/* Washi Tape */}
          <span className="absolute -top-2 -right-2 w-[25px] h-[15px] washi-strip rotate-[-12deg]"></span>

          {/* Icon + Text */}
          <span className="text-base sm:text-lg mb-1">{icons[index]}</span>
          <span className="font-semibold">{item}</span>
          
        </button>
      ))}
    </nav>
  );
}

export default Navbar;
