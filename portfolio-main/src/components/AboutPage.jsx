import React, { useRef, useState } from 'react';
import './AboutPage.css';
import { motion } from 'framer-motion';

const textBlocks = [
  {
    id: 1,
    text: `My name is Shawn Gayares, I am 27 years old, and the eldest among three siblings. I have a Chinese father, but I don’t know if he is still alive or where he is now, as he left my mother even before I was born. Currently, only my grandmother and I live here in the Philippines. My mother and my two younger siblings are all living abroad. Unfortunately, it seems that my mother hasn't been lucky when it comes to partners, as we grew up in a broken family. We never had a father figure in our lives.`,
  },
  {
    id: 2,
    text: `Life hasn't been easy, especially now that my grandmother is sick. She had a mild stroke right before the biggest earthquake hit Abra. We even experienced the quake while we were in the hospital. Despite everything, I have learned to stand strong and keep going.`,
  },
  {
    id: 3,
    text: `I am currently studying at the Abra State Institute of Science and Technology, taking up a Bachelor of Science in Information Technology. I am now in my Fourth year and currently serving my (On The Job Training) in Technodream at Baguio City. From first year up to the present, I have consistently been on the Dean’s List. I was also student leader during my third year in college serving as the President of ICTSO (Information and Communication Technology Student Organization).`,
  },
  {
    id: 4,
    text: `Although I am part of the LGBTQIA+ community, I have been blessed with talents in singing, dancing, and making people laugh.`,
  },
  {
    id: 5,
    text: `Through all the trials I have faced, I’ve learned that hardships don’t define who you are—they shape who you become. Keep pushing forward, no matter how heavy the burden may be. Now I ` , 
  },
  {
    id: 6,
    text: `"Stars can’t shine without darkness."`,
    isQuote: true,
  },
];

function AboutPage() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const skipTime = (seconds) => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime += seconds;
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center about-bg font-[cursive] px-4 py-10">
      <div className="relative bg-amber-100 border-2 border-[#8B5E3C] rounded-[20px] shadow-[6px_6px_0_rgba(0,0,0,0.2)] w-full max-w-4xl p-6 sm:p-10 overflow-hidden">

        {/* Pin Dot */}
        <div className="absolute -top-3 -left-3 w-3 h-3 bg-red-500 rounded-full shadow-md z-10"></div>

        {/* Washi Tape */}
        <div className="absolute -top-2 -right-3 w-[40px] h-[20px] bg-[#eecbad] rotate-[-12deg] rounded-sm shadow opacity-80"></div>

        {/* Title */}
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-[#B55A30] mb-4">About Me</h2>

        {/* Music Player & Profile */}
        <div className="flex justify-between items-center mb-6 gap-4 flex-wrap sm:flex-nowrap">
          {/* Music Player */}
          <div className="bg-[#3A2E2D] text-white rounded-xl px-4 py-3 w-full sm:w-[260px] shadow-md flex flex-col items-center font-sans">
            <div className="text-xs uppercase tracking-wider text-gray-300 mb-1">Now Playing</div>
            <div className="font-bold text-sm">Dream High</div>
            <div className="text-xs text-gray-400 mb-3">Shawn Gayares</div>

            <div className="flex justify-center gap-3 mb-2">
              <button onClick={() => skipTime(-10)} className="hover:text-[#B55A30]">⏪</button>
              <button
                className="bg-white text-black px-3 py-1 rounded-full text-base font-bold"
                onClick={togglePlay}
              >
                {isPlaying ? '❚❚' : '▶'}
              </button>
              <button onClick={() => skipTime(10)} className="hover:text-[#B55A30]">⏩</button>
            </div>

            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className="w-full accent-[#B55A30]"
            />

            <audio ref={audioRef} src="/dreamhigh.mp3" preload="auto" />
          </div>

          {/* Profile Image */}
          <div className="w-[100px] sm:w-[140px] h-[100px] sm:h-[140px] rounded-full overflow-hidden border-4 border-[#B55A30] shadow-lg">
            <img
              src="/shawn.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Story Blocks */}
        <div className="overflow-y-auto max-h-[500px] sm:max-h-[600px] pr-2 space-y-10 scroll-smooth scrollbar-thin scrollbar-thumb-[#B55A30]/70 scrollbar-track-transparent pb-40">
          {textBlocks.map((block) => (
            <motion.div
              key={block.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className={`text-lg sm:text-xl leading-relaxed ${
                block.isQuote ? 'italic text-center text-[#B55A30]' : 'text-[#4B2F1B]'
              }`}
            >
              {block.text}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
