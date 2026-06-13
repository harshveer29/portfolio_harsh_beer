import React from 'react'
import { experiences } from '../../constants'

const Experience = () => {
  return (
    <section
      id='experience'
      className='py-24 px-[10vw] md:px-[8vw] lg:px-[14vw] font-sans bg-skills-gradient'
    >
      {/* Section Title */}
      <div className='text-center mb-16'>
        <h2 className='text-4xl font-bold text-white'>EXPERIENCE</h2>
        <div className='w-32 h-1 bg-purple-500 mx-auto mt-4'></div>
        <p className='text-gray-400 mt-4 text-lg font-semibold'>
          A collection of my work experience and the roles I have taken in various organizations
        </p>
      </div>

      {/* Timeline Container */}
      <div className='relative flex flex-col items-center'>
        {/* Vertical Line */}
<div className='absolute left-1/2 transform -translate-x-1/2 bg-purple-500 w-[3px] top-0 bottom-[6rem]'></div>

        {/* Experience Entries */}
        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className={`relative flex flex-col sm:flex-row items-center w-full mb-24 ${
              index % 2 === 0 ? 'sm:justify-start' : 'sm:justify-end'
            }`}
          >
            {/* Card */}
            <div
              className={`relative bg-gray-900 border border-gray-700 shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] backdrop-blur-md p-8 rounded-2xl sm:w-[45%] hover:scale-105 transition-transform duration-300 ${
                index % 2 === 0 ? 'sm:mr-[55%]' : 'sm:ml-[55%]'
              }`}
            >
              {/* Company Logo and Info */}
              <div className='flex items-center space-x-6'>
                <div className='w-16 h-16 bg-white rounded-md overflow-hidden'>
                  <img
                    className='w-full h-full object-cover'
                    src={experience.img}
                    alt={experience.company}
                  />
                </div>
                <div>
                  <h3 className='text-2xl font-semibold text-white'>
                    {experience.role}
                  </h3>
                  <h4 className="text-md sm:text-sm text-gray-300">
  <a
    href={experience.link}
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-purple-400 transition duration-200 underline underline-offset-4"
  >
    {experience.company}
  </a>
</h4>

                  <p className='text-sm text-gray-500 mt-1'>{experience.date}</p>
                </div>
              </div>

              {/* Description */}
              <p className='mt-4 text-gray-400'>{experience.desc}</p>

              {/* Skills */}
              <div className='mt-4'>
                <h5 className='font-medium text-white'>Skills:</h5>
                <ul className='flex flex-wrap mt-2'>
                  {experience.skills.map((skill, idx) => (
                    <li
                      key={idx}
                      className="bg-[#a855f7] text-white px-4 py-1 text-xs sm:text-sm rounded-lg mr-2 mb-2 border border-[#c084fc] hover:bg-[#9333ea] transition-colors duration-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Timeline Circle */}
            <div className='absolute left-1/2 transform -translate-x-1/2 bg-gray-900 border-4 border-[#8245ec] w-16 h-16 rounded-full flex justify-center items-center z-10 shadow-lg'>
              <img
                src={experience.img}
                alt={experience.company}
                className='w-10 h-10 object-cover rounded-full'
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
