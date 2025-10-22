import React, { useState } from 'react'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import { ClassNames } from '@emotion/react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import Edit from './Edit'
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { addResumeHistoryAPI } from '../services/allAPIs';





const Preview = ({formData,setFormData}) => {
console.log(formData)

const [resumeId, setResumeId] = useState("")
const [downloadStatus, setDownloadStatus] = useState(false)
const [updateData,setUpdatedata] = useState(false)//to get the updated data from the edit

const handleUpdateData = (data)=>{
  setUpdatedata(data)
}

const downloadPDF = async()=>{
  const input = document.getElementById("result")
  const canvas = await html2canvas(input, {scale:2})
  const imgData = canvas.toDataURL("image/png")
//create pdf
const pdf = new jsPDF('p','mm','a4') //created object
const pdfWidth = pdf.internal.pageSize.getWidth()
const pdfHeight = (canvas.height*pdfWidth)/canvas.width

pdf.addImage(imgData,"PNG",0,0,pdfWidth,pdfHeight)
pdf.save("resume")

try{
  const result = await addResumeHistoryAPI(formData)
  console.log(result);
  setResumeId(result.data.id)
  setDownloadStatus(true)
  
}catch(err){
  console.log(err);
  
}
}


  return (
    <div>
      {downloadStatus ? (
        <Stack
          direction="row"
          spacing={2}
          sx={{
            justifyContent: "flex-end",
            alignItems: "center",
          }}
        >
  
          
          <Edit resumeId={resumeId} onUpdate={handleUpdateData} />
          <Link href='./history'>
            <Button className='fs-3'>
              <FaHistory />
            </Button>
          </Link>
  
        </Stack>
      
):(

  <Stack
          direction="row"
          spacing={2}
          sx={{
            justifyContent: "flex-end",
            alignItems: "center",
          }}
        >
<Button onClick={downloadPDF} className='fs-3'>
            <FaFileDownload />
          </Button>
</Stack>
)}
      {/* paper */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {
            m: 1,
            width: 700,
            marginTop: 5,
            padding: 5,
            borderRadius: 2
          },
        }}
      >

        <Paper elevation={3} className='text-center' id="result" >
        {updateData? <Typography variant="h4" align="center" component='h2'>
          {updateData?.personalData?.name} 
          {console.log(updateData?.personalData)}
          
        </Typography>
        :
        <Typography variant="h4" align="center" component='h2'>
          {formData?.personalData?.name} 
          
        </Typography>
        }
          {updateData? <Typography variant="subtitle1" align="center" color='h2'>
            {updateData?.personalData?.jobTitle}
          </Typography>
          :
          <Typography variant="subtitle1" align="center" color='h2'>
            {formData?.personalData?.jobTitle}
          </Typography>
          }
          {updateData?
          <Typography variant="body1" align="center" >
            {updateData?.personalData?.email} | {updateData?.personalData?.phoneNumber} |{updateData?.personalData?.location}
          </Typography>
          :
          <Typography variant="body1" align="center" >
            {formData?.personalData?.email} | {formData?.personalData?.phoneNumber} |{formData?.personalData?.location}
          </Typography>
          }
          <Typography variant="body2" align="center" mb={3}>
            <Link className='me-2' href={formData.personalData.github}>Github</Link>
            <Link className='me-2' href={formData.personalData.linkedIn}>Linkendin</Link>
            <Link className='me-2' href={formData.personalData.portfolio
}>Portfolio</Link>
          </Typography>

          {/* summary */}
          <Divider className='mt-4'>Summary</Divider>
         {updateData?
          <Typography mb={3}>
           {updateData?.summary}
          </Typography>
          :
          <Typography mb={3}>
           {formData?.summary}
          </Typography>
          }
          <Divider className='mt-4'>education</Divider>
          {updateData?
          <Typography  >
            {updateData?.education?.college}   | {updateData?.education?.university} | {updateData?.education?.year}
          </Typography>
          :
          <Typography  >
            {formData?.education?.college}   | {formData?.education?.university} | {formData?.education?.year}
          </Typography>
          }
          {/* professional experience */}
          <Divider>Professional Experience</Divider>
          {updateData?
          <Typography  >
            {updateData?.experience?.company}   | {updateData?.experience?.location} | {updateData?.experience?.duration}
          </Typography>
          :
          <Typography  >
            {formData?.experience?.company}   | {formData?.experience?.location} | {formData?.experience?.duration}
          </Typography>
          }

          {/* skills */}
          <Divider> Skills</Divider>
          <Stack direction={"row"} justifyContent={"space-evenly"}>
            <Button varient='contained'>React</Button>
            <Button varient='contained'>React</Button>
            <Button varient='contained'>React</Button>
            <Button varient='contained'>React</Button>
          </Stack>
        </Paper>
      </Box>

    </div>
  )
}

export default Preview