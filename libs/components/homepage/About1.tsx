import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Box, Container, Grid } from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';

// --- KEYFRAMES (Animatsiyalar) ---
const floatBobY = keyframes`
  0% { transform: translateY(-20px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(-20px); }
`;

const floatBobX = keyframes`
  0% { transform: translateX(-20px); }
  50% { transform: translateX(-10px); }
  100% { transform: translateX(-20px); }
`;

// --- STYLED COMPONENTS ---

// Asosiy Wrapper
const SectionWrapper = styled('section')(({ theme }) => ({
    padding: '130px 0',
    overflow: 'hidden', 
    backgroundColor: '#fff',
}));

// About Wrapper 2 (CSS dagi .about-wrapper-2)
const AboutWrapper = styled(Box)(({ theme }) => ({
    marginBottom: '47px',
    [theme.breakpoints.down('lg')]: { 
        marginBottom: 0,
    },
}));

// Chap tomondagi Rasm qismi (CSS dagi .about-image va uning ichidagilar)
const AboutImageArea = styled(Box)(({ theme }) => ({
    position: 'relative',
    maxWidth: '330px',
    zIndex: 1,

    // Responsive o'lchamlar
    [theme.breakpoints.down('lg')]: {
        maxWidth: '700px',
        height: '500px',
        marginBottom: '50px', // Mobileda joy tashlash uchun
    },
    [theme.breakpoints.down('md')]: {
        height: '500px',
    },

    // Asosiy IMG
    '& .main-img': {
        width: '100%',
        height: '100%',
        borderRadius: '15px',
        objectFit: 'cover',
    },

    // .shape-image (Kichik rasm pastki chap)
    '& .shape-image': {
        position: 'absolute',
        bottom: '50px',
        left: '-60px',
        animation: `${floatBobY} 4s linear infinite`, // float-bob-y klassi o'rniga
        
        '& img': {
            border: '8px solid #fff', // var(--white)
            boxShadow: '0px 4px 25px 0px rgba(0, 0, 0, 0.06)',
        },

        [theme.breakpoints.down('lg')]: {
            left: 0,
            top: 0,
            bottom: 'auto',
            '& img': { width: 'initial', height: 'initial' },
        },
    },

    // .group-image (Guruh rasmi)
    '& .group-image': {
        position: 'absolute',
        bottom: '-65px',
        left: '70px',
        animation: `${floatBobX} 4s linear infinite`, 

        [theme.breakpoints.down('xl')]: { // max-width: 1399px
            left: '30px',
        },
        [theme.breakpoints.down('lg')]: {
            right: 0,
            bottom: 0,
            left: 'initial',
            zIndex: 1,
            '& img': { width: 'initial', height: 'initial' },
        },
    },

    // .about-image-2 (Ikkinchi katta rasm - o'ngda)
    '& .about-image-2': {
        maxWidth: '300px',
        position: 'absolute',
        right: '-75%',
        bottom: '-13%',

        '& .main-img-2': {
            border: '8px solid #fff',
            boxShadow: '0px 4px 25px 0px rgba(0, 0, 0, 0.06)',
            borderRadius: '15px',
        },

        [theme.breakpoints.down('xl')]: {
            right: '-62%',
        },
        [theme.breakpoints.down('lg')]: {
            height: '255px',
            maxWidth: '250px',
            left: 0,
            bottom: 0,
            right: 'auto',
        },
    },

    // .plane-shape (Samolyot rasmi)
    '& .plane-shape': {
        position: 'absolute',
        top: '-138px',
        left: '-100px',
        zIndex: -1,
        '& img': { border: 'none', boxShadow: 'none' },

        [theme.breakpoints.down('lg')]: {
            display: 'none',
        },
    },
}));

// O'ng tomondagi Content qismi
const AboutContent = styled(Box)(({ theme }) => ({
    '& .section-title': {
        marginBottom: '20px',
        '& .sub-title': {
            color: '#28a2d2ff', // Theme rangi
            fontWeight: 600,
            display: 'block',
            marginBottom: '10px',
        },
        '& h2': {
            fontSize: '36px',
            fontWeight: 800,
            lineHeight: 1.2,
        },
    },
    '& p': {
        color: '#7E8B99',
    },
    
    // Discover More Button Style
    '& .theme-btn': {
        display: 'inline-flex',
        alignItems: 'center',
        padding: '15px 35px',
        backgroundColor: '#3399d4ff', // var(--theme-2)
        color: '#fff',
        borderRadius: '30px',
        marginTop: '30px',
        textDecoration: 'none',
        fontWeight: 600,
        transition: '0.3s',
        '& i': { marginLeft: '10px' },
        '&:hover': {
            backgroundColor: '#4bd46bff',
        }
    }
}));

