import { useState } from 'react'

import Header from "./Header.jsx"

import Home from "./pages/Home.jsx"
import Projects from "./pages/Projects.jsx"
import Resume from "./pages/Resume.jsx"
import Blog from "./pages/Blog.jsx"
import About from "./pages/About.jsx"


import { BrowserRouter, Routes, Route } from 'react-router';

function App() {
    return (
        <BrowserRouter>
            <Header />
            
            <div style={{marginInline: '2.5%'}}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/resume" element={<Resume />} />
                    <Route path="/blog" element={<Blog />} />
                </Routes>
            </div>
        </BrowserRouter>
    )
}

export default App;