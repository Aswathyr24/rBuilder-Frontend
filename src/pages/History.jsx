import React, { useEffect, useState } from 'react'
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import { Stack } from '@mui/material';
import { MdDelete } from "react-icons/md";
import {Button} from '@mui/material';
import Divider from '@mui/material/Divider';
import { deleteResumeHistoryAPI, getResumeHistoryAPI } from '../services/allAPIs';
const History = () => {
  const [history,setHistory] = useState([])
  const getHistory = async()=>{
    const result = await getResumeHistoryAPI()
    setHistory(result.data)
  }
    console.log(history);
    
  useEffect(()=>{
    getHistory()
  },[])


  const deleteHistory = async (id)=>{
    try{
        const result =  await deleteResumeHistoryAPI(id);
    // console.log(result);
     getHistory();
    }
    catch(err){
      console.log(err);
      
      
    }
  };
  return (
    <div>
      <Typography variant="h4" my={3} align="center">
            Resume Downloaded History
            </Typography>
            <Stack direction={"row"}
            useFlexGap
            sx={{
              flexWrap: "wrap",
              justifyContent:"center",
              alignItems:"center",
            }}>
              {
                history.length>0  ?
                  history?.map((item,index)=>(
                    <Paper elevation={7} sx={{width: 400,p: 5,m: 3}}>
                <Button   sx={{float:"right"}}>
                  <MdDelete onClick={() => deleteHistory(item.id)} color="red" fontSize={'26px'} />
                </Button>
            <Typography variant="h6" component="h2" align="center">
                  {item.personalData.name}
            </Typography>
            <Typography variant="subtitle1" color="#5f97f7ff" align="center">
                  {item.experience.jobRole}
            </Typography>
           
            <Divider></Divider>
          <Typography variant='h6' align='center'>
           {item.education.course}
          </Typography>
          <Typography variant="body2" align="center" mb={4}>
              {item.education.college} | {item.education.university} | {item.education.year}
          </Typography>
            </Paper>
                  )) : "No History"
              }
            </Stack>
    </div>
  )
}

export default History