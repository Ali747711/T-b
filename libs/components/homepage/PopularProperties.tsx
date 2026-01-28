import React, { useState } from 'react';
import { Stack, Box, Typography, IconButton, Container, CircularProgress } from '@mui/material';
import { styled } from '@mui/material/styles';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import Link from 'next/link';
// Iconlar
import WestIcon from '@mui/icons-material/West';
import EastIcon from '@mui/icons-material/East';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BoltIcon from '@mui/icons-material/Bolt';
import VisibilityIcon from '@mui/icons-material/Visibility';
import TerrainIcon from '@mui/icons-material/Terrain'; 
import HomeWorkIcon from '@mui/icons-material/HomeWork'; 

// Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Types & Logic
import { Property } from '../../types/property/property';
import { PropertiesInquiry } from '../../types/property/property.input';
import { useMutation, useQuery } from '@apollo/client';
import { GET_PROPERTIES } from '../../../apollo/user/query';
import { T } from '../../types/common';
import { LIKE_TARGET_PROPERTY } from '../../../apollo/user/mutation';
import { sweetMixinErrorAlert, sweetTopSmallSuccessAlert } from '../../sweetAlert';
import { Message } from '../../enums/common.enum';
import { REACT_APP_API_URL, topPropertyRank } from '../../config';
import { useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import { useRouter } from 'next/router';

// ==========================================================
// 🎨 STYLED COMPONENTS
// ==========================================================

const SectionWrapper = styled(Stack)(({ theme }) => ({
    padding: '80px 0',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#f9f9f9',
    minHeight: '600px',
    '& .swiper': {
        paddingTop: '20px !important',
        paddingBottom: '40px !important',
        paddingLeft: '15px',
        paddingRight: '15px',
    },
}));

const CardContainer = styled(Box)(({ theme }) => ({
    position: 'relative',
    width: '100%',
    height: '450px',
    borderRadius: '24px',
    overflow: 'hidden',
    cursor: 'pointer',
    backgroundColor: '#fff',
    boxShadow: '0px 10px 20px rgba(148, 173, 199, 0.05)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0px 20px 40px rgba(0,0,0,0.2)',
        '& .bg-image': { transform: 'scale(1.1)' },
    },
}));

const CardImage = styled(Box)({
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0, left: 0,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    transition: 'transform 0.6s ease',
});

const GradientOverlay = styled(Box)({
    position: 'absolute',
    top: 0, left: 0,
    width: '100%', height: '100%',
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.6) 70%, rgba(0,0,0,0.9) 100%)',
    zIndex: 1,
});

const TopBadge = styled(Box)({
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    backgroundColor: '#eb6753',
    color: '#fff',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '11px',
    fontWeight: 700,
    textTransform: 'uppercase',
    marginBottom: '8px',
    boxShadow: '0 4px 10px rgba(235, 103, 83, 0.4)',
});

const PriceBadge = styled(Box)({
    backgroundColor: '#fff',
    color: '#1A2027',
    padding: '6px 14px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 800,
    display: 'inline-block',
    boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
});

const LikeButton = styled(IconButton)({
    backgroundColor: 'rgba(16, 47, 81, 0.42)', // Orqa fon sal ko'rinarli qilindi
    color: '#fff',
    backdropFilter: 'blur(5px)',
    width: '42px', height: '42px',
    transition: 'all 0.3s',
    zIndex: 20, // Z-INDEX OSHIRILDI
    '&:hover': {
        backgroundColor: '#227accff',
        color: '#fff',
        transform: 'scale(1.1)',
    },
});

const CardContent = styled(Stack)({
    position: 'absolute',
    bottom: 0, left: 0,
    width: '100%',
    zIndex: 2,
    color: '#fff',
    padding: 0,
});

const CardFooter = styled(Box)({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    width: '100%',
    boxSizing: 'border-box',
    padding: '15px 20px',
    marginTop: '15px',
    borderRadius: '0 0 24px 24px',
    borderTop: '1px solid #f0f0f0',
    '& .info-group': {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    '& .info-item': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        lineHeight: 1,
    },
    '& span': {
        fontSize: '12px',
        color: '#1A2027',
        fontWeight: 600,
        textTransform: 'uppercase',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '2px',
    },
    '& svg': {
        color: '#1CA8CB', 
        fontSize: '18px',
        display: 'block',
    },
    '& .views-box': {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        color: '#717171',
        fontSize: '12px',
        fontWeight: 500,
        '& svg': {
             color: '#1CA8CB', 
             fontSize: '18px'
        }
    }
});

