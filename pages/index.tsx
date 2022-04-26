import type { NextPage } from 'next'
import Header from '../components/Header'
import HomeBanner from '../components/HomeBanner'

const Home: NextPage = () => {
  return (
    <div className="container m-auto">
      <HomeBanner />
    </div>
  )
}

export default Home
