import React, { useState } from 'react';
import { Stack, Box, Typography, IconButton, Container } from '@mui/material';
import { styled } from '@mui/material/styles';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import Link from 'next/link';
// Iconlar
import WestIcon from '@mui/icons-material/West';
import EastIcon from '@mui/icons-material/East';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BoltIcon from '@mui/icons-material/Bolt';
// Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper';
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

// ------------------------------------------------------------------
// STYLED COMPONENTS
// ------------------------------------------------------------------

const SectionWrapper = styled(Stack)(({ theme }) => ({
    padding: '80px 0',
    position: 'relative',
    overflow: 'hidden',
    '& .swiper': {
        paddingTop: '20px !important',
        paddingBottom: '30px !important', // Pastki joy qoldiramiz
        paddingLeft: '15px',
        paddingRight: '15px',
    },
}));

const CardContainer = styled(Box)(({ theme }) => ({
    position: 'relative',
    width: '100%',
    height: '420px',
    borderRadius: '24px',
    overflow: 'hidden',
    cursor: 'pointer',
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
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.5) 70%, rgba(0,0,0,0.9) 100%)',
    zIndex: 1,
});

const TopBadge = styled(Box)({
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    backgroundColor: '#68D447',
    color: '#fff',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '11px',
    fontWeight: 700,
    textTransform: 'uppercase',
    marginBottom: '8px',
    boxShadow: '0 4px 10px rgba(104, 212, 71, 0.4)',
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
    backgroundColor: 'rgba(0,0,0,0.3)',
    color: '#fff',
    backdropFilter: 'blur(5px)',
    width: '42px', height: '42px',
    transition: 'all 0.3s',
    '&:hover': {
        backgroundColor: '#FF6B6B',
        color: '#fff',
        transform: 'scale(1.1)',
    },
});

const CardContent = styled(Stack)({
    position: 'absolute',
    bottom: 0, left: 0,
    width: '100%',
    padding: '25px',
    zIndex: 2,
    color: '#fff',
});

