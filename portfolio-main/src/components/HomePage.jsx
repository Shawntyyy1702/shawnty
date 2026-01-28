import React, { useRef, useState, useEffect } from 'react';
import './animations.css'; // Contains scrapbook styles & typewriter effect

function HomePage() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  const headingText = "Welcome FRIENDS!";
  const paragraphText = `"Come on in and explore a world of creativity, passion, and purpose—this is my portfolio."`;

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => setIsPlaying(false));
    }
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center scrapbook-bg px-4 md:px-6 py-10 font-[cursive]">
      {/* Video Frame */}
      <div className="mb-8 relative rotate-[-2deg]">
        <div className="w-64 h-40 border-[3px] border-brown-300 rounded-[20px] overflow-hidden shadow-[4px_4px_0_rgba(60,30,10,0.3)] bg-[#fef8f2] relative">
          <video
            ref={videoRef}
            src="profile.MOV"
            autoPlay
            loop
            muted={isMuted}
            className="object-cover w-full h-full"
          />
          <button
            onClick={togglePlay}
            className="absolute bottom-3 left-3 bg-white/80 text-[#5e3b27] border border-brown-300 px-3 py-1 rounded-full text-xs font-semibold shadow-md hover:bg-white"
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={toggleMute}
            className="absolute bottom-3 right-3 bg-white/80 text-[#5e3b27] border border-brown-300 px-3 py-1 rounded-full text-xs font-semibold shadow-md hover:bg-white"
          >
            {isMuted ? 'Unmute' : 'Mute'}
          </button>
        </div>
        <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 text-sm text-[#7d5039]">
          <span className="bg-yellow-100 px-2 py-1 rounded-[6px] border border-brown-300 shadow-sm">
            That’s Me!
          </span>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-[#fefaf4] bg-opacity-95 border-[3px] border-dashed border-[#cba67f] rounded-[28px] shadow-[6px_6px_0_rgba(60,30,10,0.2)] p-6 sm:p-10 max-w-4xl w-full text-center rotate-[1deg] break-words floaty washi-tape">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#5e3b27] mb-6 leading-snug sm:leading-tight whitespace-pre-wrap break-words typewriter">
          {headingText}
        </h1>
        <p className="text-base sm:text-lg text-[#4b3c32] leading-relaxed whitespace-pre-wrap break-words typewriter delay">
          {paragraphText}
        </p>
      </div>
    </div>
  );
}

export default HomePage;