// .about-items
const AboutItem = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '150px',
    marginTop: '30px',

    '&:not(:last-child)': {
        marginBottom: '40px',
    },

    // Responsive Gap
    [theme.breakpoints.down('lg')]: { gap: '15px', flexWrap: 'wrap' },
    [theme.breakpoints.down('md')]: { gap: '70px' },
    [theme.breakpoints.down('sm')]: { gap: '20px' },
    [theme.breakpoints.down('xs')]: { gap: '15px' },

    '& .about-icon-items': {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        '& .content h5': {
            fontWeight: 700,
            fontSize: '18px',
            lineHeight: 1.3,
            margin: 0,
        }
    }
}));

// .text (Vertikal chiziqli text)
const TextWithLine = styled('div')(({ theme }) => ({
    position: 'relative',
    '& p': { margin: 0 },

    // ::before (Chiziq)
    '&::before': {
        position: 'absolute',
        content: '""',
        background: '#6bdaffff', // var(--theme)
        width: '2px',
        height: '41px',
        left: '-27px',
        top: '8px',
    },

    [theme.breakpoints.down('lg')]: {
        '&::before': { display: 'none' },
    },
}));


const About1 = () => {
    return (
        <SectionWrapper>
            <Container>
                <AboutWrapper>
                    {/* Bootstrap ROW o'rniga MUI Grid Container */}
                    <Grid container spacing={4}>
                        
                        {/* --- LEFT SIDE (IMAGES) --- */}
                        <Grid item xs={12} lg={6}>
                            <AboutImageArea>
                                {/* Asosiy Rasm */}
                                <Image src="/img/katta.jpg" className="main-img" alt="img" width={330} height={512} />
                                
                                {/* Shape Image (Kichik chap) */}
                                <div className="shape-image">
                                    <Image src="/img/kichikR.jpg" alt="img" width={196} height={109} />
                                </div>
                                
                                {/* Group Image */}
                                <div className="group-image">
                                    <Image src="/img/about/group.png" alt="img" width={170} height={50} />
                                </div>
                                
                                {/* Ikkinchi Rasm (O'ng pastki) */}
                                <div className="about-image-2">
                                    <Image src="/img/kichik.jpg" className="main-img-2" alt="img" width={284} height={411} />
                                    {/* Samolyot */}
                                    <div className="plane-shape">
                                        <Image src="/img/about/plane-shape2.png" alt="img" width={370} height={205} />
                                    </div>
                                </div>
                            </AboutImageArea>
                        </Grid>

                        {/* --- RIGHT SIDE (CONTENT) --- */}
                        <Grid item xs={12} lg={6}>
                            <AboutContent>
                                <div className="section-title">
                                    <span className="sub-title">Get About Us</span>
                                    <h2>We are Strived Only For The Best In The World</h2>
                                </div>
                                <p>
                                    There are many variations of passages of available, but the majority have suffered alteration in some form, by injected humour words which do not look even slightly believable injected humour words which
                                </p>

                                {/* Item 1 */}
                                <AboutItem>
                                    <div className="about-icon-items">
                                        <div className="icon">
                                            <Image src="/img/check.png" alt="img" width={34} height={30} />
                                        </div>
                                        <div className="content">
                                            <h5>Easy Booking <br/> Tours</h5>
                                        </div>
                                    </div>
                                    <TextWithLine>
                                        <p>Our hotel also prides itself on <br/> offering exceptional services.</p>
                                    </TextWithLine>
                                </AboutItem>

                             

                                <Link href="/property" className="theme-btn">
                                    Discover More <i className="bi bi-arrow-right"></i>
                                </Link>
                            </AboutContent>
                        </Grid>

                    </Grid>
                </AboutWrapper>
            </Container>
        </SectionWrapper>
    );
};

export default About1;