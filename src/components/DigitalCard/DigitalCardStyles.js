import styled, { keyframes } from 'styled-components';

// Soft rose-gold palette, used only on the card so it reads as its own thing next to the dark site
const plum = '#3b2540';
const plumSoft = '#6b5470';
const rose = '#c97b84';
const roseDeep = '#b35f72';
const roseText = '#9a5560'; // darker rose for small text on cream (AA contrast)
const cream = '#fff8f5';
const gold = 'linear-gradient(135deg, #e8b4a6 0%, #d4929a 48%, #c8a2c8 100%)';

// Landscape card: identity on the left, actions and links on the right. It applies to wide screens
// and to any phone held sideways (phones are 560-930px wide in landscape).
const wide = '@media (min-width: 760px), (orientation: landscape) and (min-width: 560px)';
// A phone held sideways is also short (about 330-430px), so everything shrinks to fit
const short = '@media (orientation: landscape) and (max-height: 560px)';
// The smallest phones (about 640-700px wide sideways) cannot fit two columns of full-length values
const tiny = '@media (orientation: landscape) and (max-height: 560px) and (max-width: 759px)';

const rise = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Stage = styled.div`
  min-height: 100vh;
  padding: 2rem 1.6rem calc(4rem + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  align-items: center;
  background:
    radial-gradient(60rem 40rem at 8% -8%, rgba(232, 180, 166, 0.3), transparent 62%),
    radial-gradient(50rem 40rem at 104% 12%, rgba(212, 146, 154, 0.22), transparent 60%),
    radial-gradient(64rem 50rem at 50% 112%, rgba(200, 162, 200, 0.24), transparent 62%),
    #151021;
  ${wide} { padding-top: 1.4rem; padding-bottom: 3rem; }
  ${short} { padding: 0.4rem 1.2rem 1.6rem; }
`;

export const TopBar = styled.div`
  width: 100%;
  max-width: 42rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.8rem;
  ${wide} { max-width: 98rem; margin-bottom: 0.6rem; }
  ${short} { margin-bottom: 0; }
`;

export const BackLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 4.4rem;
  font-size: 1.4rem;
  color: rgba(255, 240, 236, 0.85);
  transition: color 0.25s ease;
  &:hover { color: #fff; }
  &:focus-visible { outline: 3px solid #e8b4a6; outline-offset: 3px; border-radius: 4px; }
  ${short} { min-height: 3.6rem; font-size: 1.3rem; }
`;

export const Card = styled.article`
  position: relative;
  width: 100%;
  max-width: 42rem;
  overflow: hidden;
  border-radius: 3.2rem;
  color: ${plum};
  background: linear-gradient(180deg, ${cream} 0%, #fdeee9 100%);
  box-shadow: 0 3rem 8rem rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(232, 180, 166, 0.55);
  animation: ${rise} 0.6s ease both;
  @media (prefers-reduced-motion: reduce) { animation: none; }
  ${wide} {
    display: flex;
    max-width: 98rem;
  }
  ${short} { border-radius: 2.4rem; }
`;

// ── Identity (left panel in landscape, top of the card in portrait) ─────────────

export const Cover = styled.div`
  position: relative;
  height: 14rem;
  background: ${gold};
  overflow: hidden;
  &::before, &::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.16);
  }
  &::before { width: 18rem; height: 18rem; right: -5rem; top: -8rem; }
  &::after { width: 12rem; height: 12rem; left: -4rem; bottom: -7rem; }
  ${wide} { display: none; }
`;

export const Sprig = styled.svg`
  position: absolute;
  width: 11rem;
  height: 11rem;
  bottom: -1rem;
  ${({ $flip }) => ($flip ? 'left: 0.4rem; transform: scaleX(-1);' : 'right: 0.4rem;')}
  z-index: 1;
`;

export const AvatarRing = styled.div`
  position: relative;
  z-index: 2;
  width: 13rem;
  height: 13rem;
  margin: -6.5rem auto 0;
  padding: 0.4rem;
  border-radius: 50%;
  background: ${gold};
  box-shadow: 0 1rem 2.4rem rgba(179, 95, 114, 0.35);
  ${wide} {
    width: 12rem;
    height: 12rem;
    margin: 0 auto 1.6rem;
    background: rgba(255, 255, 255, 0.7);
    box-shadow: 0 1rem 2.4rem rgba(59, 37, 64, 0.22);
  }
  ${short} { width: 8.4rem; height: 8.4rem; margin-bottom: 0.8rem; }
`;

export const Avatar = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  object-position: 50% 12%;
  border: 0.5rem solid ${cream};
`;

export const Name = styled.h1`
  font-family: 'Playfair Display', Georgia, 'Times New Roman', serif;
  font-size: 3.6rem;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: 0.01em;
  color: ${plum};
  ${wide} { font-size: 3.4rem; }
  ${short} { font-size: 2.6rem; }
`;

export const Role = styled.p`
  margin-top: 0.8rem;
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: ${roseText};
`;

export const Focus = styled.p`
  margin-top: 0.4rem;
  font-size: 1.45rem;
  color: ${plumSoft};
`;

export const Divider = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin: 1.6rem auto;
  width: 12rem;
  &::before, &::after { content: ''; flex: 1; height: 1px; background: linear-gradient(90deg, transparent, ${rose}); }
  &::after { transform: scaleX(-1); }
  span { width: 0.7rem; height: 0.7rem; background: ${rose}; transform: rotate(45deg); border-radius: 1px; }
`;

export const Meta = styled.p`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.4rem 1.4rem;
  font-size: 1.4rem;
  color: ${plumSoft};
  span { display: inline-flex; align-items: center; gap: 0.5rem; }
`;

export const Tagline = styled.p`
  max-width: 31rem;
  margin: 1.6rem auto 0;
  font-family: 'Playfair Display', Georgia, 'Times New Roman', serif;
  font-style: italic;
  font-size: 1.65rem;
  line-height: 1.55;
  color: #5a4560;
`;

export const Identity = styled.div`
  text-align: center;
  ${wide} {
    position: relative;
    overflow: hidden;
    flex: 0 0 36%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 3.2rem 2.4rem;
    background: ${gold};
    &::before, &::after {
      content: '';
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.16);
    }
    &::before { width: 24rem; height: 24rem; right: -10rem; top: -10rem; }
    &::after { width: 18rem; height: 18rem; left: -7rem; bottom: -7rem; }
    > * { position: relative; z-index: 1; }
    /* text now sits on the gold, so use the plum tones for contrast */
    ${Role} { color: ${plum}; }
    ${Focus}, ${Meta} { color: #4c3552; }
    ${Tagline} { color: ${plum}; margin-top: 1.4rem; }
    ${short} {
      flex-basis: 31%;
      padding: 1.4rem 1.2rem;
      ${Role} { margin-top: 0.4rem; font-size: 1.1rem; letter-spacing: 0.14em; }
      ${Focus}, ${Meta} { font-size: 1.2rem; }
      ${Divider} { margin: 0.8rem auto; }
      ${Tagline} { margin-top: 0.8rem; font-size: 1.25rem; line-height: 1.4; }
    }
    ${Divider} {
      margin: 1.2rem auto;
      &::before, &::after { background: linear-gradient(90deg, transparent, rgba(59, 37, 64, 0.55)); }
      span { background: ${plum}; }
    }
  }
`;

export const IdBody = styled.div`
  padding: 1.8rem 2.4rem 0;
  @media (max-width: 450px) { padding: 1.6rem 1.6rem 0; }
  ${wide} { padding: 0; }
`;

// ── Main (actions, links, QR) ───────────────────────────────────────────────────

export const Main = styled.div`
  padding: 0 2.4rem 2.6rem;
  text-align: center;
  @media (max-width: 450px) { padding: 0 1.6rem 2.2rem; }
  ${wide} {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 2.8rem 3rem;
  }
  ${short} { padding: 1.2rem 1.6rem; }
`;

const buttonBase = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  border-radius: 5rem;
  font-family: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
  -webkit-tap-highlight-color: transparent;
  &:hover { transform: translateY(-1px); }
  &:active { transform: translateY(0); }
  &:focus-visible { outline: 3px solid ${plum}; outline-offset: 3px; }
`;

export const Primary = styled.a`
  ${buttonBase}
  width: 100%;
  min-height: 5.4rem;
  margin-top: 2.2rem;
  font-size: 1.7rem;
  color: #fff;
  background: linear-gradient(135deg, ${rose}, ${roseDeep});
  box-shadow: 0 0.8rem 2rem rgba(179, 95, 114, 0.35);
  &:hover { box-shadow: 0 1rem 2.4rem rgba(179, 95, 114, 0.45); }
  ${wide} { flex: 1.6 1 18rem; width: auto; margin-top: 0; min-height: 5rem; }
  ${short} { min-height: 4rem; font-size: 1.4rem; }
`;

export const Pair = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 1rem;
  &[data-single='true'] { grid-template-columns: 1fr; }
  /* in landscape the buttons share one row with "Save to contacts" */
  ${wide} { display: contents; }
`;

export const Ghost = styled.button`
  ${buttonBase}
  min-height: 4.8rem;
  font-size: 1.5rem;
  color: ${roseText};
  background: transparent;
  border: 1.5px solid rgba(201, 123, 132, 0.55);
  &:hover { background: rgba(201, 123, 132, 0.1); }
  ${wide} { flex: 1 1 11rem; min-height: 5rem; }
  ${short} { min-height: 4rem; font-size: 1.3rem; }
`;

export const Actions = styled.div`
  ${wide} { display: flex; flex-wrap: wrap; gap: 1rem; }
`;

export const Live = styled.p`
  min-height: 1.8rem;
  margin-top: 0.6rem;
  font-size: 1.3rem;
  font-weight: 600;
  text-align: center;
  color: ${roseText};
  ${wide} { text-align: left; margin-top: 0.4rem; }
  ${short} { min-height: 1.4rem; margin-top: 0.2rem; font-size: 1.2rem; }
`;

export const Links = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  margin-top: 0.8rem;
  text-align: left;
  ${wide} {
    display: grid;
    /* two columns only when each is wide enough to show an email in full; otherwise one */
    grid-template-columns: repeat(auto-fit, minmax(26.5rem, 1fr));
    gap: 0.9rem 1rem;
    margin-top: 1rem;
    /* an odd one out spans the full row instead of leaving a hole */
    li:last-child:nth-child(odd) { grid-column: 1 / -1; }
  }
  ${short} { grid-template-columns: repeat(auto-fit, minmax(19.5rem, 1fr)); gap: 0.5rem 0.8rem; margin-top: 0.4rem; }
  ${tiny} { grid-template-columns: 1fr; }
`;

export const LinkRow = styled.a`
  display: flex;
  align-items: center;
  gap: 1.4rem;
  min-height: 5.6rem;
  padding: 0.8rem 1.4rem 0.8rem 1rem;
  border-radius: 2rem;
  color: ${plum};
  background: rgba(201, 123, 132, 0.08);
  border: 1px solid rgba(201, 123, 132, 0.25);
  transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
  -webkit-tap-highlight-color: transparent;
  &:hover { transform: translateY(-1px); border-color: ${rose}; background: rgba(201, 123, 132, 0.14); }
  &:focus-visible { outline: 3px solid ${plum}; outline-offset: 2px; }
  ${wide} { gap: 1.1rem; min-height: 5.2rem; padding: 0.6rem 1.2rem 0.6rem 0.8rem; }
  ${short} { gap: 0.8rem; min-height: 3.6rem; padding: 0.3rem 0.8rem 0.3rem 0.5rem; border-radius: 1.4rem; }
`;

export const IconBubble = styled.span`
  flex: 0 0 4rem;
  height: 4rem;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: #fff;
  background: ${gold};
  ${wide} { flex-basis: 3.6rem; height: 3.6rem; }
  ${short} { flex-basis: 2.8rem; height: 2.8rem; }
`;

export const RowText = styled.span`
  display: flex;
  flex-direction: column;
  min-width: 0;
  small { font-size: 1.15rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: ${roseText}; }
  strong { font-size: 1.5rem; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  ${wide} { strong { font-size: 1.3rem; } }
  ${short} { small { font-size: 0.95rem; } strong { font-size: 1.2rem; } }
`;

export const QrTitle = styled.h2`
  font-family: 'Playfair Display', Georgia, 'Times New Roman', serif;
  font-size: 2rem;
  font-weight: 600;
  color: ${plum};
  ${wide} { grid-area: title; align-self: end; }
  ${short} { font-size: 1.5rem; }
`;

export const QrDesc = styled.p`
  margin-top: 0.4rem;
  font-size: 1.3rem;
  color: ${plumSoft};
  ${wide} { grid-area: desc; }
  ${short} { font-size: 1.1rem; }
`;

export const QrUrl = styled(QrDesc)`
  ${wide} { grid-area: url; align-self: start; margin-top: 0; font-weight: 600; }
`;

export const QrTile = styled.div`
  width: 18rem;
  height: 18rem;
  margin: 1.4rem auto 0.8rem;
  padding: 1.4rem;
  border-radius: 2rem;
  background: #fff;
  border: 1.5px solid rgba(201, 123, 132, 0.45);
  box-shadow: 0 0.8rem 2rem rgba(179, 95, 114, 0.18);
  img { display: block; width: 100%; height: 100%; }
  ${wide} { grid-area: qr; width: 12.4rem; height: 12.4rem; margin: 0; padding: 0.9rem; border-radius: 1.6rem; }
  ${short} { width: 8rem; height: 8rem; padding: 0.5rem; border-radius: 1.2rem; }
`;

export const QrBlock = styled.section`
  margin-top: 2.8rem;
  padding-top: 2.4rem;
  border-top: 1px dashed rgba(201, 123, 132, 0.5);
  text-align: center;
  ${wide} {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-template-areas: 'title qr' 'desc qr' 'url qr';
    grid-template-rows: 1fr auto 1fr;
    column-gap: 2rem;
    align-items: center;
    margin-top: 1.6rem;
    padding-top: 1.6rem;
    text-align: left;
  }
  ${short} { margin-top: 0.8rem; padding-top: 0.8rem; column-gap: 1.2rem; }
`;

export const FootLink = styled.a`
  display: inline-block;
  margin-top: 2rem;
  padding: 1rem 0.4rem;
  font-size: 1.4rem;
  font-weight: 600;
  color: ${roseText};
  border-bottom: 1px solid transparent;
  &:hover { border-bottom-color: ${roseText}; }
  &:focus-visible { outline: 3px solid ${plum}; outline-offset: 2px; border-radius: 4px; }
  /* the "Full portfolio" link in the top bar already covers this in landscape */
  ${wide} { display: none; }
`;
