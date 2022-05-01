import React from 'react'
import '../../styles/home.css'
import Technology from '../../images/technology.webp'
import CloudIcon from '../../images/cloud-technical-features.svg'
import BIAnalytics from '../../images/bi-analytics.svg'
import ApiIcon from '../../images/usability-technical-features.svg'
import Iot from '../../images/iot-tracking.svg'

export default function TechnologyFeatures() {
  return (
    <div className="technology-features">
      <div className="technology-features-header">
        <div className="flex items-center">
          <h1
            className="flex-1 text-5xl font-semibold leading-[3.3rem]"
            data-sal="slide-right"
            data-sal-delay="500"
          >
            Technology features <br />
            <span className="text-primary">to enhance your business</span>
          </h1>
          <button
            data-sal="slide-left"
            data-sal-delay="500"
            className="btn btn-primary"
          >
            More About RadixHR
          </button>
        </div>
        <div className="flex items-center mt-10">
          <div className="w-1/2">
            <div className="technology-features-img">
              <img src={Technology} alt="" />
            </div>
          </div>
          <div className="w-1/2">
            <p className="leading-7" data-sal="slide-left" data-sal-delay="500">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Consectetur est pariatur nesciunt! Ad facilis nostrum nobis
              asperiores. Perspiciatis est, suscipit perferendis voluptate ipsum
              ipsam deserunt atque, autem minus numquam veniam.e adipisicing
              elit. Consectetur est pariatur nesciunt! Ad facilis nostrum nobis
              asperiores. Perspiciatis est, suscipit perferendis voluptate ipsum
              ipsam deserunt atque, autem minus numquam veniam.e
            </p>
          </div>
        </div>
      </div>
      <div
        className="technology-features-list"
        data-sal="slide-top"
        data-sal-delay="500"
      >
        <div className="technology-features-list-item">
          <div className="technology-features-list-item-img">
            <img src={CloudIcon} alt="" />
          </div>
          <div className="technology-features-list-item-desc">
            <h1>Cloud</h1>
            <p>
              We use a Rock-solid cloud system which ensures a secure and faster
              performance
            </p>
          </div>
        </div>
        <div className="technology-features-list-item">
          <div className="technology-features-list-item-img">
            <img src={BIAnalytics} alt="" />
          </div>
          <div className="technology-features-list-item-desc">
            <h1>BI Analytics</h1>
            <p>
              Our BI analytics helps you to analyze and visualize your
              attendance and payroll data
            </p>
          </div>
        </div>
        <div className="technology-features-list-item">
          <div className="technology-features-list-item-img">
            <img src={ApiIcon} alt="" />
          </div>
          <div className="technology-features-list-item-desc">
            <h1>API Integration</h1>
            <p>
              We have an API which can able to integrate our system to any 3rd
              party applications
            </p>
          </div>
        </div>
        <div className="technology-features-list-item">
          <div className="technology-features-list-item-img">
            <img src={Iot} alt="" />
          </div>
          <div className="technology-features-list-item-desc">
            <h1>IOT Tracking</h1>
            <p>
              Our IOT tracking system can easily access the required information
              in realtime from any location
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
