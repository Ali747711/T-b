import React from 'react';
import { Stack, Box, Divider, Typography, IconButton } from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import FavoriteIcon from '@mui/icons-material/Favorite';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import GroupsIcon from '@mui/icons-material/Groups';
import TerrainIcon from '@mui/icons-material/Terrain';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import { Property } from '../../types/property/property';
import { REACT_APP_API_URL } from '../../config';
import { useRouter } from 'next/router';
import { useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import { formatterStr } from '../../utils';

// --- STYLED COMPONENTS ---

const CardWrapper = styled(Stack)(({ theme }) => ({
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    border: '1px solid #f0f0f0',
    height: '100%',
    position: 'relative',
    '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
        '& .card-img': {
            transform: 'scale(1.05)',
        },
    },
}));

const ImageBox = styled(Box)(({ theme }) => ({
    width: '100%',
    height: '240px',
    overflow: 'hidden',
    position: 'relative',
    '& .card-img': {
        width: '100%',
        height: '100%',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transition: 'transform 0.5s ease',
    },
    '&::after': {
        content: '""',
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '50%',
        background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)',
    }
}));

const PriceBadge = styled(Box)(({ theme }) => ({
    position: 'absolute',
    bottom: '15px',
    left: '15px',
    color: '#fff',
    fontSize: '20px',
    fontWeight: 800,
    zIndex: 2,
    textShadow: '0 2px 4px rgba(0,0,0,0.3)',
}));

const InfoBox = styled(Box)(({ theme }) => ({
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
}));

const Title = styled(Typography)(({ theme }) => ({
    fontSize: '18px',
    fontWeight: 700,
    color: '#1A2027',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    lineHeight: 1.2,
    transition: 'color 0.2s',
    '&:hover': {
        color: '#FF6B6B',
    }
}));

const Address = styled(Typography)(({ theme }) => ({
    fontSize: '14px',
    color: '#7E8B99',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
}));

const OptionsRow = styled(Stack)(({ theme }) => ({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: '10px',
    '& .option': {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '13px',
        color: '#5E6C79',
        fontWeight: 500,
        backgroundColor: '#F4F6F8',
        padding: '6px 12px',
        borderRadius: '8px',
    },
    '& svg': {
        fontSize: '18px',
        color: '#FF6B6B',
    }
}));

interface TopPropertyCardProps {
    property: Property;
    likePropertyHandler: any;
}

const TopPropertyCard = (props: TopPropertyCardProps) => {
    const { property, likePropertyHandler } = props;
    const device = useDeviceDetect();
    const router = useRouter();
    const user = useReactiveVar(userVar);

    /** HANDLERS **/
    const pushDetailHandler = async (propertyId: string) => {
        await router.push({ pathname: '/property/detail', query: { id: propertyId } });
    };

    if (device === 'mobile') {
        return (
             <CardWrapper onClick={() => pushDetailHandler(property._id)} sx={{ minWidth: '300px' }}>
                <ImageBox>
                    <Box
                        className="card-img"
                        style={{ backgroundImage: `url(${REACT_APP_API_URL}/${property?.propertyImages?.[0]})` }}
                    />
                    <PriceBadge>${formatterStr(property?.propertyPrice)}</PriceBadge>
                </ImageBox>
                <InfoBox>
                    <Title>{property?.propertyTitle}</Title>
                    <Address>{property?.propertyAddress}</Address>
                    <OptionsRow>
                        <div className="option">
                            <GroupsIcon /> {property?.propertyGroupSize}
                        </div>
                        <div className="option">
                            <TerrainIcon /> {property?.propertyDifficulty}
                        </div>
                        <div className="option">
                            <PermIdentityIcon /> {property?.propertyMinAge}+
                        </div>
                    </OptionsRow>
                </InfoBox>
             </CardWrapper>
        );
    }

    return (
        <CardWrapper onClick={() => pushDetailHandler(property._id)}>
            
            {/* Image Section */}
            <ImageBox>
                <Box
                    className="card-img"
                    style={{ backgroundImage: `url(${REACT_APP_API_URL}/${property?.propertyImages?.[0]})` }}
                />
                <PriceBadge>${formatterStr(property?.propertyPrice)}</PriceBadge>
            </ImageBox>

            {/* Info Section */}
            <InfoBox>
                <Box>
                    <Title>{property?.propertyTitle}</Title>
                    <Address>{property?.propertyAddress}</Address>
                </Box>

                {/* Options: Group, Difficulty, Age */}
                <OptionsRow>
                    <div className="option">
                        <GroupsIcon />
                        <span>{property?.propertyGroupSize}</span>
                    </div>
                    <div className="option">
                        <TerrainIcon />
                        <span>{property?.propertyDifficulty}</span>
                    </div>
                    <div className="option">
                        <PermIdentityIcon />
                        <span>{property?.propertyMinAge}+</span>
                    </div>
                </OptionsRow>

                <Divider sx={{ my: 1, borderColor: '#f0f0f0' }} />

                {/* Footer: Views & Likes */}
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={0.5} alignItems="center" sx={{ color: '#999' }}>
                        <RemoveRedEyeIcon style={{ fontSize: 18 }} />
                        <Typography variant="body2" fontWeight={500}>
                            {property?.propertyViews}
                        </Typography>
                    </Stack>

                    <Stack direction="row" spacing={0.5} alignItems="center">
                        <IconButton
                            size="small"
                            onClick={(e: React.MouseEvent) => {
                                e.stopPropagation();
                                likePropertyHandler(user, property?._id);
                            }}
                        >
                            {property?.meLiked && property?.meLiked[0]?.myFavorite ? (
                                <FavoriteIcon style={{ color: '#FF6B6B' }} />
                            ) : (
                                <FavoriteIcon style={{ color: '#ccc' }} />
                            )}
                        </IconButton>
                        <Typography variant="body2" fontWeight={500} color="text.secondary">
                            {property?.propertyLikes}
                        </Typography>
                    </Stack>
                </Stack>
            </InfoBox>
        </CardWrapper>
    );
};

export default TopPropertyCard;