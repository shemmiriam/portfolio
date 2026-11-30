import React, { useEffect, useRef, useState } from 'react';
import {
  FiArrowLeft, FiCheck, FiCopy, FiDownload, FiGithub, FiGlobe, FiInstagram,
  FiLinkedin, FiMail, FiMapPin, FiPhone, FiShare2, FiUserPlus,
} from 'react-icons/fi';
import { personalInfo, CARD_URL, SITE_URL } from '../../constants/constants';
import {
  Stage, TopBar, BackLink, Card, Identity, Cover, Sprig, AvatarRing, Avatar, IdBody, Name, Role,
  Focus, Divider, Meta, Tagline, Main, Actions, Primary, Pair, Ghost, Links, LinkRow, IconBubble,
  RowText, QrBlock, QrTitle, QrDesc, QrUrl, QrTile, Live, FootLink,
} from './DigitalCardStyles';

// "Software Engineer | AI Solutions Engineer | Digital Public Infrastructure" -> headline + focus areas
const [headline, ...areas] = personalInfo.title.split('|').map((s) => s.trim());
const focus = areas.map((a) => a.replace(/ Engineer$/, '')).join(' · ');

const handle = (url) => url.replace(/\/+$/, '').split('/').pop();
const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '');

const SprigArt = ({ flip }) => (
  <Sprig $flip={flip} viewBox="0 0 120 120" aria-hidden="true" fill="none">
    <g stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity="0.6">
      <path d="M12 112C42 84 62 52 104 14" />
      <path d="M34 90c-5-14 1-25 14-29 3 13-3 24-14 29z" fill="#fff" fillOpacity="0.28" />
      <path d="M56 66c-3-14 4-24 17-26 1 13-5 23-17 26z" fill="#fff" fillOpacity="0.28" />
      <path d="M78 42c-1-12 6-20 18-21 0 11-6 19-18 21z" fill="#fff" fillOpacity="0.28" />
      <path d="M44 82c10-2 20 2 24 12-12 2-21-2-24-12z" fill="#fff" fillOpacity="0.22" />
      <path d="M66 58c10-2 19 2 23 11-11 2-20-2-23-11z" fill="#fff" fillOpacity="0.22" />
    </g>
  </Sprig>
);

const links = [
  { label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, Icon: FiMail },
  // tel: wants digits only, so spaces are dropped from the link but kept in the visible number
  { label: 'Phone', value: personalInfo.phone, href: personalInfo.phone && `tel:${personalInfo.phone.replace(/[^\d+]/g, '')}`, Icon: FiPhone },
  { label: 'LinkedIn', value: handle(personalInfo.linkedin || ''), href: personalInfo.linkedin, Icon: FiLinkedin, external: true },
  { label: 'GitHub', value: handle(personalInfo.github || ''), href: personalInfo.github, Icon: FiGithub, external: true },
  { label: 'Instagram', value: personalInfo.instagram ? `@${handle(personalInfo.instagram)}` : '', href: personalInfo.instagram, Icon: FiInstagram, external: true },
  { label: 'Portfolio', value: bare(SITE_URL), href: `${SITE_URL}/`, Icon: FiGlobe, external: true },
  { label: 'Resume', value: 'Download my CV', href: personalInfo.resumeUrl, Icon: FiDownload },
].filter((l) => l.href && l.value);

const DigitalCard = () => {
  const [canShare, setCanShare] = useState(false);
  const [note, setNote] = useState('');
  const timer = useRef(null);

  useEffect(() => {
    setCanShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
    return () => clearTimeout(timer.current);
  }, []);

  const flash = (msg) => {
    setNote(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNote(''), 2500);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CARD_URL);
      flash('Link copied. Paste it anywhere.');
    } catch (e) {
      // Older browsers / blocked clipboard: select-and-copy fallback
      const ta = document.createElement('textarea');
      ta.value = CARD_URL;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(ta);
      flash(ok ? 'Link copied. Paste it anywhere.' : `Copy this link: ${CARD_URL}`);
    }
  };

  const share = async () => {
    try {
      await navigator.share({
        title: `${personalInfo.name} — Digital Card`,
        text: `Connect with ${personalInfo.name}, ${headline}`,
        url: CARD_URL,
      });
    } catch (e) {
      // Closing the share sheet is not an error; anything else falls back to copying
      if (!e || e.name !== 'AbortError') copy();
    }
  };

  return (
    <Stage>
      <TopBar>
        <BackLink href="/">
          <FiArrowLeft aria-hidden="true" /> Full portfolio
        </BackLink>
      </TopBar>

      <Card aria-label={`${personalInfo.name}, digital business card`}>
        <Identity>
          <Cover>
            <SprigArt flip />
            <SprigArt />
          </Cover>
          <AvatarRing>
            <Avatar src="/images/miriam-profile.jpg" alt={`Portrait of ${personalInfo.name}`} />
          </AvatarRing>

          <IdBody>
            <Name>{personalInfo.name}</Name>
            <Role>{headline}</Role>
            {focus && <Focus>{focus}</Focus>}
            <Divider aria-hidden="true"><span /></Divider>
            <Meta>
              {personalInfo.location && (
                <span><FiMapPin aria-hidden="true" /> {personalInfo.location}</span>
              )}
            </Meta>
            {personalInfo.tagline && <Tagline>“{personalInfo.tagline}”</Tagline>}
          </IdBody>
        </Identity>

        <Main>
          <Actions>
            <Primary href="/api/vcard/" download="Miriam-Shem.vcf">
              <FiUserPlus size="2rem" aria-hidden="true" /> Save to contacts
            </Primary>
            <Pair data-single={canShare ? 'false' : 'true'}>
              {canShare && (
                <Ghost type="button" onClick={share}>
                  <FiShare2 size="1.8rem" aria-hidden="true" /> Share card
                </Ghost>
              )}
              <Ghost type="button" onClick={copy}>
                {note.startsWith('Link copied')
                  ? <FiCheck size="1.8rem" aria-hidden="true" />
                  : <FiCopy size="1.8rem" aria-hidden="true" />}
                Copy link
              </Ghost>
            </Pair>
          </Actions>
          <Live role="status" aria-live="polite">{note}</Live>

          <Links>
            {links.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <LinkRow
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <IconBubble><Icon size="1.9rem" aria-hidden="true" /></IconBubble>
                  <RowText>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </RowText>
                </LinkRow>
              </li>
            ))}
          </Links>

          <QrBlock>
            <QrTitle>Scan to connect</QrTitle>
            <QrDesc>Point your phone camera at the code to open my card.</QrDesc>
            <QrTile>
              <img src="/images/card-qr.svg" alt={`QR code linking to ${CARD_URL}`} width="150" height="150" />
            </QrTile>
            <QrUrl>{bare(CARD_URL)}</QrUrl>
          </QrBlock>

          <FootLink href="/">View my full portfolio →</FootLink>
        </Main>
      </Card>
    </Stage>
  );
};

export default DigitalCard;
