import React from 'react'
import PeopleIcon from '../../images/people.webp'
import ChevronRight from '../../images/svg/chevron-forward-circle-sharp.svg'
import '../../styles/homeAbout.css'
import ProcessIcon from '../../images/process.jpeg'
import ManagementIcon from '../../images/management.jpeg'

export default function About() {
  return (
    <div className="home-about">
      <div
        className="home-about-header"
        data-sal="slide-up"
        data-sal-delay="300"
        data-sal-easing="ease"
      >
        <h1>Together we can envision</h1>
        <h1 className="text-primary">inspire and transform your business</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae quis
          nesciunt harum nisi vel excepturi id reiciendis ipsa sed animi,
          obcaecati officiis repellat quos est nostrum consequatur aliquam.
          Voluptates, incidunt.
        </p>
      </div>

      <div className="home-about-sections">
        <div className="home-about-sections-item">
          <div className="home-about-sections-item-img">
            <img className="h-full w-full" src={PeopleIcon} alt="" />
            <h1>People</h1>
          </div>
          <div className="home-about-sections-item-body w-full p-4">
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Repellat, dolores, dolor accusantium eius omnis fuga quis deserunt
              quos quas qui expedita, error possimus. Quia ut veritatis
              dignissimos, doloribus omnis quod?
            </p>
            <div className="home-about-sections-item-link">
              <span className="hover:underline text-primary">Read More</span>
              <img src={ChevronRight} alt="" />
            </div>
          </div>
        </div>
        <div className="home-about-sections-item">
          <div className="home-about-sections-item-img">
            <img className="h-full w-full" src={ProcessIcon} alt="" />
            <h1>Process</h1>
          </div>
          <div className="home-about-sections-item-body w-full p-4">
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Repellat, dolores, dolor accusantium eius omnis fuga quis deserunt
              quos quas qui expedita, error possimus. Quia ut veritatis
              dignissimos, doloribus omnis quod?
            </p>
            <div className="home-about-sections-item-link">
              <span className="hover:underline text-primary">Read More</span>
              <img src={ChevronRight} alt="" />
            </div>
          </div>
        </div>
        <div className="home-about-sections-item">
          <div className="home-about-sections-item-img">
            <img className="h-full w-full" src={ManagementIcon} alt="" />
            <h1>Management</h1>
          </div>
          <div className="home-about-sections-item-body w-full p-4">
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Repellat, dolores, dolor accusantium eius omnis fuga quis deserunt
              quos quas qui expedita, error possimus. Quia ut veritatis
              dignissimos, doloribus omnis quod?
            </p>
            <div className="home-about-sections-item-link">
              <span className="hover:underline text-primary">Read More</span>
              <img src={ChevronRight} alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
