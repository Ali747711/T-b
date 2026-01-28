import React from 'react';
import { Box, Container, Typography, CircularProgress } from '@mui/material';
import { styled } from '@mui/material/styles';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Icons
import EastIcon from '@mui/icons-material/East';
import WestIcon from '@mui/icons-material/West';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import VisibilityIcon from '@mui/icons-material/Visibility';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PublicIcon from '@mui/icons-material/Public';
import StarRateIcon from '@mui/icons-material/StarRate';

// Data & Config
import { useQuery } from '@apollo/client';
import { GET_PROPERTIES } from '../../../apollo/user/query';
import { REACT_APP_API_URL } from '../../config';
import { Property } from '../../types/property/property';

// ==========================================================
// 🎨 STYLED COMPONENTS
// ==========================================================

const SectionWrapper = styled('section')({
    padding: '100px 0',
    backgroundColor: '#113D48', // Orqa fon (To'q Moviy)
    position: 'relative',
    overflow: 'hidden',
});

const SectionHeader = styled(Box)({
    textAlign: 'left',
  marginBottom: '50px',
    '& .sub-title': {
        fontSize: '38px',
        fontWeight: 400,
        color: '#19bce5ff', // Theme color
        fontFamily: '"Kalam", sans-serif',
		textTransform: 'uppercase',
        marginBottom: '10px',
        display: 'block',
    },
    '& h2': {
        fontSize: '48px',
        fontWeight: 800,
        color: '#fff', // Oq rang
        lineHeight: 1.25,
    }
});

// --- CARD STYLES ---
const PackageCard = styled(Box)({
    backgroundColor: '#fff',
    borderRadius: '86px',
    overflow: 'hidden',
    transition: 'all 0.3s ease-in-out',
    boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.05)',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    cursor: 'pointer',
    border: '1px solid transparent',
    '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0px 20px 40px rgba(0, 0, 0, 0.2)',
        '& .thumb-img': { transform: 'scale(1.1)' }
    },
});

const CardThumb = styled(Box)({
    position: 'relative',
    height: '240px',
	
    overflow: 'hidden',
    '& .thumb-img': {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 0.5s ease',
    },
    // SUPER Badge
    '& .badge': {
        position: 'absolute',
        top: '20px', left: '20px',
        backgroundColor: '#1cc93cff', // Yashil badge
        color: '#fff',
        padding: '6px 14px',
        borderRadius: '30px',
        fontSize: '12px',
        fontWeight: 700,
        textTransform: 'uppercase',
        zIndex: 2,
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }
});

const CardContent = styled(Box)({
    padding: '25px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
});

// Meta: Stars & Stats
const MetaTop = styled(Box)({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
    '& .stars': {
        display: 'flex',
        color: '#FFC107', // Oltin yulduz
        '& svg': { fontSize: '18px' }
    },
    '& .stats': {
        display: 'flex',
        gap: '15px',
        '& span': {
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '13px',
            color: '#0c0c0dff',
            fontWeight: 500,
            '& svg': { fontSize: '16px', color: '#0b0a0aff' }
        }
    }
});

const CardTitle = styled(Typography)({
    fontSize: '20px',
    fontWeight: 700,
    marginBottom: '10px',
    color: '#080909ff',
    lineHeight: 1.3,
    transition: '0.3s',
    '&:hover': { color: '#1CA8CB' }
});

const InfoList = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    margin: '15px 0 20px',
    flexWrap: 'wrap',
    '& .info-item': {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '13px',
        fontWeight: 600,
        color: '#0e0f10ff',
        textTransform: 'uppercase',
        '& svg': { color: '#1CA8CB', fontSize: '16px' } 
    }
});

const CardFooter = styled(Box)({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: '20px',
    borderTop: '1px solid #E1E4E5',
});

const PriceBox = styled(Box)({
    display: 'flex',
    flexDirection: 'column',
	paddingLeft: '10px',
    '& .label': { fontSize: '12px', color: '#0e0f10ff', fontWeight: 500 },
    '& .value': {
        fontSize: '18px',
        color: '#63AB45', // Yashil narx
        fontWeight: 800,
    }
});

// Book Button (Moviy)
const BookBtn = styled(Link)({
    padding: '10px 24px',
    borderRadius: '8px',
    backgroundColor: '#1CA8CB', // MOVIY TUGMA
    color: '#fff',
    fontWeight: 700,
    fontSize: '14px',
    textDecoration: 'none',
    transition: 'all 0.3s',
    boxShadow: '0 4px 10px rgba(28, 168, 203, 0.2)',
    '&:hover': {
        backgroundColor: '#0A1F24', // Hoverda qora
        color: '#fff',
        transform: 'translateY(-2px)',
        boxShadow: '0 6px 15px rgba(0,0,0,0.2)',
    }
});

const NavButton = styled('div')({
    width: '50px', height: '50px',
    borderRadius: '50%',
    backgroundColor: '#fff',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer',
    border: '1px solid #E1E4E5',
    transition: 'all 0.3s',
    color: '#0A1F24',
    '&:hover': {
        backgroundColor: '#1CA8CB',
        color: '#fff',
        borderColor: '#1CA8CB'
    },
    '&.swiper-button-disabled': { opacity: 0.5, cursor: 'not-allowed' }
});

