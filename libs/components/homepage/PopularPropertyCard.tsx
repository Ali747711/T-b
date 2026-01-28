import React from 'react';
import { Stack, Box, Divider, Typography, IconButton } from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import { Property } from '../../types/property/property';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import GroupsIcon from '@mui/icons-material/Groups';
import TerrainIcon from '@mui/icons-material/Terrain';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import { REACT_APP_API_URL, topPropertyRank } from '../../config';
import { useRouter } from 'next/router';
import { formatterStr } from '../../utils';

// --- STYLED COMPONENTS ---

const CardWrapper = styled(Stack)(({ theme }) => ({
    backgroundColor: '#fff',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 10px 20px rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    border: '1px solid #f0f0f0',
    height: '100%', // Balandlikni to'ldirish uchun
    '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0 15px 30px rgba(0,0,0,0.1)',
        '& .card-img': {
            transform: 'scale(1.05)',
        }
    }
}));

const ImageBox = styled(Box)(({ theme }) => ({
    width: '100%',
    height: '220px', // Biroz kichikroq ixcham rasm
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

const StatusBadge = styled(Box)(({ theme }) => ({
    position: 'absolute',
    top: '12px',
    right: '12px',
    background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
    color: '#fff',
    padding: '4px 10px',
    borderRadius: '8px',
    fontSize: '11px',
    fontWeight: 700,
    textTransform: 'uppercase',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    boxShadow: '0 4px 10px rgba(255, 107, 107, 0.4)',
    zIndex: 2,
}));

const PriceBadge = styled(Box)(({ theme }) => ({
    position: 'absolute',
    bottom: '12px',
    left: '12px',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: '6px 12px',
    borderRadius: '10px',
    fontSize: '15px',
    fontWeight: 700,
    color: '#1A2027',
    zIndex: 2,
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
}));

const InfoBox = styled(Box)(({ theme }) => ({
    padding: '18px',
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
    lineHeight: 1.4,
}));

const Address = styled(Typography)(({ theme }) => ({
    fontSize: '13px',
    color: '#7E8B99',
    marginBottom: '15px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
}));

const OptionsRow = styled(Stack)(({ theme }) => ({
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: '15px',
    '& .option': {
        display: 'flex',
        alignItems: 'center',
        gap: '5px',
        fontSize: '12px',
        color: '#5E6C79',
        fontWeight: 500,
        backgroundColor: '#F4F6F8',
        padding: '6px 8px',
        borderRadius: '6px',
    },
    '& svg': {
        fontSize: '16px',
        color: '#FF6B6B',
    }
}));

interface PopularPropertyCardProps {
    property: Property;
}

const PopularPropertyCard = (props: PopularPropertyCardProps) => {
    const { property } = props;
    const device = useDeviceDetect();
    const router = useRouter();

    /** HANDLERS **/
    const pushDetailHandler = async (propertyId: string) => {
        await router.push({ pathname: '/property/detail', query: { id: propertyId } });
    };

    if (device === 'mobile') {
        return (
             <CardWrapper onClick={() => pushDetailHandler(property._id)} sx={{ minWidth: '280px' }}>
                <ImageBox>
                    <Box
                        className="card-img"
                        style={{ backgroundImage: `url(${REACT_APP_API_URL}/${property?.propertyImages?.[0]})` }}
                    />
                    {property?.propertyRank >= topPropertyRank && (
                        <StatusBadge>
                            <img src="/img/icons/electricity.svg" alt="" style={{ width: 10 }} />
                            <span>TOP</span>
                        </StatusBadge>
                    )}
                    <PriceBadge>${formatterStr(property.propertyPrice)}</PriceBadge>
                </ImageBox>
                <InfoBox>
                    <Title>{property.propertyTitle}</Title>
                    <Address>{property.propertyAddress}</Address>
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
                
                {/* Top Badge */}
                {property && property?.propertyRank >= topPropertyRank && (
                    <StatusBadge>
                        <img src="/img/icons/electricity.svg" alt="" style={{ width: 10 }} />
                        <span>TOP</span>
                    </StatusBadge>
                )}

                {/* Price Badge */}
                <PriceBadge>
                    ${formatterStr(property.propertyPrice)}
                </PriceBadge>
            </ImageBox>

            {/* Info Section */}
            <InfoBox>
                <Box>
                    <Title>{property.propertyTitle}</Title>
                    <Address>{property.propertyAddress}</Address>
                </Box>

                {/* Options: Group, Difficulty, Age */}
                <OptionsRow>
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
                        <span>{property?.propertyMinAge}+</span>
                    </div>
                </OptionsRow>

                <Divider sx={{ my: 1.5, borderColor: '#f0f0f0' }} />

                {/* Footer: Views */}
                <Stack direction="row" justifyContent="flex-end" alignItems="center">
                    <Stack direction="row" spacing={0.5} alignItems="center" sx={{ color: '#999' }}>
                        <RemoveRedEyeIcon style={{ fontSize: 16 }} />
                        <Typography variant="caption" fontWeight={500}>
                            {property?.propertyViews}
                        </Typography>
                    </Stack>
                </Stack>
            </InfoBox>
        </CardWrapper>
    );
};

export default PopularPropertyCard;