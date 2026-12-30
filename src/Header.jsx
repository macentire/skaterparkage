import { useState } from 'react'

import {Link} from "react-router"
import "./css/Header.css"

function NavButton(props){
  return (
      <Link to={`/${props.link_name.toLowerCase()}`}>
        {props.link_name}
      </Link>
  );
}

function Header() {

  const pages = ['Resume', 'Projects', 'Blog', 'About'];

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
            {pages.map( (page) => (
              <li key={page}>
                <NavButton
                  link_name={page}
                />
              </li>
            ))}
          </ul>
        </nav>

      </div>
      <hr />
    </div>
  );
}

export default Header;
