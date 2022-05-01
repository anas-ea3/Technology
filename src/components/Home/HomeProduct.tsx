import React, { useState } from 'react'
import GoalIcon from '../../images/goal.png'
import ModulesIcon from '../../images/3d-design.png'
import PricingIcon from '../../images/pricing.png'
import AddOnsIcon from '../../images/extension.png'
import BrandIcon from '../../images/brand-icon-edge-img.svg'

export default function HomeProduct() {
  const [currentStep, setCurrentStep] = useState(1)

  return (
    <div className="home-product">
      <div className="home-container">
        <div className="home-product-body">
          <div className="w-1/2">
            <div className="home-product-body-img border border-gray-200 mr-3 rounded-md shadow-xl flex items-center justify-around p-2">
              <img
                src="https://pulse-star.netlify.app/static/radixhr-dashboard-2-169513b17cf2665367813d6e33a2700e.png"
                alt=""
              />
            </div>
          </div>
          <div
            className="w-1/2 ml-10"
            data-sal="slide-left"
            data-sal-delay="100"
          >
            <h1 className="font-semibold text-4xl">
              Our Software
              <br />
              <span className="text-primary">RadixHR</span>
            </h1>
            <p className="my-5">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Voluptatem aliquam provident, quam sit doloremque temporibus
              voluptatibus quod, necessitatibus quia recusandae, blanditiis
              consectetur nostrum a excepturi. Modi, cumque eum! Nostrum, ex?
            </p>
            <div
              className="home-product-body-item relative"
              onClick={() => setCurrentStep(1)}
            >
              <div className="home-product-step-icon">
                <img src={GoalIcon} alt="" />
              </div>
              <div className="home-product-step-content">
                <h4
                  className={
                    currentStep === 1
                      ? 'text-primary !text-2xl'
                      : 'text-black text-xl'
                  }
                >
                  Our Goal
                </h4>
                {currentStep === 1 && (
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Ullam saepe tenetur aspernatur deleniti fugit. Consectetur
                    voluptate consequuntur quas nihil consequatur atque nobis
                    dignissimos repellat sunt praesentium porro, illo
                    temporibus. Sunt.
                  </p>
                )}
              </div>
            </div>
            <div
              className="home-product-body-item relative"
              onClick={() => setCurrentStep(2)}
            >
              <div className="home-product-step-icon">
                <img src={ModulesIcon} alt="" />
              </div>
              <div className="home-product-step-content">
                <h4
                  className={
                    currentStep === 2
                      ? 'text-primary !text-2xl'
                      : 'text-black text-xl'
                  }
                >
                  Modules
                </h4>
                {currentStep === 2 && (
                  <>
                    <p>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Ullam saepe tenetur aspernatur deleniti fugit. Consectetur
                      voluptate consequuntur quas nihil consequatur atque nobis
                      dignissimos repellat sunt praesentium porro, illo
                      temporibus. Sunt.
                    </p>
                    <ul className="my-3 text-sm list-disc pl-4">
                      <li className="mb-1 text-gray-500">Employee Managment</li>
                      <li className="mb-1 text-gray-500">Leave Managment</li>
                      <li className="mb-1 text-gray-500">Payroll Managment</li>
                      <li className="mb-1 text-gray-500">
                        Documents Managment
                      </li>
                      <li className="mb-1 text-gray-500">
                        Employee Self Service Portal
                      </li>
                      <li className="mb-1 text-gray-500">Time & Attendance</li>
                    </ul>

                    <a href="" className="text-primary underline">
                      Find More Modules
                    </a>
                  </>
                )}
              </div>
            </div>
            <div
              className="home-product-body-item relative"
              onClick={() => setCurrentStep(3)}
            >
              <div className="home-product-step-icon">
                <img src={PricingIcon} alt="" />
              </div>
              <div className="home-product-step-content">
                <h4
                  className={
                    currentStep === 3
                      ? 'text-primary !text-2xl'
                      : 'text-black text-xl'
                  }
                >
                  Pricing
                </h4>
                {currentStep === 3 && (
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Ullam saepe tenetur aspernatur deleniti fugit. Consectetur
                    voluptate consequuntur quas nihil consequatur atque nobis
                    dignissimos repellat sunt praesentium porro, illo
                    temporibus. Sunt.
                  </p>
                )}
              </div>
            </div>
            <div
              className="home-product-body-item relative"
              onClick={() => setCurrentStep(4)}
            >
              <div className="home-product-step-icon">
                <img src={AddOnsIcon} alt="" />
              </div>
              <div className="home-product-step-content">
                <h4
                  className={
                    currentStep === 4
                      ? 'text-primary !text-2xl'
                      : 'text-black text-xl'
                  }
                >
                  Addons
                </h4>
                {currentStep === 4 && (
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Ullam saepe tenetur aspernatur deleniti fugit. Consectetur
                    voluptate consequuntur quas nihil consequatur atque nobis
                    dignissimos repellat sunt praesentium porro, illo
                    temporibus. Sunt.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
        <div
          className="home-product-details"
          data-sal="slide-bottom"
          data-sal-delay="100"
        >
          <div className="w-1/4 mr-2">
            <h1 className="text-xl font-semibold">
              Enjoy the people you work with
            </h1>
            <div className="flex items-center mt-4 cursor-pointer">
              <img src={BrandIcon} className="w-8 h-8 mr-2" alt="" />
              <span className="text-primary font-semibold hover:underline">
                Know More RadixHR
              </span>
            </div>
          </div>
          <div className="w-1/4 mr-2">
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Porro,
              sunt inventore. Cupiditate suscipit neque nostrum incidunt
              exercitationem officiis maxime magnam mollitia. Libero ut
              pariatur, aperiam est praesentium possimus sapiente at.
            </p>
          </div>
          <div className="w-1/4 mr-2">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur
              accusamus ab nobis ex odio cupiditate, neque iusto veritatis,
              illum itaque aperiam quod reprehenderit quas, debitis amet nostrum
              esse eius excepturi?
            </p>
          </div>
          <div className="w-1/4 mr-2">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vitae
              assumenda quod saepe dolorem rem nostrum itaque animi cupiditate
              ratione, modi vero corrupti, odio, libero nobis. Exercitationem
              odio autem sunt deserunt!
            </p>
          </div>
        </div>
      </div>

      <div className="home-product-bottom-cover">
        <img
          src="https://ad-astra.bold-themes.com/anguis/wp-content/uploads/sites/5/2021/06/bgn-cover-bottom-1.png"
          alt="bt_bb_section_bottom_section_coverage_image"
        />
      </div>
      {/* <div className="home-product-top-cover">
        <img
          src="https://ad-astra.bold-themes.com/anguis/wp-content/uploads/sites/5/2021/06/bgn-cover-top-4.png"
          alt="bt_bb_section_top_section_coverage_image"
        />
      </div> */}
    </div>
  )
}
