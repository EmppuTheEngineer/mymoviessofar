import { Routes, Route } from 'react-router-dom'
import './App.css'
import MainMoviesView from '@/components/views/MainMovieView'
import SingleMovieView from '@/components/views/SingleMovieView'
import { useMovies } from './hooks/useMovies'

function App() {

  const { movies, loading, error } = useMovies()
  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>

  return (
    <>
    <h1>My Movies So Far</h1>
    <p>These are the movies I have seen so far in 2026</p>
    <Routes>
      <Route path="/" element={<MainMoviesView movies={movies} />} />
      <Route path="/movie/:slug" element={<SingleMovieView movies={movies} />} />
    </Routes>
    </>
  )
}

export default App