// ==========================================================
// COMPONENT
// ==========================================================

const Events = () => {
    const device = useDeviceDetect();

    // 1. Data Fetching
    const { data, loading } = useQuery(GET_PROPERTIES, {
        fetchPolicy: 'cache-and-network',
        variables: {
            input: {
                page: 1,
                limit: 8,
                sort: 'createdAt',
                direction: 'DESC',
                search: {},
            },
        },
    });

    // 2. Filter: Type=EXTREMAL & Difficulty=HARD
    const extremeProperties = data?.getProperties?.list?.filter(
        (ele: Property) => ele.propertyType === 'EXTREMAL' && ele.propertyDifficulty === 'HARD'
    ) || [];

    if (loading) return (
        <SectionWrapper sx={{ display: 'flex', justifyContent: 'center', minHeight: '400px', alignItems: 'center' }}>
            <CircularProgress sx={{ color: '#fff' }} />
        </SectionWrapper>
    );

    if (extremeProperties.length === 0) return null;

    const swiperParams = {
        className: 'event-swiper',
        slidesPerView: device === 'mobile' ? 1.15 : 3,
        spaceBetween: 30,
        modules: [Autoplay, Navigation, Pagination],
        navigation: { nextEl: '.event-next', prevEl: '.event-prev' },
        pagination: { clickable: true, dynamicBullets: true },
        autoplay: { delay: 5000, disableOnInteraction: false },
        breakpoints: {
            0: { slidesPerView: 1.15, spaceBetween: 15, centeredSlides: true },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1200: { slidesPerView: 3, spaceBetween: 30 },
        },
    };

    return (
        <SectionWrapper>
            <Container maxWidth="xl">
                
                {/* Header */}
                <SectionHeader>
                    <span className="sub-title">Extreme Activities</span>
                    <Typography variant="h2">Feel Real Extreme Tourism</Typography>
                </SectionHeader>

                {/* Slider */}
                <Box position="relative">
                    <Swiper {...swiperParams}>
                        {extremeProperties.map((property: Property) => {
                            const imageSrc = property?.propertyImages?.[0] 
                                ? `${REACT_APP_API_URL}/${property.propertyImages[0]}` 
                                : '/img/placeholder.jpg';

                            return (
                                <SwiperSlide key={property._id}>
                                    <PackageCard>
                                        
                                        {/* 1. Rasm va "SUPER" beji */}
                                        <CardThumb>
                                            <span className="badge">SUPER</span>
                                            <img src={imageSrc} alt={property.propertyTitle} className="thumb-img" />
                                        </CardThumb>

                                        {/* Content */}
                                        <CardContent>
                                            
                                            {/* 2. Yulduzchalar va Ko'rishlar/Layklar */}
                                            <MetaTop>
                                                <div className="stars">
                                                    {[1, 2, 3, 4, 5].map((s) => (
                                                        <StarRateIcon key={s} />
                                                    ))}
                                                </div>
                                                <div className="stats">
                                                    <span><VisibilityIcon /> {property.propertyViews}</span>
                                                    <span><FavoriteIcon /> {property.propertyLikes}</span>
                                                </div>
                                            </MetaTop>

                                            {/* 3. Sarlavha */}
                                            <Link href={`/property/detail?id=${property._id}`} style={{ textDecoration: 'none' }}>
                                                <CardTitle variant="h5">{property.propertyTitle}</CardTitle>
                                            </Link>

                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontSize: '14px' }}>
                                                Experience the thrill of {property.propertyTitle} in {property.propertyLocation}.
                                            </Typography>

                                            {/* 4. Joylashuv va Kun */}
                                            <InfoList>
                                                <div className="info-item">
                                                    <CalendarTodayIcon /> 7 Days
                                                </div>
                                                <div className="info-item">
                                                    <LocationOnIcon /> {property.propertyLocation}
                                                </div>
                                                <div className="info-item">
                                                    <PublicIcon /> 1 Country
                                                </div>
                                            </InfoList>

                                            {/* 5. Narx va Tugma */}
                                            <CardFooter>
                                                <PriceBox>
                                                    <span className="label">Starting From</span>
                                                    <span className="value">${property.propertyPrice}</span>
                                                </PriceBox>
                                                <BookBtn href={`/property/detail?id=${property._id}`}>
                                                    Book A Trip
                                                </BookBtn>
                                            </CardFooter>

                                        </CardContent>
                                    </PackageCard>
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>

                    {/* Navigation Buttons (Desktop) */}
                    {device !== 'mobile' && (
                        <Box display="flex" justifyContent="center" gap={2} mt={5}>
                            <NavButton className="event-prev"><WestIcon /></NavButton>
                            <NavButton className="event-next"><EastIcon /></NavButton>
                        </Box>
                    )}
                </Box>

            </Container>
        </SectionWrapper>
    );
};

export default Events;