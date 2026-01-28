import React from 'react';
import { NextPage } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import useDeviceDetect from '../../libs/hooks/useDeviceDetect';
import withLayoutBasic from '../../libs/components/layout/LayoutBasic';
import { Box, Container, Grid, Typography, keyframes, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

export const getStaticProps = async ({ locale }: any) => ({
    props: {
        ...(await serverSideTranslations(locale, ['common'])),
    },
});

// ==========================================================
// 🎨 ANIMATSIYALAR (KEYFRAMES)
// ==========================================================
const floatBobY = keyframes`
  0% { transform: translateY(-30px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(-30px); }
`;

const floatBobX = keyframes`
  0% { transform: translateX(0px); }
  50% { transform: translateX(10px); }
  100% { transform: translateX(30px); }
`;

const imgAnimLeft = keyframes`
  0% { transform: translateX(-5%); clip-path: inset(0 100% 0 0); opacity: 0; }
  100% { transform: translateX(0); clip-path: inset(0 0 0 0); opacity: 1; }
`;

const imgAnimTop = keyframes`
  0% { transform: translateY(-5%); clip-path: inset(0 0 100% 0); opacity: 0; }
  100% { transform: translateY(0); clip-path: inset(0 0 0 0); opacity: 1; }
`;

// ==========================================================
// 🎨 STYLED COMPONENTS
// ==========================================================

// 1. Asosiy Section Wrapper
const AboutSection = styled(Stack)(({ theme }) => ({
    padding: '120px 0',
    backgroundColor: '#fff',
    overflow: 'hidden',
    [theme.breakpoints.down('lg')]: { padding: '100px 0' },
    [theme.breakpoints.down('md')]: { padding: '80px 0' },
}));

// 2. Rasm qismi (Image Wrapper)
const ImageWrapper = styled(Box)(({ theme }) => ({
    position: 'relative',
    maxWidth: '330px',
    zIndex: 1,
    
    [theme.breakpoints.down('lg')]: { 
        maxWidth: '700px',
        height: 'auto',
        marginBottom: '50px' 
    },
    
    // Asosiy katta rasm
    '& .main-img': {
        width: '100%',
        height: '100%',
        borderRadius: '15px',
        objectFit: 'cover',
        animation: `${imgAnimLeft} 1.3s forwards cubic-bezier(0.645, 0.045, 0.355, 1)`,
    }
}));

// 3. Kichik suzuvchi shakllar (Shapes)
const ShapeImage = styled(Box)(({ theme }) => ({
    position: 'absolute',
    bottom: '50px',
    left: '-60px',
    animation: `${floatBobY} 3s infinite linear`,
    '& img': {
        border: '8px solid #fff',
        boxShadow: '0px 4px 25px 0px rgba(0, 0, 0, 0.06)',
        borderRadius: '10px',
    },
    [theme.breakpoints.down('lg')]: { left: 0, top: 0, bottom: 'auto' },
}));

const GroupImage = styled(Box)(({ theme }) => ({
    position: 'absolute',
    bottom: '-65px',
    left: '70px',
    animation: `${floatBobX} 3s infinite linear`,
    [theme.breakpoints.down('lg')]: { 
        right: 0, bottom: 0, left: 'auto', zIndex: 1 
    },
    [theme.breakpoints.down('sm')]: { left: '30px', right: 'auto' },
}));

// 4. Ikkinchi katta rasm
const AboutImage2 = styled(Box)(({ theme }) => ({
    maxWidth: '300px',
    position: 'absolute',
    right: '-75%',
    bottom: '-13%',
    '& .sub-img': {
        width: '100%',
        height: '100%',
        borderRadius: '15px',
        border: '8px solid #fff',
        boxShadow: '0px 4px 25px 0px rgba(0, 0, 0, 0.06)',
        animation: `${imgAnimTop} 1.3s forwards cubic-bezier(0.645, 0.045, 0.355, 1)`,
    },
    [theme.breakpoints.down('xl')]: { right: '-62%' },
    [theme.breakpoints.down('lg')]: { 
        height: '255px', maxWidth: '250px', left: 0, bottom: 0, right: 'auto' 
    },
}));

const PlaneShape = styled(Box)(({ theme }) => ({
    position: 'absolute',
    top: '-138px',
    left: '-100px',
    zIndex: -1,
    [theme.breakpoints.down('lg')]: { display: 'none' },
}));

// 5. Content qismi
const ContentWrapper = styled(Box)(({ theme }) => ({
    paddingLeft: '50px',
    [theme.breakpoints.down('lg')]: { paddingLeft: 0 },
}));

const SectionTitle = styled(Box)(({ theme }) => ({
    marginBottom: '30px',
    '& .sub-title': {
        fontSize: '28px',
        fontWeight: 400,
        color: '#1CA8CB', // Theme color
        fontFamily: '"Figtree", sans-serif',
        marginBottom: '10px',
        display: 'block',
    },
    '& h2': {
        fontSize: '48px',
        fontWeight: 800,
        lineHeight: 1.25,
        color: '#0A1F24',
        margin: 0,
        [theme.breakpoints.down('md')]: { fontSize: '36px' },
        [theme.breakpoints.down('sm')]: { fontSize: '28px' },
    }
}));

const Description = styled(Typography)({
    color: '#687179',
    marginBottom: '30px',
    lineHeight: '28px',
});

// 6. Iconli xususiyatlar (List Items)
const FeatureItem = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '150px',
    marginBottom: '40px',
    [theme.breakpoints.down('lg')]: { gap: '15px', flexWrap: 'wrap' },
    [theme.breakpoints.down('md')]: { gap: '70px' },
    [theme.breakpoints.down('sm')]: { gap: '20px' },
}));

