import React from 'react'
import HeaderLogo from '../images/header-logo.svg'
import MailIcon from '../images/svg/mail.svg'
import CallIcon from '../images/svg/call.svg'
import NavigateIcon from '../images/svg/navigate.svg'
import FacebookIcon from '../images/svg/logo-facebook.svg'
import InstagramIcon from '../images/svg/logo-instagram.svg'
import TwitterIcon from '../images/svg/logo-twitter.svg'
import LinkedInIcon from '../images/svg/logo-linkedin.svg'

import '../styles/footer.css'

export default function Footer() {
  return (
    <div className="footer">
      <div className="home-container">
        <div className="footer-body">
          <div className="footer-body-item">
            <div className="footer-brand">
              <img src={HeaderLogo} className="w-full h-full" alt="" />
            </div>
            <ul>
              <li>
                <img src={CallIcon} alt="" />
                <a href="callto:+971555523570"> +971 55 55 23570</a>
              </li>
              <li>
                <img src={MailIcon} alt="" />
                <a href="mailto:admin@radixhr.com">admin@radixhr.com</a>
              </li>
              <li>
                <img src={NavigateIcon} alt="" />
                <a>PO Box 91954, Dubai</a>
              </li>
            </ul>
          </div>
          <div className="footer-body-item">
            <h1>Our Modules</h1>
            <ul>
              <li>
                <a>Employee Management & Core Services</a>
              </li>
              <li>
                <a>Leave Management</a>
              </li>
              <li>
                <a>Payroll Management</a>
              </li>
              <li>
                <a>Leave Management</a>
              </li>
              <li>
                <a>Employee Self Service Portal</a>
              </li>
              <li>
                <a>Time & Attendance</a>
              </li>
            </ul>
          </div>
          <div className="footer-body-item">
            <h1>Other Products</h1>
            <ul>
              <li>
                <a href="">Radix Report Editor</a>
              </li>
              <li>
                <a href="">RadixHR Flows</a>
              </li>
              <li>
                <a href="">Radix DMS</a>
              </li>
            </ul>
          </div>

          <div className="footer-body-item">
            <h1>Let’s Get In Touch</h1>
            <p className="text-sm">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Repudiandae cum beatae dicta ex asperiores numquam ipsam, ducimus
              ullam atque voluptas.
            </p>
            <button className="btn btn-primary mt-5">Contact Us</button>
          </div>
        </div>
      </div>
      <div className="bg-gray-100 w-full rounded-xl mt-8 mb-8 p-3">
        <div className="home-container flex items-center">
          <p className="text-sm text-gray-500 flex-1">
            ©2022 RadixHR. All rights reserved. Read our Privacy Policy & Terms
            & Conditions for more.
          </p>
          <div className="footer-social-medias">
            <p className="text-sm mr-3">Visit us on social networks</p>
            <a href="">
              <img src={FacebookIcon} alt="" />
            </a>
            <a href="">
              <img src={InstagramIcon} alt="" />
            </a>
            <a href="">
              <img src={TwitterIcon} alt="" />
            </a>
            <a href="">
              <img src={LinkedInIcon} alt="" />
            </a>
          </div>
        </div>
        <p></p>
      </div>
    </div>
  )
}
