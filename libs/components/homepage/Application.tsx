import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Box, Container, Grid, Typography, keyframes } from '@mui/material';
import { styled } from '@mui/material/styles';

// ==========================================================
// 🎨 STYLED COMPONENTS & ANIMATIONS
// ==========================================================

// 1. Keyframes (Animatsiyalar)
const floatBobX = keyframes`
  0% { transform: translateX(0px); }
  50% { transform: translateX(10px); }
  100% { transform: translateX(30px); }
`;

const floatBobY = keyframes`
  0% { transform: translateY(-30px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(-30px); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

// 2. Asosiy Section
const SectionWrapper = styled('section')(({ theme }) => ({
    position: 'relative',
    padding: '120px 0',
    overflow: 'hidden',
    [theme.breakpoints.down('lg')]: { padding: '100px 0' },
    [theme.breakpoints.down('md')]: { padding: '80px 0' },
}));

// 3. Chap tarafdagi daraxt shakli
const LeftShape = styled(Box)(({ theme }) => ({
    position: 'absolute',
    bottom: 0,
    left: 0,
    animation: `${floatBobX} 3s infinite linear`,
    zIndex: -1,
    [theme.breakpoints.down('lg')]: { display: 'none' },
}));

// 4. CTA Wrapper
const CtaWrapper = styled(Box)(({ theme }) => ({
    padding: '60px',
    borderRadius: '20px',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundImage: 'url(/img/cta-color-bg.jpg)',
    position: 'relative',
    [theme.breakpoints.down('sm')]: { padding: '40px 20px' },
}));

// 5. Content Qismi
const ContentBox = styled(Box)(({ theme }) => ({
    '& .section-title': {
        marginBottom: '20px',
    },
    '& .sub-title': {
        fontSize: '18px',
        fontWeight: 400,
        color: '#fff',
        fontFamily: '"Kalam", cursive',
        marginBottom: '10px',
        display: 'flex',
        alignItems: 'center',
        gap: '15px', // SOON bilan oraliq
    },
    '& h2': {
        fontSize: '48px',
        fontWeight: 700,
        color: '#fff',
        lineHeight: 1.25,
        marginBottom: '20px',
        [theme.breakpoints.down('md')]: { fontSize: '36px' },
        [theme.breakpoints.down('sm')]: { fontSize: '28px' },
    },
    '& p': {
        color: '#fff',
        fontSize: '16px',
        lineHeight: '28px',
        marginBottom: '0',
    }
}));

// 🆕 YANGI QO'SHILGAN: SOON BADGE
const SoonBadge = styled('span')({
    backgroundColor: '#fff',
    color: '#1CA8CB', // Asosiy mavzu rangi (ko'k)
    fontSize: '23px',
    fontWeight: '800',
    padding: '5px 12px',
    borderRadius: '30px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    display: 'inline-block',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
    animation: `${pulse} 2s infinite ease-in-out`, // Pulsatsiya effekti
});

// 6. App Store Tugmalari
const AppImageGroup = styled(Box)(({ theme }) => ({
    marginTop: '40px',
    display: 'flex',
    alignItems: 'center',
    gap: '30px',
    [theme.breakpoints.down('sm')]: { 
        flexWrap: 'wrap',
        gap: '15px' 
    },
    '& img': {
        transition: 'all 0.4s ease',
        cursor: 'pointer',
    },
    '& img:hover': {
        transform: 'translateY(-5px)',
    }
}));

// 7. O'ng tarafdagi Telefon Rasmi
const ImageBox = styled(Box)(({ theme }) => ({
    marginBottom: '-60px',
    textAlign: 'right',
    position: 'relative',
    '& .main-img': {
        maxWidth: '100%',
        height: 'auto',
    },
    '& .shape-float': {
        position: 'absolute',
        top: '27%',
        left: '-16%',
        animation: `${floatBobY} 3s infinite linear`,
        [theme.breakpoints.down('md')]: { display: 'none' },
    },
    [theme.breakpoints.down('lg')]: { 
        marginBottom: '0',
        textAlign: 'center',
        marginTop: '40px' 
    },
}));

// ==========================================================
// COMPONENT
// ==========================================================

const Cta3 = () => {
    return (
        <SectionWrapper>
            <LeftShape>
                <Image src="/img/tree-shape.png" alt="shape" width={180} height={134} />
            </LeftShape>

            <Container>
                <CtaWrapper>
                    <Grid container spacing={4} alignItems="center">
                        
                        {/* --- LEFT CONTENT --- */}
                        <Grid item xs={12} lg={6}>
                            <ContentBox>
                                <div className="section-title">
                                    <span className="sub-title">
                                        Special offer for you
                                        {/* ✨ SOON QISMI ✨ */}
                                        <SoonBadge>SOON</SoonBadge>
                                    </span>
                                    <h2>
                                        50% Offer For Online <br />
                                        Tripifly
                                    </h2>
                                </div>
                                <p>
                                    It is a long established fact that a reader will be distracted the readable content of a page when looking at layout.
                                </p>
                                
                                {/* App Buttons */}
                                <AppImageGroup>
                                    <Link href="/contact">
                                        <Image src="/img/apple-shape.png" alt="App Store" width={180} height={60} />
                                    </Link>
                                    <Link href="/contact">
                                        <Image src="/img/google-shape.png" alt="Google Play" width={200} height={60} />
                                    </Link>
                                </AppImageGroup>
                            </ContentBox>
                        </Grid>

                        {/* --- RIGHT IMAGE --- */}
                        <Grid item xs={12} lg={6}>
                            <ImageBox>
                                <Image 
                                    src="/img/Group-phone.png" 
                                    alt="Phone App" 
                                    width={512} height={469} 
                                    className="main-img"
                                />
                                <div className="shape-float">
                                    <Image src="/img/cta-shape.png" alt="shape" width={254} height={145} />
                                </div>
                            </ImageBox>
                        </Grid>

                    </Grid>
                </CtaWrapper>
            </Container>
        </SectionWrapper>
    );
};

export default Cta3;