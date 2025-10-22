import React, { useEffect, useState } from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import { MdDelete } from "react-icons/md";
import { getHistoryAPI, deleteHistoryAPI } from '../services/allAPIs';

const History1 = () => {
  const [history, setHistory] = useState([]);

  const getHistory = async () => {
    const result = await getHistoryAPI();
    console.log(result);
    setHistory(result.data);
  };

  const deleteHistory = async(id)=> {
    try
    {const result = await deleteHistoryAPI(id)
      console.log(result);
      getHistory()
      
    }
    catch(err){
      console.log(err);      
    }
  }

  useEffect(() => {
    getHistory();
  }, []);

  console.log(history);

  return (
    <div>
      <Box>
        <Stack direction={"row"} flexWrap="wrap" justifyContent="center">
          {history.length > 0 ? (
            history.map((item, index) => (
              <Paper key={index} elevation={7} className='text-center' sx={{ width: 400, p: 5, m: 3 }}>
                <Typography variant='h5' align='center' my={3}>
                  Resume Downloaded History
                </Typography>

                <Typography align='right'>
                  <Button onClick={()=>deleteHistory(item?.id)} className='fs-3'>
                    <  MdDelete />
                  </Button>
                </Typography>

                <Typography variant="h4" align="center" component='h2'>
                  {item.fullName || "Full Name"}
                </Typography>

                <Typography variant="subtitle1" align="center" color='text.secondary'>
                  {item.job || "Job"}
                </Typography>

                <Typography variant="body1" align="center">
                  {item.email || "user@gmail.com"} | {item.phone || "9847275582"}
                </Typography>

                <Typography variant="body2" align="center" mb={3}>
                  <Link className='me-2'>Github</Link>
                  <Link className='me-2'>LinkedIn</Link>
                  <Link className='me-2'>Portfolio</Link>
                </Typography>

                <Divider className='mt-4'>Summary</Divider>
                <Typography mb={3}>
                  {item.summary || "I am passionate"}
                </Typography>

                <Divider className='mt-4'>Education</Divider>
                <Typography variant="h6" align="center">
                  {item.course || "Course"}
                </Typography>
                <Typography>
                  {item.college || "College"} | {item.university || "University"} | {item.year || "2025"}
                </Typography>
              </Paper>
            ))
          ) : (
            <Typography align="center" sx={{ m: 3 }}>No history...</Typography>
          )}
        </Stack>
      </Box>
    </div>
  );
};

export default History1;
