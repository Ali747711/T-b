import React from 'react';
import { Stack, Box, Divider, Typography, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import FavoriteIcon from '@mui/icons-material/Favorite';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import GroupsIcon from '@mui/icons-material/Groups';
import TerrainIcon from '@mui/icons-material/Terrain';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import { Property } from '../../types/property/property';
import { REACT_APP_API_URL, topPropertyRank } from '../../config';
import { formatterStr } from '../../utils';
import { useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import { useRouter } from 'next/router';

// --- STYLED COMPONENTS ---

const CardWrapper = styled(Stack)(({ theme }) => ({
    backgroundColor: '#fff',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    border: '1px solid #f0f0f0',
    '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
        '& .card-img': {
            transform: 'scale(1.05)',
        }
    }
}));

const ImageBox = styled(Box)(({ theme }) => ({
    width: '100%',
    height: '280px',
    overflow: 'hidden',
    position: 'relative',
    '& .card-img': {
        width: '100%',
        height: '100%',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transition: 'transform 0.5s ease',
    }
}));

const TopBadge = styled(Box)(({ theme }) => ({
    position: 'absolute',
    top: '15px',
    left: '15px',
    background: 'linear-gradient(45deg, #FF6B6B 30%, #FF8E53 90%)',
    color: '#fff',
    padding: '5px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 700,
    textTransform: 'uppercase',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    zIndex: 2,
    boxShadow: '0 4px 10px rgba(255, 107, 107, 0.4)',
}));

const PriceBadge = styled(Box)(({ theme }) => ({
    position: 'absolute',
    bottom: '15px',
    left: '15px',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(5px)',
    padding: '8px 16px',
    borderRadius: '12px',
    fontSize: '18px',
    fontWeight: 800,
    color: '#1A2027',
    zIndex: 2,
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
}));

const InfoBox = styled(Box)(({ theme }) => ({
    padding: '20px',
}));

const Title = styled(Typography)(({ theme }) => ({
    fontSize: '18px',
    fontWeight: 700,
    color: '#1A2027',
    marginBottom: '5px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
}));

const Address = styled(Typography)(({ theme }) => ({
    fontSize: '14px',
    color: '#7E8B99',
    marginBottom: '15px',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
}));

const OptionBox = styled(Stack)(({ theme }) => ({
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: '15px',
    '& .option': {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '13px',
        color: '#5E6C79',
        fontWeight: 500,
        backgroundColor: '#F4F6F8',
        padding: '6px 10px',
        borderRadius: '8px',
    },
    '& svg': {
        fontSize: '18px',
        color: '#FF6B6B',
    }
}));

interface PropertyBigCardProps {
    property: Property;
    likePropertyHandler?: any;
}

const PropertyBigCard = (props: PropertyBigCardProps) => {
    const { property, likePropertyHandler } = props;
    const device = useDeviceDetect();
    const user = useReactiveVar(userVar);
    const router = useRouter();

    /** HANDLERS **/
    const goPropertyDetatilPage = (propertyId: string) => {
        router.push(`/property/detail?id=${propertyId}`);
    };

    if (device === 'mobile') {
        return <div>MOBILE BIG CARD (Coming Soon)</div>;
    }

    return (
        <CardWrapper onClick={() => goPropertyDetatilPage(property?._id)}>
            
            {/* --- IMAGE SECTION --- */}
            <ImageBox>
                <Box
                    className="card-img"
                    style={{ backgroundImage: `url(${REACT_APP_API_URL}/${property?.propertyImages?.[0]})` }}
                />
                
                {/* Top Badge (Agar Rank yuqori bo'lsa) */}
                {property && property?.propertyRank >= topPropertyRank && (
                    <TopBadge>
                        <img src="/img/icons/electricity.svg" alt="" style={{width: 12}} />
                        <span>TOP CHOICE</span>
                    </TopBadge>
                )}

                {/* Price */}
                <PriceBadge>
                    ${formatterStr(property?.propertyPrice)}
                </PriceBadge>
            </ImageBox>

            {/* --- INFO SECTION --- */}
            <InfoBox>
                <Title>{property?.propertyTitle}</Title>
                <Address>{property?.propertyAddress}</Address>

                {/* Options: Group Size, Difficulty, Min Age */}
                <OptionBox>
                    <div className="option">
                        <GroupsIcon />
                        <span>{property?.propertyGroupSize} people</span>
                    </div>
                    <div className="option">
                        <TerrainIcon />
                        <span>{property?.propertyDifficulty}</span>
                    </div>
                    <div className="option">
                        <PermIdentityIcon />
                        <span>{property?.propertyMinAge}+ age</span>
                    </div>
                </OptionBox>

                <Divider sx={{ my: 2, borderColor: '#f0f0f0' }} />

                {/* Bottom: Views & Likes */}
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={1} alignItems="center">
                        <IconButton size="small" sx={{ color: '#999' }}>
                            <RemoveRedEyeIcon fontSize="small" />
                        </IconButton>
                        <Typography variant="body2" color="text.secondary">
                            {property?.propertyViews}
                        </Typography>
                    </Stack>

                    <Stack direction="row" spacing={1} alignItems="center">
                        <IconButton
                            size="small"
                            // TUZATILDI: (e: any) yoki (e: React.MouseEvent) qo'shildi
                            onClick={(e: React.MouseEvent) => {
                                e.stopPropagation();
                                likePropertyHandler(user, property?._id);
                            }}
                        >
                            {property?.meLiked && property?.meLiked[0]?.myFavorite ? (
                                <FavoriteIcon style={{ color: '#FF6B6B' }} fontSize="small" />
                            ) : (
                                <FavoriteIcon style={{ color: '#ccc' }} fontSize="small" />
                            )}
                        </IconButton>
                        <Typography variant="body2" color="text.secondary">
                            {property?.propertyLikes}
                        </Typography>
                    </Stack>
                </Stack>
            </InfoBox>
        </CardWrapper>
    );
};

export default PropertyBigCard;