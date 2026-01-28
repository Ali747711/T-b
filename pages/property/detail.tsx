"use client"
import React, { ChangeEvent, useEffect, useState } from 'react';
import { Box, Button, CircularProgress, Stack, Typography, Grid, Divider, Avatar, IconButton, Rating, LinearProgress } from '@mui/material';
import { styled } from '@mui/material/styles';
import useDeviceDetect from '../../libs/hooks/useDeviceDetect';
import withLayoutFull from '../../libs/components/layout/LayoutFull';
import { NextPage } from 'next';
import Review from '../../libs/components/property/Review';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import StarIcon from '@mui/icons-material/Star';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import GroupsIcon from '@mui/icons-material/Groups';
import TerrainIcon from '@mui/icons-material/Terrain';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import RefreshIcon from '@mui/icons-material/Refresh';

import PropertyBigCard from '../../libs/components/common/PropertyBigCard';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useMutation, useQuery, useReactiveVar } from '@apollo/client';
import { useRouter } from 'next/router';
import { Property } from '../../libs/types/property/property';
import { formatterStr } from '../../libs/utils';
import { REACT_APP_API_URL } from '../../libs/config';
import { userVar } from '../../apollo/store';
import { CommentInput, CommentsInquiry } from '../../libs/types/comment/comment.input';
import { Comment } from '../../libs/types/comment/comment';
import { CommentGroup } from '../../libs/enums/comment.enum';
import { Pagination as MuiPagination } from '@mui/material';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { GET_COMMENTS, GET_PROPERTIES, GET_PROPERTY } from '../../apollo/user/query';
import { T } from '../../libs/types/common';
import { Direction, Message } from '../../libs/enums/common.enum';
import { CREATE_COMMENT, LIKE_TARGET_PROPERTY } from '../../apollo/user/mutation';
import { sweetErrorHandling, sweetMixinErrorAlert, sweetTopSmallSuccessAlert } from '../../libs/sweetAlert';
import BookingCard from '../../libs/components/property/BookingCard';

// --- STYLED COMPONENTS (Custom Colors) ---

const colors = {
    primary: '#1CA8CB', // Turmet Theme
    secondary: '#113D48', // Turmet Dark
    text: '#212B36',
    gray: '#637381',
    bg: '#F4F7F9'
};

const DetailWrapper = styled(Box)(({ theme }) => ({
    backgroundColor: colors.bg,
    minHeight: '100vh',
    paddingBottom: '80px',
}));

const HeroImage = styled(Box)(({ theme }) => ({
    width: '100%',
    height: '550px',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
    borderRadius: '0 0 40px 40px',
    overflow: 'hidden',
    marginBottom: '40px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    [theme.breakpoints.down('sm')]: {
        height: '350px',
    }
}));

const ContentContainer = styled(Box)(({ theme }) => ({
    maxWidth: '1300px',
    margin: '0 auto',
    padding: '0 20px',
}));

const CardBox = styled(Box)(({ theme }) => ({
    backgroundColor: '#fff',
    borderRadius: '20px',
    padding: '35px',
    boxShadow: '0 4px 15px rgba(17, 61, 72, 0.05)',
    marginBottom: '30px',
    border: '1px solid #E1E8ED',
}));

const IconText = styled(Stack)(({ theme }) => ({
    flexDirection: 'row',
    alignItems: 'center',
    gap: '12px',
    color: colors.gray,
    '& svg': { color: colors.primary },
    '& span': { fontWeight: 600, color: colors.secondary, fontSize: '15px' }
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
    fontSize: '22px',
    fontWeight: 800,
    color: colors.secondary,
    marginBottom: '25px',
    position: 'relative',
    '&::after': {
        content: '""',
        display: 'block',
        width: '40px',
        height: '4px',
        backgroundColor: colors.primary,
        marginTop: '8px',
        borderRadius: '2px'
    }
}));

