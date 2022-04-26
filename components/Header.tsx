import Image from 'next/image'
import React from 'react'
import HeaderLogoBg from '../images/header-logo.svg'

export default function Header() {
  return (
    <header className="site-header">
      <div className="flex-1">
        <div className="site-header-logo">
          <Image src={HeaderLogoBg} alt="Header logo background" />
        </div>
      </div>

      <div className="site-header-menus">
        <div className="site-header-menu">
          <a href="#">Home</a>
        </div>
        <div className="site-header-menu">
          <a href="#">About</a>
        </div>
        <div className="site-header-menu">
          <a href="#">Product</a>
        </div>
        <div className="site-header-menu">
          <a href="#">Modules</a>
        </div>
        <div className="site-header-menu">
          <a href="#">Pricing</a>
        </div>
        <div className="site-header-menu">
          <a href="#">Contact</a>
        </div>
      </div>
      <div className="site-header-btn">
        <button>Request for qoute</button>
      </div>
    </header>
  )
}
