import React from 'react'
import { IoDocument } from "react-icons/io5";
import { FaFileDownload } from "react-icons/fa";
import './ResumeGenerator.css'
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';


const ResumeGenerator = () => {
  return (
    <div className='text-center'>
      <h1 className='text-center'>Create a job-winning Resume in minutes</h1>
      
        <div className='d-flex  justify-content-evenly mt-3 mb-4'>
          <div className='step1 border shadow p-5 text-center '>
            <IoDocument />
            <h1>Add your information</h1>
            <p>add pre-written examples to each section</p>
            <h2>Step 1</h2>
          </div>
          <div className='step2 border shadow p-5 text-center'>
            <FaFileDownload />
            <h1>Download your resume</h1>
            <p>Downlaod and start applying</p>
            <h2>Step 2</h2>
          </div>
      </div>
      <Link to={'/form'}><Button className='center mb-4' variant="contained">Lets Start</Button></Link>
      </div>
    
  )
}

export default ResumeGenerator
