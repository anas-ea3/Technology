import * as React from 'react'
import Header from '../components/Header'
import About from '../components/Home/About'
import HomeBanner from '../components/Home/HomeBanner'
import '../styles/style.css'

// markup
const IndexPage = () => {
  return (
    <div className="container m-auto">
      <Header />
      <HomeBanner />
      <About />
    </div>
  )
}

export default IndexPage
