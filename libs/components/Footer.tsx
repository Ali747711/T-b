"use client"
import React from 'react';
import Link from 'next/link';
import { Box, styled, Typography } from '@mui/material';

// Icons
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import { T } from '../types/common';

// ==========================================================
// 🎨 STYLED COMPONENTS (Ranglar to'g'ridan-to'g'ri yozilgan)
// ==========================================================

// 1. Asosiy Footer Wrapper (#footer)
const FooterWrapper = styled('footer')({
    position: 'relative',
    width: '100%',
    display: 'relative',
    // FON RANGI: #1d85a0ff (To'q Moviy/Yashil)
    backgroundColor: '#155160ff !important', 
    backgroundImage: 'url(/img/footer/footer-bg.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    overflow: 'hidden',
    zIndex: 1,
});

// 2. Container
const FooterContainer = styled(Box)(({ theme }) => ({
    width: '100%',
    padding: '0 50px',
    maxWidth: '1920px',
    
    [theme.breakpoints.down('lg')]: {
        padding: '0 30px',
    },
    [theme.breakpoints.down('md')]: {
        padding: '0 20px',
    },
}));

// 3. Main Content
const MainContent = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: '8px',
    width: '100%',
    
    [theme.breakpoints.down('lg')]: {
        flexDirection: 'column',
        gap: '50px',
    },
}));

// 4. Left Column (Newsletter & Logo)
const LeftColumn = styled(Box)(({ theme }) => ({
    width: '35%',
    minWidth: '320px',
    display: 'flex',
    flexDirection: 'column',

    [theme.breakpoints.down('lg')]: {
        width: '100%',
    },

    '& .footer-box': {
        position: 'relative',
        zIndex: 1,
    },

    '& .logo-link': {
        display: 'inline-block',
        marginBottom: '25px',
        '& img': {
            width: '60px',
            height: 'auto',
            cursor: 'pointer',
        }
    },

    '& .newsletter-title': {
        color: '#ffffff', // Oq rang
        fontFamily: '"Manrope", sans-serif',
        fontSize: '24px',
        fontWeight: 700,
        marginBottom: '10px',
        lineHeight: 1.2,
    },

    '& span': {
        color: '#bebdbd', // Och kulrang matn
        fontFamily: '"Manrope", sans-serif',
        fontSize: '16px',
        fontWeight: 400,
        marginBottom: '30px',
        display: 'block',
    },

    // Input Field
    '& .footer-input': {
        position: 'relative',
        marginBottom: '20px',
        width: '100%',
        maxWidth: '450px',
        
        '& input': {
            width: '100%',
            padding: '18px 25px',
            borderRadius: '100px',
            border: 'none',
            outline: 'none',
            color: '#727171', // Input ichidagi yozuv
            backgroundColor: '#ffffff', // Input foni (Oq)
            paddingRight: '150px',
            fontFamily: '"Manrope", sans-serif',
            fontSize: '16px',
        },

        '& button': {
            position: 'absolute',
            top: '5px',
            right: '5px',
            bottom: '5px',
            backgroundColor: '#1CA8CB', // Moviy tugma (Theme color)
            color: '#ffffff',
            border: 'none',
            borderRadius: '100px',
            padding: '0 30px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: '0.3s',
            fontFamily: '"Manrope", sans-serif',
            '&:hover': {
                backgroundColor: '#0A1F24', // Hoverda to'q rang
            }
        }
    },

    // Social Media Icons
    '& .media-box': {
        display: 'flex',
        gap: '15px',
        '& a': {
            width: '45px',
            height: '45px',
            backgroundColor: '#ffffff', // Ikonka foni (Oq)
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#1CA8CB', // Ikonka rangi (Moviy)
            transition: 'all 0.3s ease',
            '&:hover': {
                backgroundColor: '#1CA8CB', // Hoverda fon moviy
                color: '#ffffff', // Hoverda ikonka oq
            },
            '& svg': { fontSize: '20px' }
        }
    }
}));

// 5. Right Column (Links)
const RightColumn = styled(Box)(({ theme }) => ({
    width: '60%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',

    [theme.breakpoints.down('lg')]: {
        width: '100%',
    },

    // Links Wrapper
    '& .bottom': {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        flexWrap: 'wrap',
        gap: '30px',

        [theme.breakpoints.down('md')]: {
            gap: '40px',
        },
    },

    // Individual Column
    '& .link-column, & .contact-column': {
        display: 'flex',
        flexDirection: 'column',
        minWidth: '160px',

        '& strong': {
            marginBottom: '25px',
            color: '#ffffff', // Sarlavha (Oq)
            fontFamily: '"Manrope", sans-serif',
            fontSize: '20px',
            fontWeight: 700,
            position: 'relative',
            paddingBottom: '15px',
            display: 'inline-block',
            
            '&::before': {
                content: '""',
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '40px',
                height: '2px',
                backgroundColor: '#1CA8CB', // Tagchiziq (Moviy)
            }
        },

        '& a, & span, & .contact-item': {
            marginTop: '12px',
            color: '#bebdbd', // Linklar (Och kulrang)
            fontFamily: '"Manrope", sans-serif',
            fontSize: '16px',
            fontWeight: 400,
            textDecoration: 'none',
            transition: '0.3s',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',

            '&:first-of-type': { marginTop: 0 },
            '&:hover': { 
                color: '#1CA8CB', // Hoverda moviy
                transform: 'translateX(5px)' 
            }
        },

        // Contact Items
        '& .contact-item': {
            '&:hover': { transform: 'none' },
            '& .icon': {
                color: '#1CA8CB', // Ikonka (Moviy)
                fontSize: '22px',
                marginTop: '-2px',
                flexShrink: 0,
            },
            '& a, & span': { 
                marginTop: 0,
                color: '#bebdbd',
                '&:hover': { color: '#1CA8CB' }
            }
        }
    }
}));

