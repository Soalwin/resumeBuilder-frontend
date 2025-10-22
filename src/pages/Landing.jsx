import React from 'react'
import './Landing.css'
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div>
      <section id='bg1'>

        <div className='row'>
          <div className="col-4"></div>
          <div className="col-4 box py-5 border rounded text-center mt-5 text-white">
            <h4>Designed to get hired</h4>
            <h5> Your skills, your story, your next job, -all in one.</h5>
                  <Link to={'/resumeGenerator'}><Button  sx={{backgroundColor:'rgb(50,150,145)'}} className='text-white'>make your resume</Button></Link>

          </div>
          <div className="col-4">
            
          </div>
        </div>
      </section>

      <section id='tools'>
        <div className='p-5'>
          <h1 className='text-center m-5 fw-bold '>Tools</h1>
          <div>
            <div className='row'>
              <div className='col-6'>
                <p> <h1>Resume</h1>

Create unlimited new resumes and easily edit them afterwards.
</p>
<p>
  <h1>Cover Letters</h1>
  
  Easily write professional cover letters.
</p>

<p>
  <h1>Jobs</h1>
  
  Automatically receive new and relevant job postings.
</p>

<p>
  <h1>Applications</h1>
  
  Effortlessly manage and track your job applications in an organized manner.
</p>
              </div>
              <div className='col-6'>
                <p>
                  <img src="https://media.istockphoto.com/id/1462693557/photo/the-concept-of-employment-and-job-interviews-young-woman-during-job-interview-main-focus-on-cv.jpg?s=612x612&w=0&k=20&c=YBe65B9A-tfuf8kRrRMNR7aAG63DQBRlx4MbNpUtwCA=" alt="resume"  width={'700px'}/>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id='image'>
        <div>

        </div>
      </section>

      <section>
        <div className='p-5'>
          <h1 className='text-center m-5 fw-bold '>Testimonials</h1>
          <div>
            <div className='row '>
              <div className='col-6'>
                <p className='fs-5'> 
                  Trusted by professionals worldwide.

At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.

In fact, users who used LiveCareer reported getting hired an average of 48 days faster.

Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.
                </p>
              </div>
              <div className='col-6 '>
                <div className='row '>
                  <div className="col-3 align-right"><img src="https://rukminim2.flixcart.com/image/480/480/k7m8brk0/action-figure/e/f/v/ultra-instinct-pvc-mini-action-figure-goku-3-model-toy-pla-original-imafptguzb3afzqb.jpeg?q=90" style={{height:"100px"}} alt="" /></div>
                  <div className="col-3 align-right"><img src="https://rukminim2.flixcart.com/image/480/480/k7m8brk0/action-figure/e/f/v/ultra-instinct-pvc-mini-action-figure-goku-3-model-toy-pla-original-imafptguzb3afzqb.jpeg?q=90" style={{height:"100px"}} alt="" /></div>
                  <div className="col-3 align-right"><img src="https://rukminim2.flixcart.com/image/480/480/k7m8brk0/action-figure/e/f/v/ultra-instinct-pvc-mini-action-figure-goku-3-model-toy-pla-original-imafptguzb3afzqb.jpeg?q=90" style={{height:"100px"}} alt="" /></div>  
                  <div className="col-3 align-right"><img src="https://rukminim2.flixcart.com/image/480/480/k7m8brk0/action-figure/e/f/v/ultra-instinct-pvc-mini-action-figure-goku-3-model-toy-pla-original-imafptguzb3afzqb.jpeg?q=90" alt="" style={{height:"100px"}} /></div>
                </div>
                <div className='row'>
                  <div className="col-3 align-right"><img src="https://rukminim2.flixcart.com/image/480/480/k7m8brk0/action-figure/e/f/v/ultra-instinct-pvc-mini-action-figure-goku-3-model-toy-pla-original-imafptguzb3afzqb.jpeg?q=90" style={{height:"100px"}} alt="" /></div>
                  <div className="col-3 align-right"><img src="https://rukminim2.flixcart.com/image/480/480/k7m8brk0/action-figure/e/f/v/ultra-instinct-pvc-mini-action-figure-goku-3-model-toy-pla-original-imafptguzb3afzqb.jpeg?q=90" style={{height:"100px"}} alt="" /></div>  
                  <div className="col-3 align-right"><img src="https://rukminim2.flixcart.com/image/480/480/k7m8brk0/action-figure/e/f/v/ultra-instinct-pvc-mini-action-figure-goku-3-model-toy-pla-original-imafptguzb3afzqb.jpeg?q=90" style={{height:"100px"}} alt="" />
                </div>
                <div className="col-3 align-right"><img src="https://rukminim2.flixcart.com/image/480/480/k7m8brk0/action-figure/e/f/v/ultra-instinct-pvc-mini-action-figure-goku-3-model-toy-pla-original-imafptguzb3afzqb.jpeg?q=90" style={{height:"100px"}} alt="" /></div>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landing