const Tag = styled(Box)(({ theme }) => ({
    backgroundColor: colors.primary,
    color: '#fff',
    padding: '6px 16px',
    borderRadius: '100px',
    fontSize: '12px',
    fontWeight: 800,
    textTransform: 'uppercase',
    display: 'inline-block',
    marginRight: '12px',
    letterSpacing: '0.5px'
}));

// --- REVIEW STATS STYLED COMPONENTS ---
const ReviewStatsCard = styled(Box)(({ theme }) => ({
    display: 'flex',
    gap: '40px',
    alignItems: 'center',
    backgroundColor: '#15689874', // Xira gray background
    padding: '30px',
    borderRadius: '20px',
    border: '1px solid #E1E8ED',
    [theme.breakpoints.down('md')]: {
        flexDirection: 'column',
        gap: '25px',
    }
}));

const ReviewWrapper = styled(Box)(({ theme }) => ({
    padding: '24px 0',
    borderBottom: '1px solid #E1E8ED',
    '&:last-child': { borderBottom: 'none' },
    display: 'flex',
    gap: '16px',
}));

const ReviewAvatar = styled(Avatar)({
    width: '48px',
    height: '48px',
    borderRadius: '50%',
});

const ReviewContent = styled(Box)({
    flex: 1,
    '& .name': { fontWeight: 700, color: '#113D48', fontSize: '16px' },
    '& .date': { fontSize: '12px', color: '#637381', marginBottom: '8px' },
    '& .comment': { color: '#212B36', lineHeight: 1.6, fontSize: '14px' },
});

const TotalScoreBox = styled(Box)({
    textAlign: 'center',
    padding: '25px',
    backgroundColor: '#137097ff', // Markaziy quti oq bo'lib ajralib turishi uchun
    borderRadius: '15px',
    minWidth: '200px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
    '& h2': {
        fontSize: '56px',
        fontWeight: 600,
        color: "#fff",
        margin: 0
    }
});

const RatingItem = styled(Stack)({
    flexDirection: 'row',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '12px',
    width: '100%',
    '& .label': {
        minWidth: '90px',
        fontSize: '14px',
        fontWeight: 700,
        color: '#0e0d0dff'
    }
});

const StyledProgress = styled(LinearProgress)({
    flex: 1,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E1E8ED',
    '& .MuiLinearProgress-bar': {
        backgroundColor: colors.primary,
        borderRadius: 5,
    }
});

export const getStaticProps = async ({ locale }: any) => ({
    props: {
        ...(await serverSideTranslations(locale, ['common'])),
    },
});

