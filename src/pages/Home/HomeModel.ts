import { searchMovies } from "../../services/omdbMovieService";
import type { Movie } from "../../types";

// Home-specific data and business logic
export class HomeModel {
  private readonly seedKeywords = [
    "Batman",
    "Avengers",
    "Harry Potter",
    "Star Wars",
    "Spider-Man",
    "Marvel",
    "Disney",
    "Matrix",
    "Lord of the Rings",
    "Fast",
    "Mission Impossible",
    "Pixar",
    "Horror",
    "Comedy",
    "Action",
  ];

  private getRandomKeywords(count: number): string[] {
    const shuffled = [...this.seedKeywords].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }

  private shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  private removeDuplicates(movies: Movie[]): Movie[] {
    const seenIds = new Set<string>();
    return movies.filter((movie) => {
      if (seenIds.has(movie.imdbID)) {
        return false;
      }
      seenIds.add(movie.imdbID);
      return true;
    });
  }

  async getMovies(query: string): Promise<Movie[]> {
    const cleanedQuery = query.trim();

    if (cleanedQuery.length < 2) {
      throw new Error("Search query must be at least 2 characters long");
    }

    return searchMovies(cleanedQuery);
  }

  async initialMovies(): Promise<Movie[]> {
    console.log("🎬 Fetching initial movies...");

    // Get random keywords for parallel requests
    const randomKeywords = this.getRandomKeywords(5);
    console.log("🎯 Selected keywords:", randomKeywords);

    // Fetch movies for each keyword in parallel
    const searchPromises = randomKeywords.map((keyword) =>
      searchMovies(keyword).catch((error) => {
        console.warn(`Failed to fetch movies for "${keyword}":`, error);
        return [];
      }),
    );

    const results = await Promise.all(searchPromises);
    console.log("✅ All requests completed");

    // Merge all results
    const allMovies = results.flat();
    console.log("📦 Total movies fetched:", allMovies.length);

    // Remove duplicates
    const uniqueMovies = this.removeDuplicates(allMovies);
    console.log("🔄 Unique movies:", uniqueMovies.length);

    // Shuffle and return exactly 20
    const shuffled = this.shuffleArray(uniqueMovies);
    const finalSelection = shuffled.slice(0, 20);
    console.log("🎞️ Returning", finalSelection.length, "movies");

    return finalSelection;
  }
}

export default HomeModel;
