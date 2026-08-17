# FLYRANK Movie App - Development Prompts & Architecture

This README documents all the development prompts and requirements used to build the FLYRANK Movie App, along with the resulting architecture.

## Project Overview

FLYRANK is a React 18 + TypeScript + Vite movie discovery and favorites management application with Firebase authentication and Realtime Database integration. The app follows the MVVM (Model-View-ViewModel) architectural pattern.

---

## Development Prompts

### 1. **Restore Application & Fix Missing Movie Cards**
**Prompt:** Restore the app to a working state with movie cards displayed
- Identified and fixed missing movie card grid
- Implemented fallback movie list when API key is missing
- Restored OMDb API integration
- Verified app builds and runs successfully

### 2. **Install Firebase and Configure Firebase Service**
**Prompt:** Create and configure Firebase for the application
- Installed Firebase SDK (modular version)
- Created environment variables for Firebase config
- Initialized Firebase app, Auth, and Firestore
- Created `.env.example` template for configuration

### 3. **Implement Favourites MVVM Structure**
**Prompt:** Implement the Favourites model, view, and custom hook with persistence logic

#### 3a. **Create Favourites Model** (FavouritesModel.ts)
- Wrapper class for favourite operations
- Methods: `loadFavourites()`, `saveFavourite()`, `deleteFavourite()`
- Delegates to Firebase service

#### 3b. **Create Favourites ViewModel** (useFavouritesViewModel.ts)
- Custom hook for managing favourite state
- Tracks: `favourites`, `loading`, `error`
- Methods: `loadMovies()`, `removeMovie()`
- Handles async operations and error management

#### 3c. **Create Favourites View** (FavouritesView.tsx)
- Displays list of saved favourite movies
- Shows loading and error states
- Provides remove button for each favourite

### 4. **Create Authentication MVVM Structure**
**Prompt:** Implement Firebase Authentication with MVVM pattern

#### 4a. **Create Auth Service** (authService.ts)
- Exports: `registerUser()`, `loginUser()`, `logoutUser()`, `subscribeToAuthChanges()`
- Handles Firebase auth operations
- Maps Firebase errors to readable messages

#### 4b. **Create Auth Model** (AuthModel.ts)
- Email validation and normalization
- Password validation (minimum 6 characters)
- Delegates auth actions to service

#### 4c. **Create Auth ViewModel** (useAuthViewModel.ts)
- Manages email, password, mode (login/register), loading, error states
- Methods: `handleSubmit()`, `toggleMode()`
- Clears password on successful authentication

#### 4d. **Create Auth View** (AuthView.tsx)
- Form with email and password inputs
- Controlled inputs
- Mode switching between login and register
- Error message display
- Submit button with loading state

### 5. **Centralize Types Under `/types` Directory**
**Prompt:** Move all type definitions to centralized location

**Created:**
- `src/types/movies.ts` — `Movie`, `OmdbSearchResponse`
- `src/types/auth.ts` — `AuthFormData`
- `src/types/context.ts` — `AuthContextValue`
- `src/types/index.ts` — re-exports all types

**Updated all imports** across:
- Components (MovieCard, Header)
- Pages (Home, Favourites, Auth)
- Services (omdbMovieService, firebaseService)
- Utilities

### 6. **Create Global Authentication Context**
**Prompt:** Create a global auth context and provider

**Features:**
- Subscribes to `onAuthStateChanged()` on mount
- Stores: `user` (current Firebase user), `authLoading` (session restoration state)
- Exposes: `logout()` function
- Unsubscribes on unmount
- Shows loading screen during auth initialization
- Wraps entire app in `main.tsx`

### 7. **Update Application Routing with Protected Routes**
**Prompt:** Implement routing with auth guards and redirects

**Routes:**
- `/` — Home (public, always accessible)
- `/auth` — Auth form (redirect to `/` if authenticated)
- `/favourites` — Favorites list (protected, redirect to `/auth` if unauthenticated)

**Route Guards:**
- `PrivateRoute` — Protects routes requiring authentication
- `AuthRoute` — Prevents authenticated users from accessing auth page
- Header persists on every page

### 8. **Redirect Unauthenticated Users to Favorites Page**
**Prompt:** When unauth user clicks favourite button from home, redirect to /auth

**Implementation:**
- Modified `handleAddFavourite()` in HomeViewModel
- Checks if user exists
- If not authenticated, navigates to `/favourites`
- PrivateRoute then redirects to `/auth`

### 9. **Move Favorite Handler to ViewModel**
**Prompt:** Move `handleAddFavourite` logic from App to HomeViewModel

**Changes:**
- Extracted favorite button handler from `App.tsx`
- Moved to `useHomeViewModel.ts`
- Includes auth check and navigation logic
- Keeps business logic separated from component layer

### 10. **Update Favourites Service with User-Scoped Storage**
**Prompt:** Store favourites under signed-in user's profile in Realtime Database

**Database Structure:**
```
users/
  {userId}/
    favourites/
      {imdbID}: { Movie object }
```

**Updated Functions:**
- `addFavourite(userId: string, movie: Movie)` — Stores movie in user's favourites
- `removeFavourite(userId: string, imdbID: string)` — Removes movie from user's favourites
- `getFavourites(userId: string)` — Fetches all user's favourites

