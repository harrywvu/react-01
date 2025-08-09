import { useState } from "react"

function MovieCard({ movie }) {
  // console.log({movie})
  const [likes, updateLikes] = useState(0);
  
  return (
    <div className="flex flex-col justify-between bg-white w-[300px] h-[550px] rounded-xl text-black">
      <div className="m-6 flex-grow flex flex-col">
        <img 
          className="w-[250px] h-[300px] object-cover m-auto rounded-2xl" 
          src={movie.url} 
          alt={movie.title} 
        />
        <div className="flex justify-between mt-2 mb-2">
          <h3 className="font-bold">{movie.title}</h3>
          <h5>{movie.year}</h5>
        </div>
        <hr />
        <div className="flex-grow">
          <p className="mb-2">{movie.description}</p>
        </div>
      </div>
      
      {/* Like button section - now at bottom */}
      <div className="mx-6 mb-6">
        <button className="mb-1" onClick={() => updateLikes(likes + 1)}>💗</button>
        <p>{likes} likes</p>
      </div>
    </div>
  )
}

export default MovieCard