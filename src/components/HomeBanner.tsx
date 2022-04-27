import React from 'react'
import '../styles/homeBanner.css'

export default function HomeBanner() {
  return (
    <div className="home-banner">
      <div className="home-banner-wrapper">
        <span className="home-banner-overlay">
          <div className="home-banner-bottom-cover">
            <img
              src="https://ad-astra.bold-themes.com/anguis/wp-content/uploads/sites/5/2021/06/bgn-cover-bottom-2.png"
              alt="bt_bb_section_bottom_section_coverage_image"
            />
          </div>
        </span>
      </div>
    </div>
  )
}
