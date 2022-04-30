import * as React from 'react'
import Header from '../components/Header'
import About from '../components/Home/About'
import HomeBanner from '../components/Home/HomeBanner'
import HomeFeatures from '../components/Home/HomeFeatures'
import TechnologyFeatures from '../components/Home/TechnologyFeatures'
import '../styles/style.css'

// markup
const IndexPage = () => {
  return (
    <div className="container m-auto">
      <Header />
      <HomeBanner />
      <About />
      <HomeFeatures />
      <TechnologyFeatures />
    </div>
  )
}

export default IndexPage
