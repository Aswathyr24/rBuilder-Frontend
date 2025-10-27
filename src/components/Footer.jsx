import React from 'react'
import { MdOutlineMail } from "react-icons/md";
import { MdOutlinePhoneAndroid } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className='bg text-center text-light p-5'>
      <h4>Contact Us</h4>
      <h6 className='mt-4'><MdOutlineMail className='fs-5' />
        rBuilder@gmail.com</h6>
      <h6><MdOutlinePhoneAndroid className='fs-5' />9867456345</h6>
      <br />
      <h5>Connect with Us</h5>

      <div className='d-flex justify-content-center align-items-center'>
        {/* icons */}
        {/* whatsapp */}
        <FaWhatsapp className='fs-5 me-3' />
        {/* Instagram */}
        <FaInstagram className='fs-5 me-3' />
        {/* LinkedIn */}
        <FaLinkedin className='fs-5 me-3' />
      </div>
      <p>Designed & built with ❤️ using React</p>
    </div>
  )
}

export default Footer