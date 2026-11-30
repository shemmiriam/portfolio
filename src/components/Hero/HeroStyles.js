import styled from 'styled-components';

export const LeftSection = styled.div`
  width: 100%;
  @media ${(props) => props.theme.breakpoints.sm} {
    width: 80%;
    display: flex;
    flex-direction: column;
    margin: 0 auto;
  }
  @media ${(props) => props.theme.breakpoints.md} {
    width: 100%;
    display: flex;
    flex-direction: column;
    margin: 0 auto;
  }
`;

export const HeroWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 3.5rem;
  width: 100%;
  padding: 0.5rem 0 1.5rem;
  @media ${(props) => props.theme.breakpoints.md} {
    gap: 2rem;
  }
  @media ${(props) => props.theme.breakpoints.sm} {
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    padding: 0.5rem 0 1rem;
  }
`;

export const ProfileSide = styled.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const AvatarRing = styled.div`
  background: linear-gradient(
    135deg,
    #f09433 0%,
    #e6683c 25%,
    #dc2743 50%,
    #cc2366 75%,
    #bc1888 100%
  );
  border-radius: 50%;
  padding: 3px;
  width: 210px;
  height: 210px;
  flex-shrink: 0;
  box-shadow: 0 0 24px rgba(220, 39, 67, 0.35);
  @media ${(props) => props.theme.breakpoints.md} {
    width: 175px;
    height: 175px;
  }
  @media ${(props) => props.theme.breakpoints.sm} {
    width: 140px;
    height: 140px;
  }
`;

export const AvatarImg = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  object-position: 50% 12%;
  filter: brightness(1.08) contrast(1.06) saturate(1.12);
  border: 3px solid #0f1624;
  display: block;
`;

export const TextSide = styled.div`
  flex: 1;
  min-width: 0;
`;

export const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.6rem;
  margin-bottom: 40px;
  /* the shared Button carries its own bottom margin; the row owns the spacing instead */
  & > div { margin: 0; }
  @media ${(props) => props.theme.breakpoints.sm} {
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
    /* two stacked full-width buttons: give both a comfortable tap height */
    & > div { height: 44px; margin-bottom: 0; }
  }
`;

// Same footprint as the Download CV button, in the rose-gold of the digital card
export const CardCta = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  width: 262px;
  max-width: 100%;
  height: 64px;
  border-radius: 50px;
  font-size: 22px;
  font-weight: 600;
  color: #3b2540;
  background: linear-gradient(135deg, #f1c9bb 0%, #e3a3a8 50%, #d3b0d3 100%);
  box-shadow: 0 8px 22px rgba(212, 146, 154, 0.3);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  &:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(212, 146, 154, 0.45); cursor: pointer; }
  &:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
  @media ${(props) => props.theme.breakpoints.md} {
    width: 184px;
    height: 48px;
    font-size: 16px;
  }
  @media ${(props) => props.theme.breakpoints.sm} {
    width: 100%;
    height: 44px;
    font-size: 15px;
  }
`;