// 6. Footer Bottom
const FooterBottom = styled(Box)(({ theme }) => ({
    marginTop: '80px',
    padding: '30px 0',
    borderTop: '1px dashed rgba(255, 255, 255, 0.2)', // Chegara rangi
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',

    [theme.breakpoints.down('md')]: {
        flexDirection: 'column',
        gap: '15px',
        textAlign: 'center',
    },

    '& span': {
        color: '#bebdbd',
        fontFamily: '"Manrope", sans-serif',
        fontSize: '14px',
        fontWeight: 400,
        '& .highlight': { color: '#1CA8CB' } // Highlight (Moviy)
    },

    '& .bottom-links': {
        display: 'flex',
        gap: '30px',
        '& span': {
            cursor: 'pointer',
            transition: '0.3s',
            '&:hover': { color: '#1CA8CB' }
        }
    }
}));

// ==========================================================
// COMPONENT
// ==========================================================

const Footer = () => {
    return (
        <FooterWrapper id="footer">
            <FooterContainer>
                
                <MainContent>
                    
                    {/* CHAP TOMON: Logo va Newsletter */}
                    <LeftColumn>
                        <Box className="footer-box">
                            <Link href="/" className="logo-link">
                                <img 
                                    src="/img/logo/favicon.svg" 
                                    alt="Tripifly" 
                                />
                                    <Typography sx={{ color: '#e2ddddff',marginTop: '-40px', paddingLeft: '50px', fontSize: '24px', fontWeight: 'bold', ml: '20px' }}>
                                        Tripifly
                                    </Typography>                         
                                       </Link>
                            
                            <p className="newsletter-title">Subscribe Newsletter</p>
                            <span>Get Our Latest Deals and Update</span>

                            <div className="footer-input">
                                <input type="email" placeholder="Your email address" />
                                <button type="submit">
                                    Subscribe <ArrowForwardIcon fontSize="small" />
                                </button>
                            </div>

                            <div className="media-box">
                                <a href="#" aria-label="Facebook"><FacebookIcon /></a>
                                <a href="#" aria-label="Twitter"><TwitterIcon /></a>
                                <a href="#" aria-label="LinkedIn"><LinkedInIcon /></a>
                                <a href="#" aria-label="Instagram"><InstagramIcon /></a>
                            </div>
                        </Box>
                    </LeftColumn>

                    {/* O'NG TOMON: Linklar */}
                    <RightColumn>
                        <div className="bottom">
                            
                            {/* 1. Quick Links */}
                            <div className="link-column">
                                <strong>Quick Links</strong>
                                <Link href="/">Home</Link>
                                <Link href="/about">About Us</Link>
                                <Link href="/properties">Tours</Link>
                                <Link href="/agents">Agents</Link>
                                <Link href="/contact">Our Contact</Link>
                            </div>

                            {/* 2. Services */}
                            <div className="link-column">
                                <strong>Services</strong>
                                <Link href="#">Wanderlust Adventures</Link>
                                <Link href="#">Globe Trotters Travel</Link>
                                <Link href="#">Odyssey Travel</Link>
                                <Link href="#">Jet Set Journeys</Link>
                                <Link href="#">Dream Destinations</Link>
                            </div>

                            {/* 3. Contact Us */}
                            <div className="contact-column">
                                <strong>Contact Us</strong>
                                <div className="contact-item">
                                    <LocationOnIcon className="icon" />
                                    <span>9550 Busan #126, S.Korea</span>
                                </div>
                                <div className="contact-item">
                                    <EmailIcon className="icon" />
                                    <a href="mailto:info@touron.com">tripifly@gmail.com</a>
                                </div>
                                <div className="contact-item">
                                    <PhoneIcon className="icon" />
                                    <a href="tel:+256214203215">+8210 5562 7057 </a>
                                </div>
                            </div>

                        </div>
                    </RightColumn>

                </MainContent>

                {/* Footer Bottom */}
                <FooterBottom>
                    <span>
                        Copyright © <span className="highlight">Tripifly</span>, All Rights Reserved.
                    </span>
                    <div className="bottom-links">
                        <span>Terms of use</span>
                        <span>Privacy Environmental Policy</span>
                    </div>
                </FooterBottom>

            </FooterContainer>
        </FooterWrapper>
    );
};

export default Footer;