**Requirements Met:**
- userId validation with readable errors
- No React hooks in service
- No access to `auth.currentUser` (passed explicitly)
- Preserves existing function behavior

### 11. **Add Logout Button**
**Prompt:** Add logout button and connect it with logout function

**Implementation:**
- Added logout button to Header component
- Only displays when user is authenticated
- Styled to match navigation design (red accent)
- Calls `logout()` from AuthContext
- Includes error handling

### 12. **Style Login & Create Account Pages**
**Prompt:** Create polished UI for auth pages

**Styling Features:**
- Centered card layout with gradient background
- Frosted glass effect with backdrop blur
- Animated gradient title
- Semi-transparent inputs with focus/hover effects
- Gradient blue submit button with shadow effects
- Smooth transitions and animations
- Error message styling with slide-in animation
- Mode toggle link with underline animation
- Responsive mobile design
- Loading state feedback

---

## Project Architecture

### Directory Structure

```
src/
├── components/
│   ├── Header/
│   │   ├── Header.tsx
│   │   └── Header.css
│   ├── MovieCard/
│   │   ├── MovieCard.tsx
│   │   └── MovieCard.css
│   └── ProtectedRoute/
│       └── ProtectedRoute.tsx
├── context/
│   └── AuthContext.tsx
├── pages/
│   ├── Auth/
│   │   ├── AuthModel.ts
│   │   ├── AuthView.tsx
│   │   ├── AuthView.css
│   │   └── useAuthViewModel.ts
│   ├── Favourites/
│   │   ├── FavouritesModel.ts
│   │   ├── FavouritesView.tsx
│   │   └── useFavouritesViewModel.ts
│   └── Home/
│       ├── HomeModel.ts
│       ├── HomeView.tsx
│       └── useHomeViewModel.ts
├── services/
│   ├── authService.ts
│   ├── firebaseService.ts
│   └── omdbMovieService.ts
├── types/
│   ├── auth.ts
│   ├── context.ts
│   ├── index.ts
│   └── movies.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

### MVVM Pattern

Each feature follows Model-View-ViewModel structure:

```
Service Layer
    ↓
Model (Class) — Business Logic & Validation
    ↓
ViewModel (Hook) — State Management & UI Logic
    ↓
View (Component) — UI Rendering
```

**Example: Home Feature**
- Service: `omdbMovieService.ts` (API calls)
- Model: `HomeModel.ts` (search logic)
- ViewModel: `useHomeViewModel.ts` (React state, search handler)
- View: `HomeView.tsx` (Movie grid UI)

### Authentication Flow

```
1. App loads → AuthProvider wraps app
2. AuthProvider subscribes to auth state
3. Shows loading screen while Firebase restores session
4. User navigates to /auth → AuthRoute checks if authenticated
5. If not authenticated → shows LoginForm
6. If authenticated → redirects to /
7. User logs in → Firebase Auth updates → AuthContext updates
8. AuthContext user changes → ProtectedRoute allows access to /favourites
9. User clicks logout → AuthContext updates → auto-redirects via routes
```

### Data Flow

**Adding Favorite:**
1. User clicks favorite button on MovieCard
2. `handleAddFavourite()` from HomeViewModel is called
3. Checks if `user` exists (from AuthContext)
4. If not → redirects to `/favourites` → PrivateRoute → redirects to `/auth`
5. If yes → calls `FavouritesModel.saveFavourite(userId, movie)`
6. Model calls `firebaseService.addFavourite(userId, movie)`
7. Saves to Realtime DB: `users/{userId}/favourites/{imdbID}`

**Loading Favorites:**
1. User navigates to `/favourites`
2. `useFavouritesViewModel` hook initializes
3. Extracts `user.uid` from AuthContext
4. Calls `FavouritesModel.loadFavourites(userId)`
5. Model calls `firebaseService.getFavourites(userId)`
6. Fetches from `users/{userId}/favourites`
7. Sets state, view renders favorites list

---

## Technology Stack

- **Frontend:** React 18, TypeScript
- **Build Tool:** Vite
- **Routing:** React Router v6
- **State Management:** React Hooks (useState, useEffect, useContext)
- **Authentication:** Firebase Authentication
- **Database:** Firebase Realtime Database
- **API:** OMDb Movie API
- **Styling:** CSS3 (custom, no frameworks)
- **Linting:** ESLint
- **Package Manager:** npm

---

## Environment Variables

Required `.env` variables:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_OMDB_API_KEY=
```

See `.env.example` for reference.

---

## Key Features Implemented

✅ User Authentication (Firebase Auth)
✅ User Registration & Login
✅ Protected Routes with Auth Guards
✅ Persistent Favorites (Realtime DB)
✅ Movie Search (OMDb API)
✅ User Logout
✅ Error Handling & Validation
✅ Loading States
✅ Responsive Design
✅ MVVM Architecture
✅ Type Safety (TypeScript)
✅ Fallback Movie List

---

## Build & Deploy

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Notes

- All Firebase operations are non-blocking with proper error handling
- Service layer doesn't access React hooks or auth state directly
- userId is always passed explicitly to maintain pure functions
- All types are centralized in `/types` for consistency
- MVVM pattern ensures separation of concerns
- Auth context provides global session state
- Protected routes redirect automatically based on auth status
