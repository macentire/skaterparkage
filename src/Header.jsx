import { useState } from 'react'

import {Link} from "react-router"
import "./Header.css"

function Header() {
  return (
    <div className="header">
      <div className="navbar">

        <div>
          <h1>
            <Link to="/">Ryan Armendariz-Lopez</Link>
          </h1>

          <p className="subtitle">
          Computer Science | Music | Design
          </p>
        </div>

        <nav>
          <ul>
            <li>
              <Link to="/resume">Resume</Link>
            </li>
            <li>
              <Link to="/projects">Projects</Link>
            </li>
            <li>
              <Link to="/blog">Blog</Link>
            </li>
            <li>
              <Link to="/About">About</Link>
            </li>
          </ul>
        </nav>

      </div>
      <hr />
    </div>
  );
}

export default Header;
