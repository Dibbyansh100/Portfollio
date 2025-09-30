import React from 'react';
import { FaCss3, FaFigma, FaHtml5, FaJs, FaReact } from "react-icons/fa";
import { SiRedis } from "react-icons/si";
import { FaDochub } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import { RiStockFill } from "react-icons/ri";

const Experience = () => {
  return (
     <div id="Experience" className="p-10 md:p-24">
      <h1 className="text-2xl md:text-4xl text-white font-bold">Experience</h1>
      <div className="flex flex-wrap items-center justify-around">
        <div className="flex flex-wrap md:w-2/5 gap-8 md:p-12 py-10">
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaHtml5 color="#E34F26" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaCss3 color="#1572B6" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaReact color="#61DAFB" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaJs color="#F7DF1E" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaFigma color="#F24E1E" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiMongodb color="#47A248" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiRedis color="#FF4438" size={50} />
          </span>
        </div>
        <div>
          <div className="flex gap-10 bg-slate-950 bg-opacity-45 mt-4 rounded-lg p-4 items-center">
            <FaDochub color="#4285F4" size={50} />
            <span className="text-white">
              <h2 className="leading-tight">Software Engineer, ShapeMySkills By DUCAT </h2>
              <p className="text-sm leading-tight font-thin">
                 June. 2024 – Aug. 2024 , <b>Certificate no-677903cc2382b7fa4fdb84e5</b> 
              </p>
              <ul className="text-sm p-2">
                <li>- Work as  Mern Stack Developer</li>
                <li>-Developed and deployed full-stack web applications using MERN </li>
                <li>- Built RESTful APIs and integrated them with frontend UI  </li>
              </ul>
            </span>
          </div>
          <div className="flex gap-10 bg-slate-950 bg-opacity-45 mt-4 rounded-lg  p-4 items-center">
            <RiStockFill color="#E50914" size={50} />
            <span className="text-white">
              <h2 className="leading-tight">Software Engineer,  BLUESTOCK </h2>
              <p className="text-sm leading-tight font-thin">
                  July. 2025 – Aug. 2025  , <b>Certificate no- BFSD88671</b>
              </p>
              <ul className="text-sm p-2">
                <li>- Work as  Mern Stack Developer.</li>
                <li>-Integrated Tailwind CSS and React Router to create responsive web application</li>
                <li>-Developed and deployed multiple full-stack web applications</li>
                <li>-Implemented user authentication and authorization using JWT and bcrypt </li>
              </ul>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience