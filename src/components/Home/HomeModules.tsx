import React from 'react'

export default function HomeModules() {
  return (
    <div className="home-modules">
      <div className="home-container">
        <div className="home-modules-header">
          <h1 className="flex-1 text-5xl font-semibold leading-[3.3rem] mb-2">
            Modules & Features
          </h1>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ut fugiat
            incidunt necessitatibus, adipisci, cumque officiis, soluta possimus
            obcaecati corporis consequuntur quas? Quaerat necessitatibus quia
            nobis debitis obcaecati totam doloribus sint.
          </p>
        </div>

        <div className="home-modules-body">
          <div className="home-modules-list my-10">
            <div
              data-sal="slide-right"
              data-sal-delay="100"
              className="home-modules-list-card"
              style={{
                backgroundImage: `url('https://images.pexels.com/photos/3987020/pexels-photo-3987020.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260')`,
              }}
            >
              <div className="flex-1"></div>
              <div className="home-modules-list-card-body">
                <h1>Employee management & Core HR</h1>
                <p>
                  We make managing employee information easier than ever before.
                  No matter if it’s standard categories like payment
                  information, personal details, or any custom data fields, you
                  can store as much as information that you want.
                </p>
                <a href="">Read More</a>
              </div>
              <div className="home-modules-list-card-overlay"></div>
            </div>
            <div
              data-sal="slide-bottom"
              data-sal-delay="100"
              className="home-modules-list-card"
              style={{
                backgroundImage: `url('https://images.pexels.com/photos/4348403/pexels-photo-4348403.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260')`,
              }}
            >
              <div className="flex-1"></div>
              <div className="home-modules-list-card-body">
                <h1>Leave management</h1>
                <p>
                  Employees and management can submit leave requests quickly and
                  easily using RadixHR’s leave management system. It is
                  transparent to management what their employees are doing when
                  it comes to their leave and schedules.
                </p>
                <a href="">Read More</a>
              </div>
              <div className="home-modules-list-card-overlay"></div>
            </div>
            <div
              data-sal="slide-left"
              data-sal-delay="100"
              className="home-modules-list-card"
              style={{
                backgroundImage: `url('https://images.pexels.com/photos/5054211/pexels-photo-5054211.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260')`,
              }}
            >
              <div className="flex-1"></div>
              <div className="home-modules-list-card-body">
                <h1>Employee Self Service Portal</h1>
                <p>
                  You ensure transparency and reduce administrative effort by
                  providing employees with an employee self-service portal to
                  view and update their personal and official information, leave
                  requests and balances, and attendance records.
                </p>
                <a href="">Read More</a>
              </div>
              <div className="home-modules-list-card-overlay"></div>
            </div>
          </div>
          <div className="text-center">
            <button className="btn btn-primary">See All Modules</button>
          </div>
        </div>
      </div>
    </div>
  )
}
