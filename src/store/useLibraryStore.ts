import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { SavedMovie } from '../types'

interface LibraryState { watchlist: SavedMovie[]; ratings: SavedMovie[]; darkMode: boolean; toggleWatchlist: (show: SavedMovie) => void; saveRating: (show: SavedMovie) => void; removeRating: (id: number) => void; toggleTheme: () => void }
export const useLibraryStore = create<LibraryState>()(persist((set, get) => ({
  watchlist: [], ratings: [], darkMode: true,
  toggleWatchlist: show => set(state => ({ watchlist: state.watchlist.some(item => item.id === show.id) ? state.watchlist.filter(item => item.id !== show.id) : [show, ...state.watchlist] })),
  saveRating: show => set(state => ({ ratings: [show, ...state.ratings.filter(item => item.id !== show.id)] })),
  removeRating: id => set(state => ({ ratings: state.ratings.filter(item => item.id !== id) })),
  toggleTheme: () => set({ darkMode: !get().darkMode }),
}), { name: 'movie-explorer-library-v2' }))
