import Navbar from 'components/Navbar'
import { eventbriteLink } from '../utils/config'

export default () => (
  <Navbar
    renderNormalLinks={renderNormalLinks}
    renderAnchorLinks={renderAnchorLinks}
  />
)

// Nav Links
const renderAnchorLinks = NavItem => [
  <NavItem key="3" href="#call-for-papers" isAnchor={true}>
    About
  </NavItem>,
  <NavItem key="4" href="#want-to-sponsor" isAnchor={true}>
    Features
  </NavItem>,
  <NavItem key="5" href="https://graphqlday.org" isAnchor={true}>
    Why RadixHR
  </NavItem>,
  <NavItem key="6" href="/team" isAnchor={true}>
    Mobile App
  </NavItem>,
  <NavItem key="7" href="/team" isAnchor={true}>
    Contact Us
 </NavItem>,
  <NavItem
    key="8"
    href="#get-your-ticket-padded"
    isAnchor={true}
    isButtonStyle={true}
  >
    Book A Demo
  </NavItem>,
]

const renderNormalLinks = NavItem => [
  <NavItem key="3" href="/#call-for-papers">
    Speak
  </NavItem>,
  <NavItem key="4" href="/#want-to-sponsor">
    Sponsor
  </NavItem>,
  <NavItem key="5" href="https://graphqlday.org">
    GraphQL Day
  </NavItem>,
  <NavItem key="6" href="/team">
    Team
  </NavItem>,
  <NavItem key="7" href="/#get-your-ticket-padded" isButtonStyle={true}>
    Get Tickets
  </NavItem>,
]
