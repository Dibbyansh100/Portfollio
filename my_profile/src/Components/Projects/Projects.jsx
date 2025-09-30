import React from 'react'
import ProjectCard from "./Projectcard";
import weatherImg from "../../assets/1723-avtaar.png"
import forensicImg from "../../assets/1722-avtaar.png"
import wanderlustImg from "../../assets/1721-avtaar.png"

const Projects = () => {
  return (
     <div id="Projects" className="p-10 md:p-24 text-white ">
      <h1 className="text-2xl md:text-4xl text-white font-bold">Projects</h1>
      <div className="py-12 px-8 flex flex-wrap gap-5">
        <ProjectCard
          title="Weather Webpage"
          main="Fetches and displays current weather details such as temperature, humidity, wind speed, and conditions using an 
                 API.
                 Allows users to search for weather information by entering city names."
          demoLink="https://seemonsoon.netlify.app/" 
          codeLink="https://github.com/Dibbyansh100/Weather-app"  
          image= {weatherImg} 
          />
        <ProjectCard
          title="Forensic-Sketch-Construction"
          main="Developed a React.js Project for storing and matching forensic skeches with improved accuracy."
          demoLink="https://recon-4tpj.vercel.app/"
          codeLink=""
          image= {forensicImg}
        />
        <ProjectCard
          title="WanderLust"
          main="Developed a MERN-based Hotel-Booking website with authentication, and 30+ active test users.                                
                Enhanced UX and engagement metrics by integrating interactive features"
          demoLink="https://wanderlust-b7ey.onrender.com/listings"
          codeLink="https://github.com/Dibbyansh100/WanderLust"
          image={wanderlustImg}
        />
      </div>
    </div>
  );
};

export default Projects