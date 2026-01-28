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
    display: 'flex',
    flexDirection: 'column', // Knijny (Vertical) layout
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
    height: '280px', // BALANDROQ QILINDI (Knijny effekt)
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
        height: '40%',
        background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)',
    }
}));

const PriceBadge = styled(Box)(({ theme }) => ({
    position: 'absolute',
    bottom: '15px',
    left: '15px',
    color: '#c50000ff',
    fontSize: '20px', // Narx ham biroz kattalashtirildi
    fontWeight: 800,
    zIndex: 2,
    textShadow: '0 2px 4px rgba(0,0,0,0.5)',
}));

const InfoBox = styled(Box)(({ theme }) => ({
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    flexGrow: 1,
}));

const Title = styled(Typography)(({ theme }) => ({
    fontSize: '18px',
    fontWeight: 700,
    color: '#271f1aff',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    lineHeight: 1.3,
    transition: 'color 0.2s',
    '&:hover': {
        color: '#FF6B6B',
    }
}));

const Description = styled(Typography)(({ theme }) => ({
    fontSize: '14px',
    color: '#ffffffff',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    lineHeight: 1.5,
    minHeight: '42px',
}));

const OptionsRow = styled(Stack)(({ theme }) => ({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
    paddingTop: '15px',
    '& .option': {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '13px', // Yozuvlar sal kattaroq
        color: '#5E6C79',
        fontWeight: 600,
        backgroundColor: '#F4F6F8',
        padding: '8px 12px', // Padding oshirildi
        borderRadius: '8px',
    },
    '& svg': {
        fontSize: '18px', // Iconlar kattalashtirildi
        color: '#FF6B6B',
    }
}));

// Footer Iconlari uchun maxsus stil
const FooterStat = styled(Stack)(({ theme }) => ({
    flexDirection: 'row',
    alignItems: 'center',
    gap: '6px',
    color: '#0763c6ff',
    '& svg': {
        fontSize: '24px', // KATTA ICON (View/Like)
        transition: '0.3s',
    },
    '& .count': {
        fontSize: '15px', // KATTA RAQAM
        fontWeight: 600,
        color: '#555',
    },
    '&:hover svg': {
        color: '#FF6B6B',
    }
}));

interface TrendPropertyCardProps {
    property: Property;
    likePropertyHandler: any;
}

const TrendPropertyCard = (props: TrendPropertyCardProps) => {
    const { property, likePropertyHandler } = props;
    const device = useDeviceDetect();
    const router = useRouter();
    const user = useReactiveVar(userVar);

    const pushDetailHandler = async (propertyId: string) => {
        await router.push({ pathname: '/property/detail', query: { id: propertyId } });
    };

    // Mobile versiya uchun ham xuddi shu "Knijny" strukturani ishlatamiz,
    // faqat widthni o'zgartirish kifoya (TrendProperties da hal qilinadi).
    
    return (
        <CardWrapper onClick={() => pushDetailHandler(property._id)}>
            
            {/* Image Section (Tikka/Portrait) */}
            <ImageBox>
                <Box
                    className="card-img"
                    style={{ backgroundImage: `url(${REACT_APP_API_URL}/${property?.propertyImages?.[0]})` }}
                />
                <PriceBadge>${formatterStr(property?.propertyPrice)}</PriceBadge>
            </ImageBox>

            {/* Info Section */}
            <InfoBox>
                <Title>{property?.propertyTitle}</Title>
                <Description>
                    {property.propertyDesc ?? 'No description available for this tour.'}
                </Description>

                {/* Options Row */}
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

                <Divider sx={{ my: 2, borderColor: '#f0f0f0' }} />

                {/* Footer: KATTA ICONLAR VA RAQAMLAR */}
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    
                    {/* Views */}
                    <FooterStat>
                        <RemoveRedEyeIcon />
                        <span className="count">{property?.propertyViews}</span>
                    </FooterStat>

                    {/* Likes */}
                    <Stack direction="row" alignItems="center">
                        <IconButton
                            size="medium" // Button o'lchami oshirildi
                            onClick={(e: React.MouseEvent) => {
                                e.stopPropagation();
                                likePropertyHandler(user, property?._id);
                            }}
                            sx={{ padding: '4px' }}
                        >
                            {property?.meLiked && property?.meLiked[0]?.myFavorite ? (
                                <FavoriteIcon style={{ color: '#FF6B6B', fontSize: '26px' }} /> // Katta Like
                            ) : (
                                <FavoriteIcon style={{ color: '#ccc', fontSize: '26px' }} /> // Katta Like
                            )}
                        </IconButton>
                        <Typography 
                            className="count" 
                            sx={{ fontSize: '15px', fontWeight: 600, color: '#555', ml: 0.5 }}
                        >
                            {property?.propertyLikes}
                        </Typography>
                    </Stack>
                </Stack>
            </InfoBox>
        </CardWrapper>
    );
};

export default TrendPropertyCard;