import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import { addMovie, getAllMovies } from '../services/allAPIs'

function Products() {

     const[movies,setMovies]=useState(
        {
            name:"",
            actor:"",
            image:""    
        }

     )   

     console.log(movies);
     
     const uploadMovie=async()=>{
        try{
            const res=await addMovie(movies) 
            console.log(res);
            
        }
        catch(err){
            console.log(err);
        }
        }

     const getallMovies=async()=>{   
        try{
            const res=await getAllMovies()
           
            console.log(res)
        }
        catch(err){
            console.log(err);
        }
        
        }

        useEffect(()=>{
            getallMovies()
        },[])
  return (
 
   
    <div>
     <Header/>

        <div className='text-center text-4xl font-bold mt-20'>Movies Collections</div>
   
        <div className='grid grid-cols-4 gap-10 m-20 '>
        <div className='border p-3 rounded shadow-lg'>
            <img src="https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg" className='h-96 w-full rounded'/>

            <h1 className='text-center text-2xl font-bold mt-3'>The Godfather</h1>
            <p className='text-center text-xl mt-2'>1972 | 9.2/10</p>
        </div>
        </div>

        <div>
            <h1 className='text-center'>Add Movie</h1>

            <form className='text-center mt-5 *:m-5 *:p-2 *:border *:rounded '>
                <input type='text'  onChange={(e => setMovies({ ...movies, name: e.target.value }))} placeholder='Movie Name' className='border p-2 m-2 rounded'/>
                <br/>
                <input type='text' onChange={(e => setMovies({ ...movies, actor: e.target.value }))} placeholder='Actor' className='border p-2 m-2 rounded'/>
                <br/>
                <input type='text' onChange={(e => setMovies({ ...movies, image: e.target.value }))} placeholder='Image URL' className='border p-2 m-2 rounded'/>
                <br/>
                
            </form>
            <button onClick={uploadMovie} className='bg-blue-600 text-white px-3 py-2 rounded font-bold m-2'>Add Movie</button>
        </div>
     </div>     
    
  )
}

export default Products
