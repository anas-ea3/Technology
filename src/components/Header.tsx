import React, { useEffect } from 'react'
import '../styles/header.css'
import HeaderLogo from '../images/header-logo.svg'
import { Link } from 'gatsby'
import BriefcaseIcon from '../images/svg/briefcase-outline.svg'

export default function Header() {
  const handleScroll = () => {
    let navbar = document.querySelector('.header')

    if (navbar) {
      if (window.scrollY > 100) {
        navbar.classList.add('header-scrolled')
      } else {
        navbar.classList.remove('header-scrolled')
      }
    }
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
  }, [])
  return (
    <div className="header">
      <div className="header-brand">
        <img src={HeaderLogo} alt="" />
      </div>
      <div className="header-menus">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/">About</Link>
          </li>
          <li>
            <Link to="/">Product</Link>
          </li>
          <li>
            <Link to="/">Modules</Link>
          </li>
          <li>
            <Link to="/">Technology</Link>
          </li>
          <li>
            <Link to="/">Pricing</Link>
          </li>
          <li>
            <Link to="/">Contact Us</Link>
          </li>
        </ul>
        <div className="ml-10">
          <button className="btn btn-primary flex">
            <img src={BriefcaseIcon} alt="" />
            Let's Meet
          </button>
        </div>
      </div>
    </div>
  )
}