const IconBox = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    '& .icon': { flexShrink: 0 },
    '& h5': {
        fontSize: '18px',
        fontWeight: 700,
        color: '#0A1F24',
        lineHeight: 1.2,
    }
});

const TextBox = styled(Box)(({ theme }) => ({
    position: 'relative',
    paddingLeft: '30px', // Chiziq uchun joy
    '&::before': {
        position: 'absolute',
        content: '""',
        backgroundColor: '#1CA8CB',
        width: '2px',
        height: '41px',
        left: 0,
        top: '8px',
    },
    [theme.breakpoints.down('lg')]: { 
        paddingLeft: 0,
        '&::before': { display: 'none' } 
    },
    '& p': {
        color: '#687179',
        margin: 0,
    }
}));

// 7. Tugma (Theme Button)
const ThemeButton = styled(Link)(({ theme }) => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '18px 30px',
    backgroundColor: '#113D48', // Theme-2
    color: '#fff',
    borderRadius: '100px',
    fontSize: '16px',
    fontWeight: 700,
    textDecoration: 'none',
    position: 'relative',
    overflow: 'hidden',
    zIndex: 1,
    transition: 'all 0.4s ease-out',
    
    '&::before': {
        content: '""',
        position: 'absolute',
        height: '100%',
        bottom: 0,
        left: 0,
        width: 0,
        backgroundColor: '#1CA8CB', // Theme-1
        zIndex: -1,
        transition: 'all 0.4s ease-out',
    },
    '&:hover': {
        color: '#fff',
        '&::before': { width: '100%' }
    },
    '& svg': { marginLeft: '10px' },
}));

// ==========================================================
// MAIN COMPONENT
// ==========================================================

const About: NextPage = () => {
    const device = useDeviceDetect();

    if (device === 'mobile') {
        return <div>ABOUT PAGE MOBILE</div>;
    } else {
        return (
            <AboutSection className={'about-page'}>
                <Container>
                    <Grid container spacing={4} alignItems="center">
                        
                        {/* --- LEFT IMAGE AREA --- */}
                        <Grid item xs={12} lg={6}>
                            <ImageWrapper>
                                <img 
                                    src="/img/banner/uzbek.jpg" 
                                    alt="Main About" 
                                    width={330} height={512} 
                                    className="main-img" 
                                />
                                
                                <ShapeImage>
                                    <img src="/img/banner/header3.jpg" alt="shape" width={196} height={109} />
                                </ShapeImage>
                                
                                <GroupImage>
                                    <img src="/img/about/group.png" alt="group" width={170} height={50} />
                                </GroupImage>
                                
                                <AboutImage2>
                                    <img 
                                        src="/img/kulol.jpg" 
                                        alt="Sub About" 
                                        width={284} height={411} 
                                        className="sub-img" 
                                    />
                                    <PlaneShape>
                                        <img src="/img/about/plane-shape2.png" alt="plane" width={370} height={205} />
                                    </PlaneShape>
                                </AboutImage2>
                            </ImageWrapper>
                        </Grid>
{/* --- RIGHT CONTENT AREA --- */}
                        <Grid item xs={12} lg={6}>
                            <ContentWrapper>
                                <SectionTitle>
                                    <span className="sub-title">About Tripifly</span>
                                    <h2>Learn the Culture, Not Just Visit the Place</h2>
                                </SectionTitle>
                                
                                <Description>
                                    We offer more than just tours; we provide authentic connections. From cooking traditional Uzbek Pilaf and mastering ceramics in Rishton to discovering the wild beauty of Central Asia through eco-friendly adventures.
                                </Description>

                                {/* Feature Items 1: Cultural Experience */}
                                <FeatureItem>
                                    <IconBox>
                                        <div className="icon">
                                            {/* Ikonkani mavzuga moslash mumkin, masalan madaniyat belgisi */}
                                            <img src="/img/check.png" alt="culture" width={34} height={30} />
                                        </div>
                                        <Box>
                                            <h5>Cultural Experience <br/> Products</h5>
                                        </Box>
                                    </IconBox>
                                    <TextBox>
                                        <p>Cooking classes, pottery workshops, <br/> and immersive history tours.</p>
                                    </TextBox>
                                </FeatureItem>

                                {/* Feature Items 2: Adventure & Eco */}
                                <FeatureItem>
                                    <IconBox>
                                        <div className="icon">
                                            {/* Ikonkani mavzuga moslash mumkin, masalan tog' belgisi */}
                                            <img src="/img/check.png" alt="adventure" width={34} height={30} />
                                        </div>
                                        <Box>
                                            <h5>Adventure & <br/> Eco Tours</h5>
                                        </Box>
                                    </IconBox>
                                    <TextBox>
                                        <p>Mountain hiking, desert glamping, <br/> and extreme outdoor sports.</p>
                                    </TextBox>
                                </FeatureItem>

                                <ThemeButton href="/about">
                                    Discover More <ArrowForwardIcon fontSize="small" />
                                </ThemeButton>
                            </ContentWrapper>
                        </Grid>

                    </Grid>
                </Container>
            </AboutSection>
        );
    }
};

export default withLayoutBasic(About);