const ActionButton = styled(Box)({
    position: 'absolute',
    right: '20px',
    bottom: '80px',
    width: '45px',
    height: '45px',
    borderRadius: '50%',
    backgroundColor: '#1CA8CB',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 10px rgba(28, 168, 203, 0.4)',
    transition: 'all 0.3s ease',
    zIndex: 5,
    cursor: 'pointer',
    '&:hover': {
        backgroundColor: '#fff',
        color: '#1CA8CB',
        transform: 'translateY(-3px)'
    }
});

const NavButton = styled(IconButton)(({ theme }) => ({
    backgroundColor: '#fff',
    border: '1px solid #E0E0E0',
    color: '#1A2027',
    width: '56px', height: '56px',
    borderRadius: '50%',
    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease',
    '&:hover': { 
        backgroundColor: '#1CA8CB', 
        borderColor: '#1CA8CB', 
        color: '#fff',
        transform: 'translateY(-3px)'
    },
}));

const ViewAllButton = styled('a')({
    backgroundColor: '#1CA8CB',
    color: '#fff',
    padding: '12px 30px',
    fontSize: '16px',
    fontWeight: 700,
    borderRadius: '100px',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    boxShadow: '0 10px 20px rgba(28, 168, 203, 0.2)',
    '&:hover': { 
        backgroundColor: '#0A1F24',
        transform: 'translateY(-2px)',
        color: '#fff'
    }
});

// ------------------------------------------------------------------
// COMPONENT LOGIC
// ------------------------------------------------------------------

interface PopularPropertiesProps {
    initialInput: PropertiesInquiry;
}

