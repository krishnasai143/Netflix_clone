import React, { useEffect, useState } from 'react'
import './Player.css'
import backarrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {

  const {id} =useParams();
  const navigate = useNavigate();

  const [apidata,setapidata]= useState({
    name: "",
    key : "",
    published_at : "",
    typeof : "" 
});

  

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxNTViZmI0NWYxYjRkOTM5NzA1MjU0ZjI5NWJiNTlkNSIsIm5iZiI6MTc1NjI4ODIzMS43MjgsInN1YiI6IjY4YWVkNGU3MmZjMTdlNjc4N2ZhOTFjZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.fcbw4WaWt-Ta_qN9TW8P6aDw0qzphk49_3Y8lCR830Y'
  }
};



useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setapidata(res.results[0]))
  .catch(err => console.error(err));
},[])

  return (
    <div className='player'>
      <img src={backarrow_icon} alt="" onClick={()=>{navigate(-2)}}/>
      <iframe width='90%' height='90%' src={`https://www.youtube.com/embed/${apidata.key}`}
      title='trailer' frameBorder='0' allowFullScreen></iframe>
      <div className="playerinfo">
        <p>{apidata.published_at.slice(0,10)}</p>
        <p>{apidata.name}</p>
        <p>{apidata.type}</p>

      </div>
      
    </div>
  )
}

export default Player