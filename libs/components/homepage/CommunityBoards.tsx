"use client"
import Image from 'next/image';
import React, { useRef } from 'react';
import Slider from 'react-slick';
import { Box, Container, Grid, Typography, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

// Icons
import StarIcon from '@mui/icons-material/Star';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

// ==========================================================
// 🎨 STYLED COMPONENTS
// ==========================================================

const colors = {
    theme: '#1CA8CB',
    header: '#0A1F24',
    text: '#687179',
    white: '#ffffff',
    bg: '#F7F7F7',
    star: 'rgb(241, 101, 34)',
};

// 1. Asosiy Section
const Section = styled('section')(({ theme }) => ({
    padding: '80px 0', // Padding sal kamaytirildi ixchamlik uchun
    backgroundColor: colors.bg,
    position: 'relative',
    overflow: 'hidden',
}));

const ImageWrapper = styled(Box)(({ theme }) => ({
    position: 'relative',
    width: '100%',
    
    maxWidth: '415px', 
    minHeight: '470px',
    height: 'auto',

    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0px 10px 30px rgba(0,0,0,0.1)',
    margin: '0 auto', 
    
    '& img': {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },

    [theme.breakpoints.down('lg')]: {
        marginBottom: '40px',
    }
}));

// 3. Kontent qismi (Content Wrapper)
const ContentWrapper = styled(Box)(({ theme }) => ({
    position: 'relative',
    paddingLeft: '0px', 
    zIndex: 2,
    [theme.breakpoints.down('lg')]: { 
        paddingLeft: 0, 
        padding: '0 10px' 
    },
}));

// 4. Sarlavha
const SectionTitle = styled(Box)(({ theme }) => ({
    marginBottom: '20px',
    '& .sub-title': {
        fontSize: '26px',
        fontWeight: 500,
        color: colors.theme,
        fontFamily: '"Frank Ruhl Libre", sans-serif',
        marginBottom: '8px',
        display: 'block',
    },
    '& h2': {
        fontSize: '40px', // Sarlavha ham sal kichraytirildi
        fontWeight: 800,
        color: colors.header,
        lineHeight: 1.2,
        margin: 0,
        [theme.breakpoints.down('md')]: { fontSize: '30px' },
    }
}));

// 5. Testimonial Karta
const TestimonialCard = styled(Box)(({ theme }) => ({
    backgroundColor: colors.white,
    padding: '40px 35px', // Paddinglar moslashtirildi
    borderRadius: '20px',
    boxShadow: '0px 15px 40px rgba(0, 0, 0, 0.05)',
    position: 'relative',
    margin: '10px 0', 

    '& p': {
        fontSize: '16px', // Font sal kichraytirildi
        fontWeight: 400,
        color: '#555',
        lineHeight: '28px',
        marginBottom: '25px',
        fontStyle: 'italic',
    },

    [theme.breakpoints.down('sm')]: { padding: '25px' },
}));

// 6. Yulduzchalar qismi
const StarItem = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '20px',
    
    '& .icon svg': {
        width: '40px', // Icon kichraytirildi
        height: 'auto',
    },
    '& .star': {
        display: 'flex',
        alignItems: 'center',
        gap: '2px',
        '& svg': {
            color: colors.star,
            fontSize: '18px',
        },
        '& span': {
            fontSize: '13px',
            fontWeight: 700,
            paddingLeft: '8px',
            color: colors.header,
        }
    }
});

// 7. Client Info
const ClientInfoItems = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: '15px',
    paddingTop: '15px',
    borderTop: '1px solid #eee',

    [theme.breakpoints.down('sm')]: {
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '5px'
    },

    '& .info-text h6': {
        fontSize: '18px',
        fontWeight: 700,
        color: '#1D3638',
        margin: '0 0 4px 0',
    },
    '& .info-text p': {
        fontSize: '13px',
        color: colors.theme,
        margin: 0,
        fontWeight: 600,
    },
    '& h5': {
        fontSize: '13px',
        fontWeight: 500,
        color: '#999',
        margin: 0,
    }
}));

// 8. Navigatsiya tugmalari
const NavButtons = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    position: 'absolute',
    top: '50%',
    right: '-25px', 
    transform: 'translateY(-50%)',
    zIndex: 10,
    
    [theme.breakpoints.down('xl')]: { right: '-10px' }, 
    [theme.breakpoints.down('lg')]: { display: 'none' }, 

    '& button': {
        width: '48px', 
        height: '48px',
        borderRadius: '50%',
        border: 'none',
        backgroundColor: colors.white,
        color: colors.header,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: '0px 8px 15px rgba(0,0,0,0.1)',
        transition: 'all 0.3s ease',
        '&:hover': {
            backgroundColor: colors.theme,
            color: colors.white,
            transform: 'translateY(-3px)',
        }
    }
}));

// ==========================================================
// COMPONENT
// ==========================================================