const PropertyDetail: NextPage = ({ initialComment, ...props }: any) => {
    const device = useDeviceDetect();
    const router = useRouter();
    const user = useReactiveVar(userVar);
    const [propertyId, setPropertyId] = useState<string | null>(null);
    const [property, setProperty] = useState<Property | null>(null);
    const [slideImage, setSlideImage] = useState<string>('');
    const [destinationProperties, setDestinationProperties] = useState<Property[]>([]);
    const [commentInquiry, setCommentInquiry] = useState<CommentsInquiry>(initialComment);
    const [propertyComments, setPropertyComments] = useState<Comment[]>([]);
    const [commentTotal, setCommentTotal] = useState<number>(0);
    const [insertCommentData, setInsertCommentData] = useState<CommentInput>({
        commentGroup: CommentGroup.PROPERTY,
        commentContent: '',
        commentRefId: '',
    });

    const [likeTargetProperty] = useMutation(LIKE_TARGET_PROPERTY);
    const [createComment] = useMutation(CREATE_COMMENT);

    const {
        loading: getPropertyLoading,
        refetch: getPropertyRefetch,
    } = useQuery(GET_PROPERTY, {
        fetchPolicy: 'network-only',
        variables: { input: propertyId },
        skip: !propertyId,
        onCompleted: (data: T) => {
            if (data?.getProperty) setProperty(data?.getProperty);
            if (data?.getProperty) setSlideImage(data?.getProperty?.propertyImages[0]);
        },
    });

    const {
        refetch: getPropertiesRefetch,
    } = useQuery(GET_PROPERTIES, {
        fetchPolicy: 'cache-and-network',
        variables: {
            input: {
                page: 1,
                limit: 4,
                sort: 'createdAt',
                direction: Direction.DESC,
                search: {
                    locationList: property?.propertyLocation ? [property?.propertyLocation] : [],
                },
            },
        },
        skip: !propertyId && !property,
        onCompleted: (data: T) => {
            if (data?.getProperties?.list) setDestinationProperties(data?.getProperties?.list);
        },
    });

    const {
        refetch: getCommentsRefetch,
    } = useQuery(GET_COMMENTS, {
        fetchPolicy: 'cache-and-network',
        variables: { input: commentInquiry },
        skip: !commentInquiry.search.commentRefId,
        onCompleted: (data: T) => {
            if (data?.getComments?.list) setPropertyComments(data?.getComments?.list);
            setCommentTotal(data?.getComments?.metaCounter[0]?.total ?? 0);
        },
    });

    useEffect(() => {
        if (router.query.id) {
            setPropertyId(router.query.id as string);
            setCommentInquiry({
                ...commentInquiry,
                search: { commentRefId: router.query.id as string },
            });
            setInsertCommentData({
                ...insertCommentData,
                commentRefId: router.query.id as string,
            });
        }
    }, [router]);

    useEffect(() => {
        if (commentInquiry.search.commentRefId) {
            getCommentsRefetch({ input: commentInquiry });
        }
    }, [commentInquiry]);

    const changeImageHandler = (image: string) => {
        setSlideImage(image);
    };

    const likePropertyHandler = async (user: T, id: string) => {
        try {
            if (!id) return;
            if (!user._id) throw new Error(Message.NOT_AUTHENTICATED);
            await likeTargetProperty({ variables: { input: id } });
            await getPropertyRefetch();
            await sweetTopSmallSuccessAlert('success', 800);
        } catch (err: any) {
            sweetMixinErrorAlert(err.message).then();
        }
    };

    const createCommentHandler = async () => {
        try {
            if (!user._id) throw new Error(Message.NOT_AUTHENTICATED);
            await createComment({ variables: { input: insertCommentData } });
            setInsertCommentData({ ...insertCommentData, commentContent: '' });
            await getCommentsRefetch({ input: commentInquiry });
        } catch (err: any) {
            await sweetErrorHandling(err);
        }
    };

    const stats = [
        { label: 'Services', value: 92 },
        { label: 'Safety', value: 98 },
        { label: 'Guides', value: 95 },
        { label: 'Foods', value: 88 },
        { label: 'Hotels', value: 90 },
        { label: 'Places', value: 96 },
    ];

    if (getPropertyLoading) {
        return (
            <Stack sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100vh' }}>
                <CircularProgress size={'4rem'} sx={{color: colors.primary}} />
            </Stack>
        );
    }

    if (device === 'mobile') return <div>MOBILE DETAIL PAGE</div>;

    return (
        <DetailWrapper>
            <HeroImage style={{ backgroundImage: `url(${slideImage ? `${REACT_APP_API_URL}/${slideImage}` : '/img/property/bigImage.png'})` }}>
                <Stack direction="row" spacing={2} sx={{ position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)', backgroundColor: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', padding: '10px', borderRadius: '15px' }}>
                    {property?.propertyImages.map((img, index) => (
                        <Box
                            key={index}
                            onClick={() => changeImageHandler(img)}
                            sx={{
                                width: 90, height: 65, borderRadius: '10px', cursor: 'pointer',
                                border: slideImage === img ? `3px solid ${colors.primary}` : '2px solid transparent',
                                backgroundImage: `url(${REACT_APP_API_URL}/${img})`,
                                backgroundSize: 'cover', transition: '0.3s',
                                '&:hover': { opacity: 0.8 }
                            }}
                        />
                    ))}
                </Stack>
            </HeroImage>

            <ContentContainer>
                <Grid container spacing={4}>
                    <Grid item xs={12} md={8}>
                        <CardBox>
                            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                <Box>
                                    <Tag>{property?.propertyType}</Tag>
                                    <Typography variant="h3" sx={{ mt: 2, fontWeight: 900, color: colors.secondary }}>{property?.propertyTitle}</Typography>
                                    <Typography variant="body1" sx={{ mt: 1, color: colors.gray }}>{property?.propertyAddress}, {property?.propertyLocation}</Typography>
                                </Box>
                                <Box textAlign="right">
                                    <Typography variant="h3" sx={{ color: colors.primary, fontWeight: 900 }}>
                                        ${formatterStr(property?.propertyPrice)}
                                    </Typography>
                                    <Stack direction="row" spacing={3} sx={{ mt: 2, justifyContent: 'flex-end' }}>
                                        <IconText><RemoveRedEyeIcon /> <span>{property?.propertyViews}</span></IconText>
                                        <IconText>
                                            <IconButton onClick={() => likePropertyHandler(user, property?._id as string)} sx={{ p: 0 }}>
                                                {property?.meLiked?.[0]?.myFavorite ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
                                            </IconButton>
                                            <span>{property?.propertyLikes}</span>
                                        </IconText>
                                    </Stack>
                                </Box>
                            </Stack>
                            <Divider sx={{ my: 4 }} />
                            <Grid container spacing={3}>
                                <Grid item xs={4}><FeatureItem icon={<GroupsIcon />} label="Group Size" val={`${property?.propertyGroupSize} People`} /></Grid>
                                <Grid item xs={4}><FeatureItem icon={<TerrainIcon />} label="Difficulty" val={property?.propertyDifficulty} /></Grid>
                                <Grid item xs={4}><FeatureItem icon={<PermIdentityIcon />} label="Min Age" val={`${property?.propertyMinAge} Years`} /></Grid>
                            </Grid>
                        </CardBox>

                        <CardBox>
                            <SectionTitle>About This Tour</SectionTitle>
                            <Typography variant="body1" sx={{ lineHeight: 2, color: colors.text }}>{property?.propertyDesc}</Typography>
                        </CardBox>

                        <Grid container spacing={3}>
                            <Grid item xs={12} md={6}>
                                <CardBox sx={{ height: '100%', borderColor: '#D1FAE5', backgroundColor: '#519bbe84' }}>
                                    <Typography variant="h6" fontWeight={800} color="#065F46" mb={2}>Included</Typography>
                                    <Stack spacing={1.5}>
                                        {property?.propertyIncludes?.split(',').map((item, i) => (
                                            <Stack key={i} direction="row" spacing={1.5} alignItems="center">
                                                <CheckCircleIcon sx={{ color: '#10B981', fontSize: '20px' }} />
                                                <Typography variant="body2" fontWeight={600} color="#065F46">{item}</Typography>
                                            </Stack>
                                        ))}
                                    </Stack>
                                </CardBox>
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <CardBox sx={{ height: '100%', borderColor: '#FEE2E2', backgroundColor: '#519bbe84' }}>
                                    <Typography variant="h6" fontWeight={800} color="#3093d0ff" mb={2}>Excluded</Typography>
                                    <Stack spacing={1.5}>
                                        {property?.propertyExclude?.split(',').map((item, i) => (
                                            <Stack key={i} direction="row" spacing={1.5} alignItems="center">
                                                <CancelIcon sx={{ color: '#1d6b95ff', fontSize: '20px' }} />
                                                <Typography variant="body2" fontWeight={600} color="#175d86ff">{item}</Typography>
                                            </Stack>
                                        ))}
                                    </Stack>
                                </CardBox>
                            </Grid>
                        </Grid>

                        <CardBox>
                            <SectionTitle>Tour Plan</SectionTitle>
                            <Typography variant="body1" sx={{ whiteSpace: 'pre-line', lineHeight: 2, color: colors.text }}>{property?.propertyItinerary}</Typography>
                        </CardBox>

                        <CardBox>
                            <SectionTitle>Location in Map</SectionTitle>
                            <Box sx={{ mt: 3, borderRadius: '15px', overflow: 'hidden', height: '400px', border: '1px solid #E1E8ED' }}>
                                <iframe
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    loading="lazy"
                                    allowFullScreen
                                    referrerPolicy="no-referrer-when-downgrade"
                                    src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${property?.propertyAddress},${property?.propertyLocation}`}
                                ></iframe>
                            </Box>
                            <Stack direction="row" alignItems="center" spacing={1} mt={2}>
                                <LocationOnIcon sx={{ color: colors.primary }} />
                                <Typography variant="body1" fontWeight={600} color={colors.secondary}>
                                    {property?.propertyAddress}, {property?.propertyLocation}
                                </Typography>
                            </Stack>
                        </CardBox>

                        {/* --- NEW INTEGRATION: CUSTOMER REVIEWS STATS --- */}
                     

<CardBox>
    <SectionTitle>Customer Reviews</SectionTitle>
    <ReviewStatsCard>
        <TotalScoreBox>
            <Typography variant="overline" color="#0e0d0dff" fontWeight={700}>
                Average Rating
            </Typography>
            <h2>4.9</h2>
            <Rating 
                value={4.9} 
                precision={0.1} 
                readOnly 
                emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
                sx={{ 
                    color: '#e9cd14ff', // Gold rang (oltin)
                    my: 1 
                }}
            />
            <Typography variant="body2" color="#0e0d0dff">
                {commentTotal}+ Reviews
            </Typography>
        </TotalScoreBox>

        <Box sx={{ flex: 1, width: '100%' }}>
            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    {stats.slice(0, 3).map((item) => (
                        <RatingItem key={item.label}>
                            <span className="label">{item.label}</span>
                            <StyledProgress variant="determinate" value={item.value} />
                            <Typography variant="caption" fontWeight={800} color={colors.secondary}>
                                {item.value}%
                            </Typography>
                        </RatingItem>
                    ))}
                </Grid>
                <Grid item xs={12} md={6}>
                    {stats.slice(3, 6).map((item) => (
                        <RatingItem key={item.label}>
                            <span className="label">{item.label}</span>
                            <StyledProgress variant="determinate" value={item.value} />
                            <Typography variant="caption" fontWeight={800} color={colors.secondary}>
                                {item.value}%
                            </Typography>
                        </RatingItem>
                    ))}
                </Grid>
            </Grid>
        </Box>
    </ReviewStatsCard>
</CardBox>

                       <CardBox>
    <SectionTitle>Reviews ({commentTotal})</SectionTitle>
    <Stack spacing={0}>
        {propertyComments?.length > 0 ? (
            propertyComments.map((comment: Comment) => (
                <ReviewWrapper key={comment?._id}>
                    {/* Sharh qoldirgan odamning surati */}
                    <ReviewAvatar 
                        src={comment?.memberData?.memberImage 
                            ? `${REACT_APP_API_URL}/${comment.memberData.memberImage}` 
                            : '/img/profile/defaultUser.svg'} 
                    />
                    
                    <ReviewContent>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography className="name">
                                {comment?.memberData?.memberNick || "Guest"}
                            </Typography>
                            {/* Agar rating tizimi bo'lsa yulduzchalar qo'shish mumkin */}
                        </Stack>
                        
                        <Typography className="date">
                            {new Date(comment.createdAt).toLocaleDateString('en-GB', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                            })}
                        </Typography>
                        
                        <Typography className="comment">
                            {comment.commentContent}
                        </Typography>
                    </ReviewContent>
                </ReviewWrapper>
            ))
        ) : (
            <Typography sx={{ py: 3, textAlign: 'center', color: '#637381' }}>
                No reviews yet. Be the first to share your experience!
            </Typography>
        )}
    </Stack>

    {/* Pagination */}
    {commentTotal > commentInquiry.limit && (
        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
            <MuiPagination 
                count={Math.ceil(commentTotal / commentInquiry.limit)} 
                onChange={(e, v) => setCommentInquiry({ ...commentInquiry, page: v })} 
                color="primary" 
                sx={{ '& .Mui-selected': { bgcolor: `${colors.primary} !important` } }} 
            />
        </Box>
    )}

    {/* Sharh qoldirish formasi */}
    <Box sx={{ mt: 6, p: 3, bgcolor: '#F4F7F9', borderRadius: '20px' }}>
        <Typography variant="h6" fontWeight={800} mb={2} color={colors.secondary}>
            Write a Review
        </Typography>
        <textarea
            style={{ 
                width: '100%', 
                padding: '16px', 
                borderRadius: '12px', 
                border: '1px solid #E1E8ED', 
                minHeight: '120px', 
                outline: 'none', 
                fontFamily: 'inherit',
                fontSize: '14px',
                resize: 'vertical'
            }}
            placeholder="Share your thoughts about the tour..."
            onChange={(e) => setInsertCommentData({ ...insertCommentData, commentContent: e.target.value })}
            value={insertCommentData.commentContent}
        />
        <Button 
            variant="contained" 
            sx={{ 
                mt: 2, 
                bgcolor: colors.primary, 
                borderRadius: '100px', 
                px: 6, 
                py: 1.2,
                fontWeight: 700,
                textTransform: 'none',
                '&:hover': { bgcolor: colors.secondary }
            }} 
            onClick={createCommentHandler} 
            disabled={!insertCommentData.commentContent}
        >
            Post Review
        </Button>
    </Box>
</CardBox>
                    </Grid>

                    <Grid item xs={12} md={4}>
                        <Box sx={{ position: 'sticky', top: '100px' }}>
                            {property && <BookingCard property={property} />}
                            <CardBox sx={{ mt: 3, textAlign: 'center' }}>
                                <Avatar src={property?.memberData?.memberImage ? `${REACT_APP_API_URL}/${property?.memberData?.memberImage}` : '/img/profile/defaultUser.svg'} sx={{ width: 100, height: 100, border: `4px solid ${colors.primary}`, mx: 'auto', mb: 2 }} />
                                <Typography variant="h6" fontWeight={800}>{property?.memberData?.memberNick}</Typography>
                                <Typography variant="body2" color={colors.gray} mb={3}>Travel Expert & Guide</Typography>
                                <Stack spacing={2}>
                                    <Button variant="outlined" fullWidth sx={{ borderRadius: '100px', borderColor: colors.primary, color: colors.primary, fontWeight: 700 }}>{property?.memberData?.memberPhone}</Button>
                                    <Button variant="contained" fullWidth sx={{ borderRadius: '100px', bgcolor: colors.secondary, fontWeight: 700 }}>Contact Agent</Button>
                                </Stack>
                            </CardBox>
                        </Box>
                    </Grid>
                </Grid>

                {destinationProperties.length > 0 && (
                    <Box sx={{ mt: 8 }}>
                        <SectionTitle>Similar Adventures</SectionTitle>
                        <Swiper slidesPerView={device === 'mobile' ? 1 : 3} spaceBetween={30} pagination={{ clickable: true }} modules={[Autoplay, Navigation, Pagination]}>
                            {destinationProperties.map((prop) => (
                                <SwiperSlide key={prop._id}><PropertyBigCard property={prop} likePropertyHandler={likePropertyHandler} /></SwiperSlide>
                            ))}
                        </Swiper>
                    </Box>
                )}
            </ContentContainer>
        </DetailWrapper>
    );
};

const FeatureItem = ({ icon, label, val }: { icon: any, label: string, val: any }) => (
    <IconText>
        <Box sx={{ p: 1.5, bgcolor: '#F0F7F9', borderRadius: '12px' }}>{icon}</Box>
        <Box>
            <Typography variant="caption" sx={{ color: '#637381', display: 'block', fontWeight: 600 }}>{label}</Typography>
            <Typography variant="body1" fontWeight={800} color="#113D48">{val}</Typography>
        </Box>
    </IconText>
);

PropertyDetail.defaultProps = {
    initialComment: { page: 1, limit: 5, sort: 'createdAt', direction: 'DESC', search: { commentRefId: '' } },
};

export default withLayoutFull(PropertyDetail);