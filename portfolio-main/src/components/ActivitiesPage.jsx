import React from 'react';
import './ActivitiesPage.jsx';
import './ActivitiesPage.css';
import { FaGithub } from 'react-icons/fa';

function ActivitiesPage() {
  return (
    <div className="w-screen h-screen flex items-center justify-center activities-bg px-4 py-10 font-[cursive]">
      <div className="bg-rose-100 border-[3px] border-[#8B5E3C] rounded-[22px] shadow-[4px_4px_0_rgba(0,0,0,0.25)] p-6 sm:p-9 max-w-xl w-full rotate-[0.5deg] relative">

        {/* Pin Dot */}
        <div className="absolute -top-2 -left-2 w-2.5 h-2.5 bg-red-500 rounded-full shadow-md z-10"></div>

        {/* Washi Tape */}
        <span className="absolute -top-2 -right-2 w-[30px] h-[18px] bg-[#f3cfc6] rotate-[-8deg] rounded shadow-sm opacity-80"></span>

        <h2 className="text-3xl sm:text-4xl font-bold text-[#B55A30] mb-4 text-center">Activities:</h2>

        <ul className="text-[#4B2F1B] text-base sm:text-lg space-y-3 leading-snug">
          <li className="flex items-center gap-3">
            <FaGithub className="text-xl text-purple-700" />
            <a
              href="calculator/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Calcutator
            </a>
          </li>
          <li className="flex items-center gap-3">
            <FaGithub className="text-xl text-purple-700" />
            <a
              href="array objects/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Array Objects
            </a>
          </li>
          <li className="flex items-center gap-3">
            <FaGithub className="text-xl text-purple-700" />
            <a
              href="loop/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Loop
            </a>
          </li>
          <li className="flex items-center gap-3">
            <FaGithub className="text-xl text-purple-700" />
            <a
              href="converter-activity/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Converter-Activity
            </a>
          </li>
          <li className="flex items-center gap-3">
            <FaGithub className="text-xl text-purple-700" />
            <a
              href="https://to-do-client-bffz.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Vercel To-do
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default ActivitiesPage;
