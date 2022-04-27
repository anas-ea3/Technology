import * as React from 'react'
import Header from '../components/Header'
import HomeBanner from '../components/HomeBanner'
import '../styles/style.css'

// markup
const IndexPage = () => {
  return (
    <div className="container m-auto">
      <Header />
      <HomeBanner />
    </div>
  )
}

export default IndexPage
