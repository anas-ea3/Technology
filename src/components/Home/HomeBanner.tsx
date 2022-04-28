import React from 'react'
import '../../styles/homeBanner.css'
import SunnyOutlineIcon from '../../images/svg/sunny-outline.svg'
import Shape4 from '../../images/shape4.png'
import Shape5 from '../../images/shape5.svg'
import Shape6 from '../../images/shape6.svg'
import Shape7 from '../../images/shape7.png'
import Shape8 from '../../images/shape8.png'

export default function HomeBanner() {
  return (
    <div className="home-banner">
      <div className="home-banner-wrapper">
        <div className="home-banner-content">
          <div className="w-1/2 h-full flex flex-col items-start justify-center home-banner-captions px-10">
            <h1
              data-sal="slide-up"
              data-sal-delay="300"
              data-sal-easing="ease"
              className="text-white"
            >
              People Process & Management
            </h1>
            <p
              data-sal="slide-up"
              data-sal-delay="400"
              data-sal-easing="ease"
              className="text-white"
            >
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eligendi
              tempore ducimus nihil veritatis dolorem dolor harum excepturi,
              labore, atque et magnam laboriosam ipsum nostrum perspiciatis
              inventore iusto placeat necessitatibus exercitationem.
            </p>

            <button
              data-sal="slide-up"
              data-sal-delay="500"
              data-sal-easing="ease"
              className="btn btn-primary flex items-center"
            >
              <img src={SunnyOutlineIcon} />
              Explore More About Us
            </button>
          </div>
          <div className="w-1/2 h-full"></div>
        </div>

        <span className="home-banner-overlay">
          <div className="home-banner-bottom-cover">
            <img
              src="https://ad-astra.bold-themes.com/anguis/wp-content/uploads/sites/5/2021/06/bgn-cover-bottom-2.png"
              alt="bt_bb_section_bottom_section_coverage_image"
            />
          </div>
        </span>
      </div>
      <div className="default-shape">
        <div className="shape-1">
          <img src={Shape4} alt="image" />
        </div>
        <div className="shape-2 rotateme">
          <img src={Shape5} alt="image" />
        </div>
        <div className="shape-3">
          <img src={Shape6} alt="image" />
        </div>
        <div className="shape-4">
          <img src={Shape7} alt="image" />
        </div>
        <div className="shape-5">
          <img src={Shape8} alt="image" />
        </div>
      </div>
    </div>
  )
}
