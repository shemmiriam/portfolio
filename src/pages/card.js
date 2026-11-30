import Head from 'next/head';
import DigitalCard from '../components/DigitalCard/DigitalCard';
import { personalInfo, CARD_URL, SITE_URL } from '../constants/constants';

const title = `${personalInfo.name} — Digital Card`;
const description = `Connect with ${personalInfo.name}, ${personalInfo.title.split('|')[0].trim()}. Save my contact details, find me on LinkedIn and GitHub, or scan the code to share this card.`;
const image = `${SITE_URL}/images/banner.png?v=2`;

// The keys make these replace the site-wide tags set in _app.js instead of sitting beside them
const Card = () => (
  <>
    <Head>
      <title>{title}</title>
      <meta key="description" name="description" content={description} />
      <meta key="og:title" property="og:title" content={title} />
      <meta key="og:description" property="og:description" content={description} />
      <meta key="og:url" property="og:url" content={CARD_URL} />
      <meta key="og:image" property="og:image" content={image} />
      <meta key="twitter:title" property="twitter:title" content={title} />
      <meta key="twitter:description" property="twitter:description" content={description} />
      <meta key="twitter:image" property="twitter:image" content={image} />
      <meta key="theme-color" name="theme-color" content="#151021" />
      <link key="canonical" rel="canonical" href={CARD_URL} />
    </Head>
    <DigitalCard />
  </>
);

export default Card;
