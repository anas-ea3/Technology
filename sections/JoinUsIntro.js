import styled, { css } from 'styled-components'
import { Subscribe } from 'unstated'

import rem from 'utils/rem'
import { textGrey } from 'utils/colors'
import { upperCaseHeading } from 'utils/mixins'
import { navHeight, mobileNavHeight } from 'utils/sizes'
import { mobile } from 'utils/media'
import { cfpLink } from '../utils/config'
import Navbar from '../components/Navbar'
import GraphBg from '../components/GraphBg'
import Container from 'components/Container'
import SectionContent from 'components/SectionContent'
import { DesktopTextBreak, MobileTextBreak } from 'components/TextBreak'
import Button from 'components/Button'
import ModalContainer from '../containers/ModalContainer'

const JoinUsIntro = () => (
  <Subscribe to={[ModalContainer]}>
    {modal => (
      <Wrapper>
        <GraphBgWrapper>
          <GraphBg />
        </GraphBgWrapper>

        <NavbarFloater>
          <Navbar />
        </NavbarFloater>

        <PopWrapper>
          <Container>
            <SectionContent>
              <Title>
                RadixHR<DesktopTextBreak /><MobileTextBreak
                  soft
                />Web based attendance <DesktopTextBreak /> management system
              </Title>
              <Description>
                Radix -TAS makes it easy to track employee attendance data with Accuracy and Efficiency. Compliance with labour laws, Radix-TAS ensures faster, more accurate payroll processing.
                See Demo
              </Description>

              <ButtonWrapper>
                <Button className="btn-transparent" onClick={() => modal.show()}>See Demo</Button>
              </ButtonWrapper>
            </SectionContent>
          </Container>
        </PopWrapper>
      </Wrapper>
    )}
  </Subscribe>
)

export default JoinUsIntro

const Wrapper = styled.section`
  position: relative;
  overflow: hidden;
  padding-top: ${rem(navHeight)};

  ${mobile(css`
    padding-top: ${rem(mobileNavHeight)};
  `)};
`

const GraphBgWrapper = styled.div`
  position: absolute;
  top: ${rem(-140)};
  right: ${rem(-40)};
  transform: rotateZ(40deg);
  background: rgba(0,85,204,.06);

  ${mobile(css`
    top: ${rem(-220)};
    right: ${rem(-310)};
    transform: scale(0.7) rotateZ(130deg) rotateX(180deg) rotateY(180deg);
  `)};
`

const PopWrapper = styled.div`
  position: relative;
`

const NavbarFloater = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2;
`

const Title = styled.h1`
  margin-top: 0;
  margin-bottom: 0;
  font-size: ${rem(45)};
  font-weight: 800;

  ${mobile(css`
    font-size: ${rem(25)};
  `)};
`

const Description = styled.p`
  margin-top: ${rem(40)};
  margin-bottom: 0;

  max-width: ${rem(620)};
  line-height: 1.5;
  color: ${textGrey};

  ${mobile(css`
    margin-top: ${rem(25)};
    font-size: ${rem(15)};
  `)};
`

const Meta = styled.div`
  margin-top: ${rem(40)};
  margin-bottom: 0;
`

const MetaItem = styled.div`
  padding-right: ${rem(70)};
  display: inline-block;

  ${mobile(css`
    width: 50%;
    padding-right: 0;
  `)};
`

const MetaItemKey = styled.div`
  ${upperCaseHeading};
`

const MetaItemValue = styled.div``

const ButtonWrapper = styled.div`
  margin-top: ${rem(40)};
  margin-bottom: 0;
`

const SecondaryLink = styled.a`
  margin-left: ${rem(30)};
`
