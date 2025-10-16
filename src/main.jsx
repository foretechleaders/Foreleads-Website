import './index.css'
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import BlogList from './blog'
import BlogPost from './blog/Post'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter><Routes><Route path='/' element={<App />} /><Route path='/blog' element={<BlogList />} /><Route path='/blog/:slug' element={<BlogPost />} /></Routes></BrowserRouter>
  </React.StrictMode>
)
