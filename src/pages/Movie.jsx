import axios from "axios";
import React, { useEffect, useState } from "react";
import Card from "../components/Card";

const Movie = () => {
  const [data, SetData] = useState([]);
  const API =
    "https://www.omdbapi.com/?i=tt3896198&apikey=1c12799f&s=titanic&page=1";

  const getMovieData = async () => {
    try {
      const res = await axios.get(API);
      SetData(res.data.Search);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getMovieData();
  }, []);

  return (
    <section className="min-h-screen bg-slate-900 py-10 px-5">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-white md:text-4xl text-3xl font-bold text-center mb-10">
          MOVIE LIST
        </h1>
        <ul className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {data.map((curElement) => {
            return <Card key={curElement.imdbID} movieData={curElement} />;
          })}
        </ul>
      </div>
    </section>
  );
};
export default Movie;
