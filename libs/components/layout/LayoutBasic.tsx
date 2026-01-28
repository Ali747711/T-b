import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import Head from 'next/head';
import Top from '../Top';
import Footer from '../Footer';
import { Stack, Box, Typography, Container } from '@mui/material';
import { styled } from '@mui/material/styles';
import { getJwtToken, updateUserInfo } from '../../auth';
import Chat from '../Chat';
import { useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import { useTranslation } from 'next-i18next';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// --- STYLED COMPONENTS ---

const MainWrapper = styled(Stack)(({ theme }) => ({
    minHeight: '100vh',
    width: '100%',
    backgroundColor: '#F9FAFB', // Yumshoq oq fon
    position: 'relative',
}));

const HeaderSection = styled(Box)(({ theme }) => ({
    position: 'relative',
    width: '100%',
    height: '400px', // Boshqa sahifalar uchun ixchamroq balandlik
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '40px',
    // Rasm ustidan qoraytirish (Overlay)
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.3))',
        zIndex: 1,
    }
}));

const TitleBox = styled(Stack)(({ theme }) => ({
    position: 'relative',
    zIndex: 2,
    textAlign: 'center',
    color: '#fff',
    gap: '10px',
}));

const PageTitle = styled(Typography)(({ theme }) => ({
    fontSize: '42px',
    fontWeight: 800,
    letterSpacing: '-1px',
    textShadow: '0px 4px 10px rgba(0,0,0,0.3)',
    [theme.breakpoints.down('sm')]: {
        fontSize: '32px',
    },
}));

const Breadcrumb = styled(Typography)(({ theme }) => ({
    fontSize: '16px',
    fontWeight: 500,
    opacity: 0.9,
    textTransform: 'uppercase',
    letterSpacing: '1px',
}));

const withLayoutBasic = (Component: any) => {
    return (props: any) => {
        const router = useRouter();
        const { t, i18n } = useTranslation('common');
        const device = useDeviceDetect();
        const [authHeader, setAuthHeader] = useState<boolean>(false);
        const user = useReactiveVar(userVar);

        const memoizedValues = useMemo(() => {
            let title = '',
                desc = '',
                bgImage = '';

            switch (router.pathname) {
                case '/about':
                    title = 'About Us';
                    desc = 'Learn more about our journey';
                    bgImage = '/img/Reg.jpg';
                    break;
                case '/property':
                    title = 'Available Tours';
                    desc = 'Explore the world with us';
                    bgImage = '/img/banner/Header.jpg';
                    break;
                case '/agent':
                    title = 'Our Agents';
                    desc = 'Meet our best guides';
                    bgImage = '/img/banner/agentsLay.jpg';
                    break;
                case '/agent/detail':
                    title = 'Agent Profile';
                    desc = 'Professional Guide';
                    bgImage = '/img/banner/ot.jpg';
                    break;
                case '/mypage':
                    title = 'My Dashboard';
                    desc = 'Manage your account';
                    bgImage = '/img/banner/myPage.jpg';
                    break;
              
                case '/cs':
                    title = 'Customer Support';
                    desc = 'We are here to help';
                    bgImage = '/img/header4.jpg';
                    break;
                case '/account/join':
                    title = 'Login / Signup';
                    desc = 'Join our community';
                    bgImage = '/img/banner/header2.svg';
                    setAuthHeader(true);
                    break;
                case '/member':
                    title = 'Member Profile';
                    desc = 'User Information';
                    bgImage = '/img/banner/header2.jpg';
                    break;
                default:
                    title = 'Tripifly';
                    desc = 'Best Travel Agency';
                    bgImage = '/img/banner/header1.jpg';
                    break;
            }

            return { title, desc, bgImage };
        }, [router.pathname]);

        /** LIFECYCLES **/
        useEffect(() => {
            const jwt = getJwtToken();
            if (jwt) updateUserInfo(jwt);
        }, []);

        /** HANDLERS **/

        if (device === 'mobile') {
            return (
                <>
                    <Head>
                        <title>Tripifly</title>
                        <meta name={'title'} content={`Tripifly`} />
                    </Head>
                    <MainWrapper id="mobile-wrap">
                        <Stack id={'top'} sx={{ position: 'sticky', top: 0, zIndex: 1100, bgcolor: '#fff' }}>
                            <Top />
                        </Stack>

                        <Stack id={'main'}>
                            <Component {...props} />
                        </Stack>

                        <Stack id={'footer'}>
                            <Footer />
                        </Stack>
                    </MainWrapper>
                </>
            );
        } else {
            return (
                <>
                    <Head>
                        <title>Tripifly</title>
                        <meta name={'title'} content={`Tripifly`} />
                    </Head>
                    
                    <MainWrapper id="pc-wrap">
                        
                        {/* 1. NAVBAR (Absolute - Rasm ustida) */}
                        <Stack id={'top'} sx={{ position: 'absolute', top: 0, left: 0, width: '100%', zIndex: 1100 }}>
                            <Top />
                        </Stack>

                        {/* 2. HEADER SECTION (Background Image) */}
                        <HeaderSection 
                            style={{ backgroundImage: `url(${memoizedValues.bgImage})` }}
                            className={authHeader ? 'auth' : ''}
                        >
                            <TitleBox>
                                <PageTitle>{t(memoizedValues.title)}</PageTitle>
                                <Breadcrumb>{t(memoizedValues.desc)}</Breadcrumb>
                            </TitleBox>
                        </HeaderSection>

                        {/* 3. MAIN CONTENT */}
                        <Box id={'main'} sx={{ flexGrow: 1, paddingBottom: '50px' }}>
                            <Component {...props} />
                        </Box>

                        {/* 4. CHAT */}
                        <Chat />

                        {/* 5. FOOTER */}
                        <Stack id={'footer'}>
                            <Footer />
                        </Stack>

                    </MainWrapper>
                </>
            );
        }
    };
};

export default withLayoutBasic;