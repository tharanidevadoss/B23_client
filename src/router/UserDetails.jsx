import React,{useEffect, useState} from 'react';
import axios from 'axios'

function UserDetails() {;
  const [data1,setData1]=useState([])
  useEffect(() => {
  console.log("Updated data1:", data1);
}, [data1]);
  useEffect(()=>{
    getUserDetails();
  },[])
  const getUserDetails=()=>{
    const token=localStorage.getItem("token");
    console.log(token);
    axios.get("http://localhost:3000/api/getuser",{
      headers:{
        Authorization:`Bearer ${token}`
      }
  })
  .then(res=>{
    // console.log(res.data.result);
    
    setData1(res.data.result);
    console.log(data1);
    
  })
  .catch(err=>{
    console.error("Error in fetching data",err);
  } 
  )
    
  }

  return (
    <div>
      <h1>USer Details</h1>
      <ul>
        {data1.map((item)=>(
            <li key={item._id}>{item.name}....{item.email}</li>
        ))
        }
      </ul>
    </div>
  )
}

export default UserDetails
