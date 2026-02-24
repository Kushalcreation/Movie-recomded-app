import React from "react";

const Card = ({ movieData }) => {
  const { Poster, imdbID, Title, Year } = movieData;
  return (
    <li className="list-none">
      <div className="bg-slate-800  rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-300">
        <div className="w-full h-full  overflow-hidden">
          <img src={Poster} className="h-80 w-full object-cover" alt={imdbID} />
        </div>
        <div className="p-4  text-center">
          <h2 className="text-white text-lg font-semibold truncate">{Title}</h2>
          <p className="text-gray-400 text-sm mb-4">{Year}</p>

          <div className="">
            <a href={`/movie/${imdbID}`}>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full transition duration-300 w-45 cursor-pointer ">
                Watch Now
              </button>
            </a>
          </div>
        </div>
      </div>
    </li>
  );
};

export default Card;