const CommunityBoards = () => {
    const sliderRef = useRef<Slider>(null);

    // SLIDER SOZLAMALARI (AUTOPLAY QO'SHILDI)
    const settings = {
        dots: false,
        infinite: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        fade: true, 
        autoplay: true,          // <--- AVTOMATIK ISHLASHI UCHUN
        autoplaySpeed: 3000,     // <--- TEZLIK (3 soniya)
        pauseOnHover: true,      // Sichqoncha borganda to'xtaydi
    };

    const next = () => sliderRef.current?.slickNext();
    const previous = () => sliderRef.current?.slickPrev();

    // Updated Data: Hiking & Uzbek Lifestyle Context
    const testimonialContent = [
        {
            subtitle: 'Adventure Seeker, USA', 
            title: 'Sarah Jenkins', 
            rating: '5.0 / 5.0', 
            review: 'Apr 2024', 
            content: 'Hiking through the Chimgan mountains was a life-changing experience. The trails are pristine, and ending the day at a local family guesthouse, eating Plov and sharing stories, showed me the true heart of Uzbek hospitality.'
        },
        {
            subtitle: 'Photographer, France', 
            title: 'Pierre Dubois', 
            rating: '4.9 / 5.0', 
            review: 'May 2024', 
            content: 'I came for the mountains but fell in love with the traditional lifestyle. Staying in a mountain village, baking bread in a Tandir oven, and sleeping on traditional Kurpachas was authentically beautiful. A photographer\'s dream.'
        },
        {
            subtitle: 'Backpacker, Germany', 
            title: 'Lena Müller', 
            rating: '4.8 / 5.0', 
            review: 'Jun 2024', 
            content: 'The perfect mix of extreme hiking and culture. We trekked to a high alpine lake and were invited for tea by a shepherd family. Experiencing their daily life and traditions up close was the highlight of my trip.'
        },
    ];

    return (
        <Section>
            <Container maxWidth="xl">
                <Grid container spacing={4} alignItems="center" justifyContent="center">
                    
                    {/* Chap tomon: Rasm (Kichraytirilgan) */}
                    {/* lg={4} qildim (oldin 5 edi), rasm kichraygani uchun joyni qisqartirdim */}
                    <Grid item xs={12} lg={4} display="flex" justifyContent="center">
                        <ImageWrapper>
                            <Image 
                                src="/img/chap.jpg" 
                                alt="Testimonial Image" 
                                width={815} // 30% kichik
                                height={570} // 30% kichik
                            />
                        </ImageWrapper>
                    </Grid>
                    
                    {/* O'ng tomon: Kontent */}
                    {/* lg={7} -> lg={6} yoki lg={7} qoldirsa ham bo'ladi */}
                    <Grid item xs={12} lg={7}>
                        <ContentWrapper>
                            <SectionTitle>
                                <span className="sub-title">Testimonial</span>
                                <h2>What They Say About Us</h2>
                            </SectionTitle>
                            
                            <Box position="relative">
                                <Slider ref={sliderRef} {...settings}>
                                    {testimonialContent.map((item, i) => (
                                        <div key={i}>
                                            <TestimonialCard>
                                                <StarItem>
                                                    <div className="icon">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="54" height="48" viewBox="0 0 54 48" fill="none">
                                                            <path d="M2 24.8696H16.4927C20.3157 24.8696 22.9395 27.7946 22.9395 31.3751V39.4945C22.9395 43.075 20.3157 45.9998 16.4927 45.9998H8.44679C4.89858 45.9998 2 43.075 2 39.4945V24.8696" stroke="#1CA8CB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                                                            <path d="M2 24.8699C2 9.6148 4.82365 7.09343 13.3194 2" stroke="#1CA8CB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                                                            <path d="M31.0605 24.8696H45.5532C49.3763 24.8696 52 27.7946 52 31.3751V39.4945C52 43.075 49.3763 45.9998 45.5532 45.9998H37.5073C33.9591 45.9998 31.0605 43.075 31.0605 39.4945V24.8696" stroke="#1CA8CB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                                                            <path d="M31.0605 24.8699C31.0605 9.6148 33.884 7.09343 42.3798 2" stroke="#1CA8CB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                                                        </svg>
                                                    </div>
                                                    <div className="star">
                                                        {[...Array(5)].map((_, index) => (
                                                            <StarIcon key={index} />
                                                        ))}
                                                        <span>{item.rating}</span>
                                                    </div>
                                                </StarItem>
                                                
                                                <p>{item.content}</p>
                                                
                                                <ClientInfoItems>
                                                    <div className="info-text">
                                                        <h6>{item.title}</h6>
                                                        <p>{item.subtitle}</p>
                                                    </div>
                                                    <h5>{item.review}</h5>
                                                </ClientInfoItems>
                                            </TestimonialCard>
                                        </div>
                                    ))}
                                </Slider>

                                <NavButtons>
                                    <button onClick={previous} className="array-prev">
                                        <ArrowUpwardIcon />
                                    </button>
                                    <button onClick={next} className="array-next">
                                        <ArrowDownwardIcon />
                                    </button>
                                </NavButtons>
                            </Box>
                        </ContentWrapper>
                    </Grid>
                </Grid>
            </Container>
        </Section>
    );
};

export default CommunityBoards;