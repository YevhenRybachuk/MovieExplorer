import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Layout } from './components/Layout'
import { Loading } from './components/States'
import './styles.scss'
const BrowsePage = lazy(() => import('./pages/BrowsePage').then(m => ({default:m.BrowsePage})))
const DetailPage = lazy(() => import('./pages/DetailPage').then(m => ({default:m.DetailPage})))
const WatchlistPage = lazy(() => import('./pages/CollectionPages').then(m => ({default:m.WatchlistPage})))
const JournalPage = lazy(() => import('./pages/CollectionPages').then(m => ({default:m.JournalPage})))
const router = createBrowserRouter([{path:'/',element:<Layout/>,children:[{index:true,element:<BrowsePage/>},{path:'movies/:id',element:<DetailPage/>},{path:'watchlist',element:<WatchlistPage/>},{path:'journal',element:<JournalPage/>}]}])
const queryClient = new QueryClient({defaultOptions:{queries:{staleTime:1000*60*5,retry:1}}})
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><QueryClientProvider client={queryClient}><Suspense fallback={<Loading/>}><RouterProvider router={router}/></Suspense></QueryClientProvider></React.StrictMode>)
