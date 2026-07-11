import React, { useState } from "react";
import './navbar.scss'
import { GiByzantinTemple } from "react-icons/gi"
import { IoMdCloseCircle } from "react-icons/io"
import { TbGridDots } from "react-icons/tb"

const Navbar= ({ onNavigate })=> {
  const[active, setActive] = useState('navBar');
  //Function to toggle navBar
  const showNav= ()=>{
    setActive('navBar activeNavbar')
  };
  //Function to remove navBar
  const removeNavbar= ()=>{
    setActive('navBar')
  };

  return (
    <section className='navBarSection'>
      <header className="header flex">
        <div className="logoDiv">
          <a href="#" className="logo flex">
            <h1><GiByzantinTemple className="icon"/>
            Indian_Temples.</h1>
          </a>
        </div>

        <div className={active}>
          <ul className="navLists flex">
            <li className="navItem">
              <a href="#" className="navLink" onClick={e => { e.preventDefault(); onNavigate && onNavigate('home'); removeNavbar(); }}>Home</a>
            </li>

             <li className="navItem">
              <a href="#" className="navLink" onClick={e => { e.preventDefault(); onNavigate && onNavigate('packages'); removeNavbar(); }}>Packages</a>
            </li>

             <li className="navItem">
              <a href="#" className="navLink" onClick={e => { e.preventDefault(); onNavigate && onNavigate('about'); removeNavbar(); }}>About</a>
            </li>

             <li className="navItem">
              <a href="#" className="navLink" onClick={e => { e.preventDefault(); onNavigate && onNavigate('reviews'); removeNavbar(); }}>Pages</a>
            </li>

             <li className="navItem">
              <a href="#" className="navLink" onClick={e => { e.preventDefault(); onNavigate && onNavigate('news'); removeNavbar(); }}>News</a>
            </li>

             <li className="navItem">
              <a href="#" className="navLink" onClick={e => { e.preventDefault(); onNavigate && onNavigate('contact'); removeNavbar(); }}>Contact</a>
            </li>
            <button className='btn' onClick={() => { onNavigate && onNavigate('packages'); removeNavbar(); }}>
              BOOK NOW
            </button>
          </ul>

          <div onClick={removeNavbar} className="closeNavbar">
            <IoMdCloseCircle  className="icon" />
          </div>
        </div>
         
         <div  onClick={showNav} className="toggleNavbar">
          <TbGridDots className='icon'/>
         </div>
      </header>


    </section>
  )
}

export default Navbar