const PopularProperties = (props: PopularPropertiesProps) => {
    const { initialInput } = props;
    const device = useDeviceDetect();
    const router = useRouter();
    const user = useReactiveVar(userVar);
    const [popularProperties, setPopularProperties] = useState<Property[]>([]);

    const [likeTargetProperty] = useMutation(LIKE_TARGET_PROPERTY);

    const { loading, error, refetch } = useQuery(GET_PROPERTIES, {
        fetchPolicy: 'cache-and-network',
        variables: { input: initialInput },
        notifyOnNetworkStatusChange: true,
        onCompleted: (data: T) => {
            setPopularProperties(data?.getProperties?.list || []);
        },
    });

    // --- LIKE HANDLER (FIXED) ---
    const likePropertyHandler = async (e: React.MouseEvent, id: string) => {
        // Hodisani to'xtatish (Karta bosilib ketmasligi uchun)
        e.stopPropagation();
        e.preventDefault();

        console.log("Like button clicked for ID:", id); // DEBUG

        try {
            if (!id) return;
            if (!user?._id) throw new Error(Message.NOT_AUTHENTICATED);

            await likeTargetProperty({ variables: { input: id } });
            await refetch({ input: initialInput }); // UI yangilanishi uchun
            await sweetTopSmallSuccessAlert('Success', 800);
        } catch (err: any) {
            console.log("Like Error:", err.message);
            sweetMixinErrorAlert(err.message).then();
        }
    };

    const pushDetailHandler = async (propertyId: string) => {
        await router.push({ pathname: '/property/detail', query: { id: propertyId } });
    };

    if (loading && popularProperties.length === 0) {
        return (
            <SectionWrapper sx={{ justifyContent: 'center', alignItems: 'center' }}>
                <CircularProgress />
            </SectionWrapper>
        );
    }

    if (!popularProperties || popularProperties.length === 0) {
        return null;
    }

    const swiperParams = {
        className: 'popular-property-swiper',
        slidesPerView: device === 'mobile' ? 1.15 : 4,
        spaceBetween: 25,
        modules: [Autoplay, Navigation, Pagination],
        navigation: { nextEl: '.popular-next', prevEl: '.popular-prev' },
        pagination: { clickable: true },
        autoplay: { delay: 4000, disableOnInteraction: false },
        breakpoints: {
            0: { slidesPerView: 1.15, spaceBetween: 15, centeredSlides: true },
            600: { slidesPerView: 2, spaceBetween: 20 },
            960: { slidesPerView: 3, spaceBetween: 25 },
            1280: { slidesPerView: 4, spaceBetween: 30 },
        },
    };

    return (
        <SectionWrapper>
            <Container maxWidth="xl">
                
                <Box 
                    display="flex" 
                    justifyContent="space-between" 
                    alignItems="flex-end" 
                    mb={4}
                    sx={{ flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'flex-start', md: 'flex-end' }, gap: 2 }}
                >
                    <Box>
                        <Typography variant="subtitle1" sx={{ fontSize: '18px', color: '#1CA8CB', fontWeight: 700, mb: 1, fontFamily: 'lato' }}>
                            Best Choice
                        </Typography>
                        <Typography variant="h2" sx={{ fontSize: { xs: '32px', md: '48px' }, fontWeight: 800, color: '#0A1F24', lineHeight: 1.2 }}>
                            Our Popular Properties <br/> 
                        </Typography>
                    </Box>

                    <Link href="/property" passHref legacyBehavior>
                        <ViewAllButton>
                            View All <EastIcon style={{ fontSize: '18px' }}/>
                        </ViewAllButton>
                    </Link>
                </Box>

                <Box sx={{ width: '100%' }}>
                    <Swiper {...swiperParams}>
                        {popularProperties.map((property: Property) => {
                            const imagePath = property?.propertyImages?.[0] 
                                ? `${REACT_APP_API_URL}/${property.propertyImages[0]}` 
                                : '/img/placeholder.jpg';

                            return (
                                <SwiperSlide key={property._id}>
                                    <CardContainer onClick={() => pushDetailHandler(property._id)}>
                                        <CardImage className="bg-image" sx={{ backgroundImage: `url(${imagePath})` }} />
                                        <GradientOverlay />

                                        {/* Top Icons - Z-INDEX 10 ga OSHIRILDI */}
                                        <Box sx={{ position: 'absolute', top: 20, left: 20, right: 20, zIndex: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <Stack alignItems="flex-start" spacing={1}>
                                                <TopBadge>
                                                    <BoltIcon style={{ fontSize: '14px' }} /> POPULAR
                                                </TopBadge>
                                                <PriceBadge>${property.propertyPrice?.toLocaleString()}</PriceBadge>
                                            </Stack>

                                            {/* LIKE BUTTON */}
                                            <LikeButton 
                                                onClick={(e) => likePropertyHandler(e, property._id)}
                                                onMouseDown={(e) => e.stopPropagation()} // Qo'shimcha himoya
                                            >
                                                {property?.meLiked && property?.meLiked[0]?.myFavorite ? (
                                                    <FavoriteIcon style={{ color: '#FF6B6B', fontSize: '22px' }} />
                                                ) : (
                                                    <FavoriteIcon style={{ fontSize: '22px' }} />
                                                )}
                                            </LikeButton>
                                        </Box>

                                        <ActionButton onClick={(e) => { e.stopPropagation(); pushDetailHandler(property._id); }}>
                                            <EastIcon sx={{ fontSize: 20 }} />
                                        </ActionButton>

                                        <CardContent>
                                            <Box sx={{ px: '20px' }}>
                                                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, textShadow: '0 2px 4px rgba(0,0,0,0.3)', lineHeight: 1.2 }}>
                                                    {property.propertyTitle}
                                                </Typography>
                                                
                                                <Box display="flex" alignItems="center" gap={0.5}>
                                                    <LocationOnIcon sx={{ color: '#1CA8CB', fontSize: '18px' }} />
                                                    <Typography variant="body2" sx={{ fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', opacity: 0.9 }}>
                                                        {property.propertyLocation || 'Unknown'}
                                                    </Typography>
                                                </Box>
                                            </Box>

                                            <CardFooter>
                                                <div className="info-group">
                                                    <div className="info-item">
                                                        <TerrainIcon /> 
                                                        <span>{property.propertyDifficulty || "Medium"}</span>
                                                    </div>
                                                    <div style={{ width: '1px', height: '14px', background: '#e0e0e0' }}></div>
                                                    <div className="info-item">
                                                        <HomeWorkIcon /> 
                                                        <span>{property.propertyType || "Apartment"}</span>
                                                    </div>
                                                </div>
                                                
                                                <div className="views-box">
                                                    <VisibilityIcon />
                                                    <span>{property.propertyViews}</span>
                                                </div>
                                            </CardFooter>
                                        </CardContent>

                                    </CardContainer>
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>
                </Box>

                <Box display="flex" justifyContent="center" alignItems="center" gap={2} mt={4}>
                    <NavButton className="popular-prev">
                        <WestIcon />
                    </NavButton>
                    <NavButton className="popular-next">
                        <EastIcon />
                    </NavButton>
                </Box>

            </Container>
        </SectionWrapper>
    );
};

PopularProperties.defaultProps = {
    initialInput: {
        page: 1,
        limit: 8,
        sort: 'propertyViews',
        direction: 'DESC',
        search: {},
    },
};

export default PopularProperties;