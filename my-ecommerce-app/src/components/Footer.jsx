import { Link } from 'react-router-dom';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background: #1f2937;
  color: #d1d5db;
  margin-top: auto;
  border-top: 0.25px whitesmoke solid;  
`;

const FooterContent = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 3rem 1rem;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const FooterSection = styled.div``;

const SectionTitle = styled.h3`
  color: white;
  font-size: 1.125rem;
  font-weight: bold;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const LogoIcon = styled.span`
  font-size: 1.5rem;
`;

const SectionText = styled.p`
  font-size: 0.875rem;
  color: #9ca3af;
  line-height: 1.6;
`;

const LinkList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const FooterLink = styled(Link)`
  color: #d1d5db;
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.3s;
  
  &:hover {
    color: white;
  }
`;

const ContactItem = styled.li`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
`;

const ContactLink = styled.a`
  color: #d1d5db;
  text-decoration: none;
  transition: color 0.3s;
  
  &:hover {
    color: white;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialLink = styled.a`
  color: #d1d5db;
  font-size: 1.25rem;
  transition: color 0.3s;
  
  &:hover {
    color: white;
  }
`;

const BottomBar = styled.div`
  border-top: 1px solid #374151;
  margin-top: 2rem;
  padding-top: 2rem;
  text-align: center;
`;

const Copyright = styled.p`
  font-size: 0.875rem;
  color: #9ca3af;
`;

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <FooterContainer>
            <FooterContent>
                <FooterGrid>
                    {/* About Section */}
                    <FooterSection>
                        <SectionTitle>
                            <LogoIcon>🛍️</LogoIcon>
                            Bilal Store
                        </SectionTitle>
                        <SectionText>
                            Your trusted online store for quality products at great prices.
                            Fast shipping and excellent customer service.
                        </SectionText>
                    </FooterSection>

                    {/* Quick Links */}
                    <FooterSection>
                        <SectionTitle>Quick Links</SectionTitle>
                        <LinkList>
                            <li>
                                <FooterLink to="/">Home</FooterLink>
                            </li>
                            <li>
                                <FooterLink to="/products">Products</FooterLink>
                            </li>
                            <li>
                                <FooterLink to="/about">About Us</FooterLink>
                            </li>
                            <li>
                                <FooterLink to="/contact">Contact</FooterLink>
                            </li>
                        </LinkList>
                    </FooterSection>

                    {/* Customer Service */}
                    <FooterSection>
                        <SectionTitle>Customer Service</SectionTitle>
                        <LinkList>
                            <li>
                                <FooterLink to="/shipping">Shipping Info</FooterLink>
                            </li>
                            <li>
                                <FooterLink to="/returns">Returns</FooterLink>
                            </li>
                            <li>
                                <FooterLink to="/faq">FAQ</FooterLink>
                            </li>
                            <li>
                                <FooterLink to="/privacy">Privacy Policy</FooterLink>
                            </li>
                        </LinkList>
                    </FooterSection>

                    {/* Contact Info */}
                    <FooterSection>
                        <SectionTitle>Contact Us</SectionTitle>
                        <LinkList>
                            <ContactItem>
                                <span>📧</span>
                                <ContactLink href="mailto:support@bilalstore.com">
                                    support@bilalstore.com
                                </ContactLink>
                            </ContactItem>
                            <ContactItem>
                                <span>📱</span>
                                <span>+213 XXX XXX XXX</span>
                            </ContactItem>
                            <ContactItem>
                                <span>📍</span>
                                <span>Oran, Algeria</span>
                            </ContactItem>
                        </LinkList>

                        <SocialLinks>
                            <SocialLink href="#">📘</SocialLink>
                            <SocialLink href="#">📷</SocialLink>
                            <SocialLink href="#">🐦</SocialLink>
                        </SocialLinks>
                    </FooterSection>
                </FooterGrid>

                <BottomBar>
                    <Copyright>
                        © {currentYear} Bilal Store. All rights reserved. Built with React & Firebase
                    </Copyright>
                </BottomBar>
            </FooterContent>
        </FooterContainer>
    );
};

export default Footer;