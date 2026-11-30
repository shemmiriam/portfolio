import Theme from '../styles/theme';
import Head from 'next/head'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Miriam Shem — Software Engineer | AI Solutions | Digital Public Infrastructure</title>
        <meta key="description" name="description" content="Software Engineer with 3+ years of experience in AI solutions, systems integration, and Digital Public Infrastructure across East Africa. BITZ IT Consulting Ltd." />
        <meta key="og:type" property="og:type" content="website" />
        <meta property="og:site_name" content="Miriam Shem" />
        <meta key="og:locale" property="og:locale" content="en_GB" />
        <meta key="og:title" property="og:title" content="Miriam Shem — Software Engineer | AI Solutions | Digital Public Infrastructure" />
        <meta key="og:description" property="og:description" content="Software Engineer with 3+ years of experience in AI solutions, systems integration, and Digital Public Infrastructure across East Africa." />
        <meta key="og:image" property="og:image" content="https://portfolio-shemmiriam.vercel.app/images/banner.png?v=2" />
        <meta key="og:image:width" property="og:image:width" content="1200" />
        <meta key="og:image:height" property="og:image:height" content="630" />
        <meta key="og:url" property="og:url" content="https://portfolio-shemmiriam.vercel.app/" />
        <meta key="twitter:card" property="twitter:card" content="summary_large_image" />
        <meta key="twitter:title" property="twitter:title" content="Miriam Shem — Software Engineer | AI Solutions | Digital Public Infrastructure" />
        <meta key="twitter:description" property="twitter:description" content="Software Engineer with 3+ years of experience in AI solutions, systems integration, and Digital Public Infrastructure across East Africa." />
        <meta key="twitter:image" property="twitter:image" content="https://portfolio-shemmiriam.vercel.app/images/banner.png?v=2" />
        <link key="canonical" rel="canonical" href="https://portfolio-shemmiriam.vercel.app/" />
      </Head>
      <Theme>
        <Component {...pageProps} />
      </Theme>
    </>
  );
}
