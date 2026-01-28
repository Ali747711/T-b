import React from 'react';
import { Stack, Typography, Box, IconButton, Divider } from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import FavoriteIcon from '@mui/icons-material/Favorite';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import GroupsIcon from '@mui/icons-material/Groups';
import TerrainIcon from '@mui/icons-material/Terrain';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import { Property } from '../../types/property/property';
import Link from 'next/link';
import { formatterStr } from '../../utils';
import { REACT_APP_API_URL, topPropertyRank } from '../../config';
import { useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';

// --- STYLED COMPONENTS ---

const CardWrapper = styled(Stack)(({ theme }) => ({
    backgroundColor: '#dfe6e8ff',
    borderRadius: '14px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(20, 92, 105, 0.05)',
    transition: 'all 0.3s ease',
    border: '1px solid #130d0dff',
    height: '100%',
    position: 'relative',
    '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0 12px 24px rgba(0,0,0,0.1)',
        '& .card-img': {
            transform: 'scale(1.05)',
        }
    }
}));

const ImageBox = styled(Box)(({ theme }) => ({
    width: '100%',
    height: '200px',
    overflow: 'hidden',
    position: 'relative',
    cursor: 'pointer',
    '& .card-img': {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 0.5s ease',
    },
    '&::after': {
        content: '""',
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '40%',
        background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent)',
    }
}));

const TopBadge = styled(Box)(({ theme }) => ({
    position: 'absolute',
    top: '10px',
    right: '10px',
    background: 'linear-gradient(135deg, #0a0505ff 0%, #1e1815ff 100%)',
    color: '#327f4cff',
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '10px',
    fontWeight: 700,
    textTransform: 'uppercase',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    boxShadow: '0 4px 8px rgba(255, 107, 107, 0.4)',
    zIndex: 2,
}));

const PriceBadge = styled(Box)(({ theme }) => ({
    position: 'absolute',
    bottom: '10px',
    left: '10px',
    color: '#fff',
    fontSize: '16px',
    fontWeight: 700,
    zIndex: 2,
    textShadow: '0 2px 4px rgba(0,0,0,0.5)',
}));

const InfoBox = styled(Box)(({ theme }) => ({
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    flexGrow: 1,
}));

const Title = styled(Typography)(({ theme }) => ({
    fontSize: '16px',
    fontWeight: 700,
    color: '#1A2027',
    marginBottom: '4px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    cursor: 'pointer',
    transition: 'color 0.2s',
    '&:hover': {
        color: '#120404ff',
    }
}));

const Address = styled(Typography)(({ theme }) => ({
    fontSize: '13px',
    color: '#111214ff',
    marginBottom: '12px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
}));

const OptionsRow = styled(Stack)(({ theme }) => ({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '12px',
    '& .option': {
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        fontSize: '12px',
        color: '#5E6C79',
        fontWeight: 500,
        backgroundColor: '#F4F6F8',
        padding: '4px 8px',
        borderRadius: '6px',
    },
    '& svg': {
        fontSize: '16px',
        color: '#0e7594ff',
    }
}));

interface PropertyCardType {
    property: Property;
    likePropertyHandler?: any;
    myFavorites?: boolean;
    recentlyVisited?: boolean;
}

const PropertyCard = (props: PropertyCardType) => {
    const { property, likePropertyHandler, myFavorites, recentlyVisited } = props;
    const device = useDeviceDetect();
    const user = useReactiveVar(userVar);
    const imagePath: string = property?.propertyImages?.[0]
        ? `${REACT_APP_API_URL}/${property?.propertyImages[0]}`
        : '/img/banner/header1.svg';

    if (device === 'mobile') {
        return <div>MOBILE PROPERTY CARD</div>;
    } else {
        return (
            <CardWrapper>
                {/* --- IMAGE SECTION --- */}
                <Link href={`/property/detail?id=${property?._id}`}>
                    <ImageBox>
                        <img src={imagePath} alt="" className="card-img" />
                        
                        {property && property?.propertyRank >= topPropertyRank && (
                            <TopBadge>
                                <img src="/img/icons/electricity.svg" alt="" style={{ width: 10 }} />
                                <span>TOP</span>
                            </TopBadge>
                        )}

                        <PriceBadge>
                            ${formatterStr(property?.propertyPrice)}
                        </PriceBadge>
                    </ImageBox>
                </Link>

                {/* --- INFO SECTION --- */}
                <InfoBox>
                    <Box>
                        <Link href={`/property/detail?id=${property?._id}`}>
                            <Title>{property.propertyTitle}</Title>
                        </Link>
                        <Address>
                            {property.propertyAddress}, {property.propertyLocation}
                        </Address>

                        {/* Travel Options */}
                        <OptionsRow>
                            <div className="option">
                                <GroupsIcon /> {property.propertyGroupSize}
                            </div>
                            <div className="option">
                                <TerrainIcon /> {property.propertyDifficulty}
                            </div>
                            <div className="option">
                                <PermIdentityIcon /> {property.propertyMinAge}+
                            </div>
                        </OptionsRow>
                    </Box>

                    <Divider sx={{ my: 1, borderColor: '#f0f0f0' }} />

                    {/* --- FOOTER SECTION --- */}
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        {/* Type Label (Sale/Rent o'rniga Tour Type) */}
                        <Typography 
                            sx={{ 
                                fontSize: '12px', 
                                fontWeight: 600, 
                                color: '#fff', 
                                bgcolor: '#1b554fff', 
                                px: 1, 
                                py: 0.2, 
                                borderRadius: '4px' 
                            }}
                        >
                            {property.propertyType}
                        </Typography>

                        {!recentlyVisited && (
                            <Stack direction="row" spacing={1} alignItems="center">
                                <Stack direction="row" spacing={0.5} alignItems="center" sx={{ color: '#999' }}>
                                    <RemoveRedEyeIcon style={{ fontSize: 16 }} />
                                    <Typography variant="caption" fontWeight={500}>
                                        {property?.propertyViews}
                                    </Typography>
                                </Stack>

                                <Stack direction="row" spacing={0.5} alignItems="center">
                                    <IconButton
                                        size="small"
                                        onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                                            e.stopPropagation();
                                            likePropertyHandler(user, property?._id);
                                        }}
                                    >
                                        {myFavorites ? (
                                            <FavoriteIcon style={{ color: '#308c1dff' }} fontSize="small" />
                                        ) : property?.meLiked && property?.meLiked[0]?.myFavorite ? (
                                            <FavoriteIcon style={{ color: '#FF6B6B' }} fontSize="small" />
                                        ) : (
                                            <FavoriteIcon style={{ color: '#ccc' }} fontSize="small" />
                                        )}
                                    </IconButton>
                                    <Typography variant="caption" fontWeight={500} color="text.secondary">
                                        {property?.propertyLikes}
                                    </Typography>
                                </Stack>
                            </Stack>
                        )}
                    </Stack>
                </InfoBox>
            </CardWrapper>
        );
    }
};

export default PropertyCard;