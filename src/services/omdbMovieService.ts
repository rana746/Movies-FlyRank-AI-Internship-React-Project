// This file will contain communication with the OMDb API

import type { Movie, OmdbSearchResponse } from "../types";

const API_URL = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export const fallbackMovies: Movie[] = [
  {
    Title: "Inception",
    Year: "2010",
    imdbID: "tt1375666",
    Type: "movie",
    Poster: "https://placehold.co/300x450/1f2937/ffffff?text=Inception",
  },
  {
    Title: "The Dark Knight",
    Year: "2008",
    imdbID: "tt0468569",
    Type: "movie",
    Poster: "https://placehold.co/300x450/7c2d12/ffffff?text=Dark+Knight",
  },
  {
    Title: "Avatar",
    Year: "2009",
    imdbID: "tt0499549",
    Type: "movie",
    Poster: "https://placehold.co/300x450/0f172a/ffffff?text=Avatar",
  },
  {
    Title: "The Matrix",
    Year: "1999",
    imdbID: "tt0133093",
    Type: "movie",
    Poster: "https://placehold.co/300x450/111827/ffffff?text=The+Matrix",
  },
  {
    Title: "Interstellar",
    Year: "2014",
    imdbID: "tt0816692",
    Type: "movie",
    Poster: "https://placehold.co/300x450/1d4ed8/ffffff?text=Interstellar",
  },
  {
    Title: "Harry Potter and the Sorcerer's Stone",
    Year: "2001",
    imdbID: "tt0241527",
    Type: "movie",
    Poster: "https://placehold.co/300x450/7c3aed/ffffff?text=Harry+Potter",
  },
  {
    Title: "Spider-Man: Homecoming",
    Year: "2017",
    imdbID: "tt2250912",
    Type: "movie",
    Poster: "https://placehold.co/300x450/ef4444/ffffff?text=Spider-Man",
  },
  {
    Title: "Avengers: Endgame",
    Year: "2019",
    imdbID: "tt4154796",
    Type: "movie",
    Poster: "https://placehold.co/300x450/f59e0b/ffffff?text=Endgame",
  },
  {
    Title: "Star Wars: The Force Awakens",
    Year: "2015",
    imdbID: "tt2488496",
    Type: "movie",
    Poster: "https://placehold.co/300x450/fbbf24/111827?text=Star+Wars",
  },
  {
    Title: "Finding Nemo",
    Year: "2003",
    imdbID: "tt0266543",
    Type: "movie",
    Poster: "https://placehold.co/300x450/38bdf8/111827?text=Finding+Nemo",
  },
  {
    Title: "Toy Story",
    Year: "1995",
    imdbID: "tt0114709",
    Type: "movie",
    Poster: "https://placehold.co/300x450/f97316/111827?text=Toy+Story",
  },
  {
    Title: "The Lion King",
    Year: "1994",
    imdbID: "tt0110357",
    Type: "movie",
    Poster: "https://placehold.co/300x450/facc15/111827?text=Lion+King",
  },
];

function filterFallbackMovies(query: string): Movie[] {
  const cleanedQuery = query.trim().toLowerCase();

  if (!cleanedQuery) {
    return fallbackMovies;
  }

  return fallbackMovies.filter((movie) =>
    movie.Title.toLowerCase().includes(cleanedQuery),
  );
}

export async function searchMovies(query: string): Promise<Movie[]> {
  console.log("🎬 searchMovies called with query:", query);

  if (!API_KEY) {
    const filteredMovies = filterFallbackMovies(query);
    console.log("⚠️ OMDb API key missing. Showing fallback movie list.");
    return filteredMovies;
  }

  const encodedQuery = encodeURIComponent(query);
  const url = `${API_URL}?s=${encodedQuery}&apikey=${API_KEY}`;
  console.log("🔗 API URL:", url);

  try {
    console.log("📡 Fetching from OMDb...");
    const response = await fetch(url);
    console.log("✅ Response received. Status:", response.status);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data: OmdbSearchResponse = await response.json();
    console.log("📦 Data parsed:", data);

    if (data.Response === "False") {
      return filterFallbackMovies(query);
    }

    const movies = data.Search || [];
    console.log("🎞️ Returning", movies.length, "movies");
    return movies;
  } catch (error) {
    console.error("❌ Error in searchMovies:", error);
    return filterFallbackMovies(query);
  }
}
