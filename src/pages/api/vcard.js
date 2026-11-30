import { personalInfo, experience, SITE_URL } from '../../constants/constants';

// Escape the characters that are special inside a vCard value
const esc = (v = '') => String(v).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\;');

// "Save contact" file for the digital card. Built from the same content as the site, so it never drifts.
// The phone number is left out on purpose, in line with the public header and card.
export default function handler(req, res) {
  const current = experience[0] || {};
  const [first, ...rest] = personalInfo.name.split(' ');
  const [city, country] = (personalInfo.location || '').split(',').map((s) => s.trim());

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${esc(rest.join(' '))};${esc(first)};;;`,
    `FN:${esc(personalInfo.name)}`,
    current.company && `ORG:${esc(current.company)}`,
    current.role && `TITLE:${esc(current.role)}`,
    personalInfo.email && `EMAIL;TYPE=INTERNET,WORK:${esc(personalInfo.email)}`,
    `URL:${SITE_URL}/`,
    personalInfo.linkedin && `URL;TYPE=LinkedIn:${personalInfo.linkedin}`,
    personalInfo.github && `URL;TYPE=GitHub:${personalInfo.github}`,
    city && `ADR;TYPE=WORK:;;;${esc(city)};;;${esc(country || '')}`,
    `PHOTO;VALUE=uri:${SITE_URL}/images/miriam-profile.jpg`,
    `NOTE:${esc(personalInfo.title)}`,
    'END:VCARD',
  ].filter(Boolean);

  res.setHeader('Content-Type', 'text/vcard; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="Miriam-Shem.vcf"');
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  // vCard requires CRLF line endings
  res.status(200).send(lines.join('\r\n') + '\r\n');
}
