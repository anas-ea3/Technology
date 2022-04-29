import React from 'react'
import '../../styles/homeFeatures.css'
import ChevronForward from '../../images/svg/chevron-forward-circle-sharp.svg'

export default function HomeFeatures() {
  return (
    <div className="home-features ">
      <div className="home-features-body">
        <h1>
          Navigating business
          <br />
          challenges, together
        </h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur
          porro officiis repellendus, dolorum deserunt quod neque? Nisi aliquam,
          error earum blanditiis accusamus, illo inventore fuga architecto
          possimus suscipit cupiditate ipsam.
        </p>
        <div className="home-features-list">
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

        <button className="btn btn-primary z-10 mt-8">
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
