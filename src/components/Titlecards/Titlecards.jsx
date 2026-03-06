import React,{useEffect, useRef, useState} from 'react'
import './Titlecards.css'
import{Link} from 'react-router-dom'

const titlecards = ({title,category}) => {

    const[apidata,setapidata] = useState([]);
    const cardsRef = useRef();
    const options = {
      method: 'GET',
      headers: {
      accept: 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`
    }
};


    const handlewheel =(event)=>{
      event.preventDefault();
      cardsRef.current.scrollLeft += event.deltaY;
    }

    useEffect(()=>{

        
      fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setapidata(res.results))
      .catch(err => console.error(err));

       cardsRef.current.addEventListener('wheel', handlewheel)
      },[])

  return (
    <div className='titlecards'>
      <h2>{title?title:"Popular On Netflix"}</h2>
        <div className="cardlist" ref={cardsRef}>
          {apidata.map((card, index) =>{
            return <Link  to={`/player/${card.id}`} className="card" key={index}>
              <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="" />
              <p>{card.original_title}</p>
            </Link>
          })}
        </div>

    </div>
  )
}

export default titlecards