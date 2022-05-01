import React from 'react'
import '../../styles/homeFeatures.css'
import ChevronForward from '../../images/svg/checkmark-circle.svg'

export default function HomeFeatures() {
  return (
    <div className="home-features ">
      <div className="home-features-body">
        <h1 data-sal="slide-up" data-sal-delay="300" data-sal-easing="ease">
          Navigating business
          <br />
          challenges, together
        </h1>
        <p data-sal="slide-up" data-sal-delay="300" data-sal-easing="ease">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur
          porro officiis repellendus, dolorum deserunt quod neque? Nisi aliquam,
          error earum blanditiis accusamus, illo inventore fuga architecto
          possimus suscipit cupiditate ipsam.
        </p>
        <div
          className="home-features-list"
          data-sal="slide-up"
          data-sal-delay="500"
          data-sal-easing="ease"
        >
          <ul>
            <li>
              <img src={ChevronForward} alt="" />
              <span>Commit to Delivery Excelence</span>
            </li>
            <li>
              <img src={ChevronForward} alt="" />
              <span> Embrace Integrity And Openess</span>
            </li>
            <li>
              <img src={ChevronForward} alt="" />
              <span>Practice Responsible Stewardship</span>
            </li>
            <li>
              <img src={ChevronForward} alt="" />
              <span>Invest In An Exceptional Culture</span>
            </li>
            <li>
              <img src={ChevronForward} alt="" />
              <span>Strive To Innovate</span>
            </li>
          </ul>
        </div>

        <button
          className="btn btn-primary z-10 mt-8"
          data-sal="slide-up"
          data-sal-delay="600"
          data-sal-easing="ease"
        >
          More About RadixHR
        </button>

        <div className="home-features-overlay"></div>
      </div>
      <div className="home-features-top-section-img">
        <img
          src="https://ad-astra.bold-themes.com/anguis/wp-content/uploads/sites/5/2021/06/bgn-cover-top-1.png"
          alt="bt_bb_section_top_section_coverage_image"
        />
      </div>
      <div className="home-features-bottom-section-img">
        <img
          src="https://ad-astra.bold-themes.com/anguis/wp-content/uploads/sites/5/2021/06/bgn-cover-bottom-1.png"
          alt="bt_bb_section_bottom_section_coverage_image"
        />
      </div>
    </div>
  )
}
