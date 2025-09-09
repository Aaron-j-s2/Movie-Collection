const movies= require("../Model/MoviesModel");


exports.getAllMovies=async(req, res)=>{

  
  console.log('inside all movies controller');
  
  

  try {
  

const allmovies = await movies.find();
    res.status(200).json(allmovies);
  } catch (err) {
    
     res.status(500).json("Err"+err);
  }

}

exports.addBook=async(req,res)=>{
    console.log("Inside addmovieController");
    console.log(req,res);
    
   
    
    
   

   try{
    
      
      

        const newMovie = new movies(req.body)
        await newMovie.save()
        res.status(200).json(newMovie)

      
    }
    catch(err){
      res.status(500).json("Err"+err)
    }
  
}