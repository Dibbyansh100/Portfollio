import React from 'react'
import {MdOutlineEmail} from "react-icons/md";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";
import { IoIosCall } from "react-icons/io";


const Footer = () => {
  return (
    <div id="Footer" className="flex justify-around bg-[#465697] text-white p-10 md:p-12 items-center">
        <div>
            <h1 className="text-2xl md:text-6xl font-bold">Contact</h1>
        <h3 className="text-sm md:text-2xl font-normal">
          Feel Free To reach out!
        </h3>
        </div>
        <ul className="text-sm md:text-xl">
        <li className="flex gap-1 items-center">
          <MdOutlineEmail size={20} />
          dibbyansh100mit@gmail.com
        </li>
        <li className="flex gap-1 items-center">
          <CiLinkedin />
          https://www.linkedin.com/in/dibbyansh-pandey-57433a226?
        </li>
        <li className="flex gap-1 items-center">
          <FaGithub />
          https://github.com/Dibbyansh100
        </li>
        <li className="flex gap-1 items-center">
          <IoIosCall />
          7379691072
        </li>
      </ul>
    </div>
  )
}

export default Footer