// Navigatsiya tugmalari (O'zgartirildi: Kattaroq va soyali)
const NavButton = styled(IconButton)(({ theme }) => ({
    backgroundColor: '#fff',
    border: '1px solid #E0E0E0',
    color: '#1A2027',
    width: '56px', height: '56px', // Kattalashtirildi
    borderRadius: '50%',
    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease',
    '&:hover': { 
        backgroundColor: '#1CA8CB', 
        borderColor: '#1CA8CB', 
        color: '#fff',
        transform: 'translateY(-3px)'
    },
    '&.swiper-button-disabled': {
        opacity: 0.5,
        cursor: 'not-allowed',
        '&:hover': {
            backgroundColor: '#fff',
            color: '#1A2027',
            transform: 'none'
        }
    }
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
// COMPONENT
// ------------------------------------------------------------------

interface TrendPropertiesProps {
    initialInput: PropertiesInquiry;
}

const TrendProperties = (props: TrendPropertiesProps) => {
    const { initialInput } = props;
    const device = useDeviceDetect();
    const router = useRouter();
    const user = useReactiveVar(userVar);
    const [trendProperties, setTrendProperties] = useState<Property[]>([]);

    const [likeTargetProperty] = useMutation(LIKE_TARGET_PROPERTY);

    const { refetch } = useQuery(GET_PROPERTIES, {
        fetchPolicy: 'cache-and-network',
        variables: { input: initialInput },
        notifyOnNetworkStatusChange: true,
        onCompleted: (data: T) => {
            setTrendProperties(data?.getProperties?.list);
        },
    });

    const likePropertyHandler = async (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        try {
            if (!id) return;
            if (!user?._id) throw new Error(Message.NOT_AUTHENTICATED);

            await likeTargetProperty({ variables: { input: id } });
            await refetch({ input: initialInput });
            await sweetTopSmallSuccessAlert('Success', 800);
        } catch (err: any) {
            console.log('ERROR, likePropertyHandler:', err.message);
            sweetMixinErrorAlert(err.message).then();
        }
    };

    const pushDetailHandler = async (propertyId: string) => {
        await router.push({ pathname: '/property/detail', query: { id: propertyId } });
    };

    if (!trendProperties) return null;

    const swiperParams = {
        className: 'trend-property-swiper',
        slidesPerView: device === 'mobile' ? 1.15 : 4,
        spaceBetween: 25,
        modules: [Autoplay, Navigation, Pagination],
        navigation: { nextEl: '.trend-next', prevEl: '.trend-prev' },
        pagination: { clickable: true, dynamicBullets: true },
        autoplay: { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true },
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
                
                {/* --- HEADER: TITLE & VIEW ALL --- */}
                <Box 
                    display="flex" 
                    justifyContent="space-between" 
                    alignItems="flex-end" 
                    mb={4}
                    sx={{ flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'flex-start', md: 'flex-end' }, gap: 2 }}
                >
                    {/* LEFT: Title */}
                    <Box>
                        <Typography variant="subtitle1" sx={{ fontSize: '18px', color: '#1CA8CB', fontWeight: 700, mb: 1, fontFamily: 'lato' }}>
                            Our Destination
                        </Typography>
                        <Typography variant="h2" sx={{ fontSize: { xs: '32px', md: '48px' }, fontWeight: 800, color: '#0A1F24', lineHeight: 1.2 }}>
                            Our Trend Locations  <br/> 
                        </Typography>
                    </Box>

                    {/* RIGHT: View All Button */}
                    <Link href="/property" passHref legacyBehavior>
                        <ViewAllButton>
                            View All <EastIcon style={{ fontSize: '18px' }}/>
                        </ViewAllButton>
                    </Link>
                </Box>

                {/* --- SLIDER AREA --- */}
                <Box sx={{ width: '100%' }}>
                    {trendProperties.length === 0 ? (
                        <Box p={5} textAlign="center" bgcolor="#F8F9FA" borderRadius={4}>
                            No Trending Properties Available
                        </Box>
                    ) : (
                        <Swiper {...swiperParams}>
                            {trendProperties.map((property: Property) => {
                                const imagePath = property?.propertyImages?.[0] 
                                    ? `${REACT_APP_API_URL}/${property.propertyImages[0]}` 
                                    : '/img/placeholder.jpg';

                                return (
                                    <SwiperSlide key={property._id}>
                                        <CardContainer onClick={() => pushDetailHandler(property._id)}>
                                            <CardImage className="bg-image" sx={{ backgroundImage: `url(${imagePath})` }} />
                                            <GradientOverlay />

                                            <Box sx={{ position: 'absolute', top: 20, left: 20, right: 20, zIndex: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                <Stack alignItems="flex-start" spacing={1}>
                                                    {/* Top Badge Fix */}
                                                    {property.propertyRank !== undefined && property.propertyRank >= topPropertyRank && (
                                                        <TopBadge>
                                                            <BoltIcon style={{ fontSize: '14px' }} /> TOP
                                                        </TopBadge>
                                                    )}
                                                    <PriceBadge>${property.propertyPrice?.toLocaleString()}</PriceBadge>
                                                </Stack>

                                                <LikeButton onClick={(e) => likePropertyHandler(e, property._id)}>
                                                    {property?.meLiked && property?.meLiked[0]?.myFavorite ? (
                                                        <FavoriteIcon style={{ color: '#FF6B6B', fontSize: '22px' }} />
                                                    ) : (
                                                        <FavoriteIcon style={{ fontSize: '22px' }} />
                                                    )}
                                                </LikeButton>
                                            </Box>

                                            <CardContent>
                                                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, textShadow: '0 2px 4px rgba(0,0,0,0.3)', lineHeight: 1.2 }}>
                                                    {property.propertyTitle}
                                                </Typography>
                                                
                                                <Box display="flex" alignItems="center" gap={0.5}>
                                                    <LocationOnIcon sx={{ color: '#1CA8CB', fontSize: '18px' }} />
                                                    <Typography variant="body2" sx={{ fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', opacity: 0.9 }}>
                                                        {property.propertyLocation || 'Unknown'}
                                                    </Typography>
                                                </Box>
                                            </CardContent>
                                        </CardContainer>
                                    </SwiperSlide>
                                );
                            })}
                        </Swiper>
                    )}
                </Box>

                {/* --- NAVIGATION BUTTONS (BOTTOM CENTER) --- */}
                <Box display="flex" justifyContent="center" alignItems="center" gap={2} mt={4}>
                    <NavButton className="trend-prev">
                        <WestIcon />
                    </NavButton>
                    <NavButton className="trend-next">
                        <EastIcon />
                    </NavButton>
                </Box>

            </Container>
        </SectionWrapper>
    );
};

TrendProperties.defaultProps = {
    initialInput: {
        page: 1,
        limit: 8,
        sort: 'propertyLikes',
        direction: 'DESC',
        search: {},
    },
};

export default TrendProperties;