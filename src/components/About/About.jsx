import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/mine_pic/profile_image.png';

const About = () => {
  return (
    <section
      id="about"
      className="py-2 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        
        {/* 🧩 Left Side - Text Section */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight ">
            Harsh Beer
          </h2>

          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
            <span className="text-white">I am a </span>
            <TypeAnimation
              sequence={[
                'MERN Stack Developer', 2000,
                'Fullstack Developer', 2000,
                'Coder', 2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </h3>

          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
            Full-Stack Developer specializing in MERN Stack, Next.js, and modern web technologies. I build fast, scalable, and user-focused applications with clean architecture and efficient back-end systems.

Passionate about AI, product development, and solving real-world problems through technology, I'm continuously learning, building, and pushing the boundaries of what's possible.

          </p>

          <a
            href="https://drive.google.com/file/d/1v81fdw8RNStC8J_0uOVUF2M-Qn1PXAe0/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 mb-5 font-bold transition duration-300 transform hover:scale-105"
            style={{
              background: 'linear-gradient(90deg, #8245ec, #a36bf0, #8245ec)',
              boxShadow: '0 0 5px #8245ec, 0 0 15px #8245ec',
            }}
          >
            Download CV
          </a>
        </div>

        {/* 🖼️ Right Side - Image Section */}
        <div className="md:w-1/2 flex justify-center md:justify-end mb-10 md:mb-0">
          <Tilt
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-[25rem] md:h-[25rem] border-4 border-purple-700 rounded-full"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Harsh Beer"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
