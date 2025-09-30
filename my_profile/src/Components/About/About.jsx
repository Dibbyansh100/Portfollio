import React from 'react';
import AboutImg from "../../assets/1725-avtaar.png";
import { IoArrowForward } from "react-icons/io5";
const About = () => {
  return (
     <div
      id="About"
      className="text-white md:flex overflow-hidden items-center md:flex-wrap md:justify-center bg-black shadow-xl mx-0 md:mx-20 bg-opacity-30 rounded-lg p-12"
    >
      <div>
        <h2 className="text-2xl md:text-4xl font-bold">About</h2>
        <div className="md:flex flex-wrap flex-col md:flex-row items-center">
          <img className="md:h-80" src={AboutImg} alt="About img" />

          <ul>
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />

              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Frontend developer
                </h1>
                <p className="text-sm md:text-md leading-tight">
                   I specialize in building responsive and interactive user interfaces using React.js, Tailwind CSS, HTML5, and JavaScript.
                    <br/>
<b>Weather Webpage:</b> Fetches and displays real-time weather data like temperature, humidity, and wind speed using APIs; fully responsive across devices.
<br/>
<b>Forensic Sketch Recognition:</b> Designed a user-friendly interface for storing and matching forensic sketches.
<br/>
<b>WanderLust:</b> Enhanced the user experience with interactive features and profile redesign for hotel booking.
                </p>
              </span>
            </div>
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />

              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Database developer
                </h1>
                <p className="text-sm md:text-md leading-tight">
                   I have hands-on experience with <b>MongoDB, Mongoose, and SQL,</b> managing data efficiently for scalable applications.
                   <br/>

Managed cloud-hosted <b>MongoDB Atlas </b>databases for multiple projects.
<br/>

Stored and matched forensic sketches accurately in <b>Forensic Sketch Recognition</b>.
<br/>

Built reliable data management systems for <b>Weather Webpage and WanderLust</b>.
                </p>
              </span>
            </div>
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />

              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Backend developer
                </h1>
                <p className="text-sm md:text-md leading-tight">
                   I develop secure and scalable backends using <b>Node.js, Express.js, FastAPI, and REST APIs</b>.
                   <br/>

<b>WanderLust:</b> Implemented authentication and MVC architecture.
<br/>

<b>Forensic Sketch Recognition:</b> Used FastAPI to handle requests and image processing.
<br/>

Experience deploying projects on <b>Google Cloud and using GitHub </b>Actions for CI/CD pipelines.
                </p>
              </span>
            </div>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;