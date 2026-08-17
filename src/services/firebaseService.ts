import { initializeApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import {
  getDatabase,
  ref,
  set,
  remove,
  get,
  type Database,
} from "firebase/database";
import type { Movie } from "../types";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);

export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);
export const realtimeDb: Database = getDatabase(app);

export async function addFavourite(
  userId: string,
  movie: Movie,
): Promise<void> {
  if (!userId || userId.trim() === "") {
    throw new Error("userId is required to add a favourite");
  }

  const favouriteRef = ref(
    realtimeDb,
    `users/${userId}/favourites/${movie.imdbID}`,
  );
  await set(favouriteRef, movie);
}

export async function removeFavourite(
  userId: string,
  imdbID: string,
): Promise<void> {
  if (!userId || userId.trim() === "") {
    throw new Error("userId is required to remove a favourite");
  }

  const favouriteRef = ref(realtimeDb, `users/${userId}/favourites/${imdbID}`);
  await remove(favouriteRef);
}

export async function getFavourites(userId: string): Promise<Movie[]> {
  if (!userId || userId.trim() === "") {
    throw new Error("userId is required to fetch favourites");
  }

  const favouritesRef = ref(realtimeDb, `users/${userId}/favourites`);
  const snapshot = await get(favouritesRef);

  if (!snapshot.exists()) {
    return [];
  }

  const favouritesData = snapshot.val();
  return Object.values(favouritesData) as Movie[];
}
