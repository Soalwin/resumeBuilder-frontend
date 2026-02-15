import React from 'react'
import { TfiEmail } from "react-icons/tfi";
import { FaPhone } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { CiInstagram } from "react-icons/ci";
import { CiLinkedin } from "react-icons/ci";



const Footer = () => {
  return (
    <div>
      <div className='bg text-center text-white p-4 '>
        <h1>Contact Us</h1>
        <h6><TfiEmail /> soalwinthomas123@gmail.com</h6>
        <h6><FaPhone /> 9847577762</h6>
        <h5>Contact With Us</h5>

        <div className='d-flex justify-content-center align-items-center'>
        <FaWhatsapp  className='fs-4 me-3'/>
        <CiInstagram className='fs-4 me-3' />
        <CiLinkedin  className='fs-4 me-3'/>


        </div>
        <p className='mt-3'>Designed and build  💜 using react</p>
      </div>
    </div>
  )
}

export default Footer