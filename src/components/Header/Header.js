import Link from 'next/link';
import React from 'react';
import { AiFillGithub, AiFillLinkedin, AiFillMail, AiFillIdcard } from 'react-icons/ai';
import { Container, Div1, Div2, Div3, NavLink, SocialIcons } from './HeaderStyles';
import { personalInfo, navLinks } from '../../constants/constants';

const Header = () => (
  <Container>
    <Div1>
      <Link href="/">
        <a
          style={{ display: 'flex', alignItems: 'center', color: "white" }}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span style={{ marginLeft: 10, marginTop: 7, fontSize: 20 }}>{personalInfo.name}</span>
        </a>
      </Link>
    </Div1>
    <Div2>
      {navLinks.map((link) => (
        <li key={link.label}>
          <Link href={link.href}>
            <NavLink>{link.label}</NavLink>
          </Link>
        </li>
      ))}
    </Div2>
    <Div3>
      <SocialIcons href={personalInfo.github} target="_blank" rel="noopener noreferrer">
        <AiFillGithub size="3rem" />
      </SocialIcons>
      <SocialIcons href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
        <AiFillLinkedin size="3rem" />
      </SocialIcons>
      <SocialIcons href={`mailto:${personalInfo.email}`} aria-label="Email">
        <AiFillMail size="3rem" />
      </SocialIcons>
      <Link href="/card/" passHref>
        <SocialIcons aria-label="Digital business card" title="Digital business card">
          <AiFillIdcard size="3rem" />
        </SocialIcons>
      </Link>
    </Div3>
  </Container>
);

export default Header;
