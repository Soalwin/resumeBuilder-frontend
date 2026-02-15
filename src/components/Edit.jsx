import React, { useEffect, useState } from 'react'
import { RiFileEditFill } from "react-icons/ri";
import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { getAResumeAPI, updateResumeAPI } from '../services/allAPIs';
import Swal from 'sweetalert2'






const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  maxHeight: '80vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};


const Edit = ({ resumeId, onUpdate }) => {
  console.log(resumeId);

  const [open, setOpen] = React.useState(false);
  const handleOpen = async () => {
    // ensure we have the latest resume data before showing the modal
    if (resumeId) {
      await getAResume()
    }
    setOpen(true)
  };
  const handleClose = () => setOpen(false);

  const [resumeDetails, setResumeDetails] = useState({
    personalData: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phoneNumber: "",
      github: "",
      linkedIn: "",
      portfolio: ""
    },
    education: {
      course: "",
      college: "",
      university: "",
      year: "",

    },

    experience: {
      jobRole: "",
      company: "",
      location: "",
      duration: ""
    },

    skills: [],
    summary: ""

  })

  const [inputSkill, setInputSkill] = React.useState("")


  const addSkill = (skill) => {
    console.log(skill);
    const trimmed = (skill || "").trim()
    if (!trimmed) return
    if (resumeDetails.skills?.includes(trimmed)) {
      alert("skill already exist")
      return
    }
    // add new skill
    setResumeDetails(data => ({ ...data, skills: [...(data.skills || []), trimmed] }))
    setInputSkill("")

  }

  const handleRemoveSkill = (data) => {
    setResumeDetails({ ...resumeDetails, skills: resumeDetails.skills.filter(item => item !== data), })
  }
  const getAResume = async () => {
    const result = await getAResumeAPI(resumeId)
    console.log(result);
    if (result && result.data) {
      setResumeDetails(result.data)
    }
    return result

  }

  const updateResume = async () => {
    const result = await updateResumeAPI(resumeId, resumeDetails)
    console.log(result);
    if (result.status == 200) {
      Swal.fire({
        title: 'success',
        text: 'Resume created Successfully',
        icon: 'success',
        confirmButtonText: 'back'

      })
      handleClose()
      onUpdate(result.data)
    } else {
      Swal.fire({
        title: 'error',
        text: 'Error',
        icon: 'Error',
        confirmButtonText: 'Back'
      })
      handleClose()

    }

  }
  console.log(resumeDetails)


  useEffect(() => {
    getAResume()
  }, [resumeId])

  return (
    <div>
      <Button onClick={handleOpen} className='fs-3'>
        <RiFileEditFill />
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit the Resume
          </Typography>
          <Typography>
            <div>
              <h3 className='mt-3'>Personnel Details</h3>
              <div className='d-flex row p-3'>
                <TextField value={resumeDetails?.personalData?.jobTitle} onChange={e => setResumeDetails({ ...resumeDetails, personalData: { ...resumeDetails.personalData, jobTitle: e.target.value } })} id="standard-jobTilte" label="Job Title" variant="standard" />
                <TextField value={resumeDetails?.personalData?.location} onChange={e => setResumeDetails({ ...resumeDetails, personalData: { ...resumeDetails.personalData, location: e.target.value } })} id="standard-location" label="Location" variant="standard" />
                <TextField value={resumeDetails?.personalData?.name} onChange={e => setResumeDetails({ ...resumeDetails, personalData: { ...resumeDetails.personalData, name: e.target.value } })} id="standard-name" label="Name" variant="standard" />


              </div>
            </div>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>

            <div>
              <h3 className='mt-3'>Contact Details</h3>
              <div className='d-flex row p-3'>
                <TextField value={resumeDetails?.personalData?.email} onChange={e => setResumeDetails({ ...resumeDetails, personalData: { ...resumeDetails.personalData, email: e.target.value } })} id="standard-email" label="Email" variant="standard" />
                <TextField value={resumeDetails?.personalData?.phoneNumber} onChange={e => setResumeDetails({ ...resumeDetails, personalData: { ...resumeDetails.personalData, phoneNumber: e.target.value } })} id="standard-phone" label="Phone Number" variant="standard" />
                <TextField value={resumeDetails?.personalData?.github} id="standard-github" label="Github Profile Link" variant="standard" />
                <TextField value={resumeDetails?.personalData?.github} onChange={e => setResumeDetails({ ...resumeDetails, personalData: { ...resumeDetails.personalData, github: e.target.value } })} id="standard-github" label="Github Profile Link" variant="standard" />
                <TextField value={resumeDetails?.personalData?.linkedIn} onChange={e => setResumeDetails({ ...resumeDetails, personalData: { ...resumeDetails.personalData, linkedIn: e.target.value } })} id="standard-linkedin" label="LinkedIn profile Link" variant="standard" />
                <TextField value={resumeDetails?.personalData?.portfolio} onChange={e => setResumeDetails({ ...resumeDetails, personalData: { ...resumeDetails.personalData, portfolio: e.target.value } })} id="standard-portfolio" label="portfolio link" variant="standard" />
              </div>
            </div>
          </Typography>
          <Typography>
            <div>
              <h3 className='mt-3'>Education Details</h3>
              <div className='d-flex row p-3'>
                <TextField value={resumeDetails?.education?.course} onChange={e => setResumeDetails({ ...resumeDetails, education: { ...resumeDetails.education, course: e.target.value } })} id="standard-course" label="Course" variant="standard" />
                <TextField value={resumeDetails?.education?.college} onChange={e => setResumeDetails({ ...resumeDetails, education: { ...resumeDetails.education, college: e.target.value } })} id="standard-college" label=" College" variant="standard" />
                <TextField value={resumeDetails?.education?.university} onChange={e => setResumeDetails({ ...resumeDetails, education: { ...resumeDetails.education, university: e.target.value } })} id="standard-university" label="University" variant="standard" />
                <TextField value={resumeDetails?.education?.year} onChange={e => setResumeDetails({ ...resumeDetails, education: { ...resumeDetails.education, year: e.target.value } })} id="standard-year" label="Year of passout" variant="standard" />

              </div>
            </div>
          </Typography>


          <Typography>
            <div>
              <h3 className='mt-3'>Professional Details</h3>
              <div className='d-flex row p-3'>
                <TextField value={resumeDetails?.experience?.jobRole} onChange={e => setResumeDetails({ ...resumeDetails, experience: { ...resumeDetails.experience, jobRole: e.target.value } })} id="standard-job" label="Job or Internship" variant="standard" />
                <TextField value={resumeDetails?.experience?.company} onChange={e => setResumeDetails({ ...resumeDetails, experience: { ...resumeDetails.experience, company: e.target.value } })} id="standard-company" label=" Company Name" variant="standard" />
                <TextField value={resumeDetails?.experience?.location} onChange={e => setResumeDetails({ ...resumeDetails, experience: { ...resumeDetails.experience, location: e.target.value } })} id="standard-joblocation" label="Location" variant="standard" />
                <TextField value={resumeDetails?.experience?.duration} onChange={e => setResumeDetails({ ...resumeDetails, experience: { ...resumeDetails.experience, duration: e.target.value } })} id="standard-duration" label="Duration" variant="standard" />

              </div>
            </div>
          </Typography>

          <Typography>
            <div>
              <h3>skills</h3>
              <Box sx={{ width: '100%' }}>
                <Stack spacing={2}>
                  <TextField value={inputSkill} onChange={e => setInputSkill(e.target.value)} id="standard-job" label="add skill" variant="standard" />
                  <Button onClick={() => addSkill(inputSkill)} sx={{ maxWidth: '40px' }} variant="text"> add</Button>
                </Stack>
                <div>
                  <h5>Selected:</h5>
                  {resumeDetails?.skills?.length > 0 ? (
                    resumeDetails.skills.map((s, idx) => (
                      <Button key={idx} onClick={() => handleRemoveSkill(s)} variant="outlined" sx={{ mr: 1, mb: 1 }}>{s}</Button>
                    ))
                  ) : (
                    <Typography variant="body2">No skills added</Typography>
                  )}
                </div>
              </Box>
            </div>
          </Typography>
          <Button onClick={() => updateResume()}>Update</Button>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit