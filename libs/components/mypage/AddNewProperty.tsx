import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { Button, Stack, Typography, Box, Grid, IconButton } from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import { PropertyLocation, PropertyType, PropertyDifficulty } from '../../enums/property.enum';
import { REACT_APP_API_URL } from '../../config';
import { PropertyInput } from '../../types/property/property.input';
import axios from 'axios';
import { getJwtToken } from '../../auth';
import { sweetErrorHandling, sweetMixinErrorAlert, sweetMixinSuccessAlert } from '../../sweetAlert';
import { useMutation, useQuery, useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import { GET_PROPERTY } from '../../../apollo/user/query';
import { CREATE_PROPERTY, UPDATE_PROPERTY } from '../../../apollo/user/mutation';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';

// --- STYLED COMPONENTS (PREMIUM & FULL WIDTH) ---

const PageWrapper = styled(Box)(({ theme }) => ({
    width: '100%',
    paddingBottom: '40px',
    // Assuming background color is handled by layout, otherwise add here
}));

const FormCard = styled(Box)(({ theme }) => ({
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '40px',
    // KEY CHANGE: Set width to 100% and maxWidth to standard container size
    width: '100%', 
    maxWidth: '1280px', // Matches standard 1300px container logic
    margin: '0 auto',
    boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.05)',
    border: '1px solid #E0E3E7',
    [theme.breakpoints.down('sm')]: {
        padding: '20px',
    },
}));

const MainTitle = styled(Typography)(({ theme }) => ({
    fontSize: '26px',
    fontWeight: 700,
    color: '#1A2027',
    marginBottom: '8px',
}));

const SubTitle = styled(Typography)(({ theme }) => ({
    fontSize: '15px',
    color: '#637381',
    marginBottom: '30px',
}));

const Label = styled(Typography)(({ theme }) => ({
    fontSize: '14px',
    fontWeight: 600,
    color: '#344054',
    marginBottom: '8px',
    display: 'block',
}));

const StyledInput = styled('input')(({ theme }) => ({
    width: '100%',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid #E0E3E7',
    fontSize: '15px',
    outline: 'none',
    transition: 'all 0.2s',
    color: '#1A2027',
    backgroundColor: '#fff',
    fontFamily: 'inherit',
    '&:focus': {
        borderColor: '#FF6B6B',
        boxShadow: '0 0 0 4px rgba(255, 107, 107, 0.1)',
    },
    '&::placeholder': { color: '#919EAB' }
}));

const StyledSelect = styled('select')(({ theme }) => ({
    width: '100%',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid #E0E3E7',
    fontSize: '15px',
    outline: 'none',
    transition: 'all 0.2s',
    color: '#1A2027',
    backgroundColor: '#fff',
    appearance: 'none',
    backgroundImage: `url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23637381%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 15px top 50%',
    backgroundSize: '10px auto',
    cursor: 'pointer',
    '&:focus': {
        borderColor: '#FF6B6B',
        boxShadow: '0 0 0 4px rgba(255, 107, 107, 0.1)',
    },
}));

const StyledTextarea = styled('textarea')(({ theme }) => ({
    width: '100%',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid #E0E3E7',
    fontSize: '15px',
    outline: 'none',
    transition: 'all 0.2s',
    color: '#1A2027',
    minHeight: '140px',
    resize: 'vertical',
    fontFamily: 'inherit',
    '&:focus': {
        borderColor: '#FF6B6B',
        boxShadow: '0 0 0 4px rgba(255, 107, 107, 0.1)',
    },
}));

const UploadArea = styled(Box)(({ theme }) => ({
    border: '2px dashed #E0E3E7',
    borderRadius: '12px',
    padding: '30px',
    textAlign: 'center',
    backgroundColor: '#FAFAFA',
    cursor: 'pointer',
    transition: 'all 0.3s',
    '&:hover': {
        borderColor: '#FF6B6B',
        backgroundColor: alpha('#FF6B6B', 0.04),
    },
    '& svg': {
        fontSize: '40px',
        color: '#919EAB',
        marginBottom: '10px',
    }
}));

const GradientButton = styled(Button)(({ theme }) => ({
    background: 'linear-gradient(45deg, #FF6B6B 30%, #FF8E53 90%)',
    borderRadius: '10px',
    color: '#fff',
    padding: '12px 36px',
    fontSize: '15px',
    fontWeight: 600,
    textTransform: 'none',
    boxShadow: '0 4px 12px rgba(255, 107, 107, 0.3)',
    '&:hover': {
        background: 'linear-gradient(45deg, #e55a5a 30%, #e57c48 90%)',
        boxShadow: '0 6px 16px rgba(255, 107, 107, 0.5)',
    },
    '&:disabled': {
        background: '#E0E3E7',
        color: '#919EAB',
        boxShadow: 'none',
    }
}));

const AddProperty = ({ initialValues, ...props }: any) => {
    const device = useDeviceDetect();
    const router = useRouter();
    const inputRef = useRef<any>(null);
    
    // STATES
    const [insertPropertyData, setInsertPropertyData] = useState<PropertyInput>({
        ...initialValues,
        propertyDifficulty: 'EASY',
        propertyMinAge: 0,
        propertyGroupSize: 0,
        propertyIncludes: '',
        propertyExclude: '',
        propertyItinerary: '',
    });
    
    const [propertyType, setPropertyType] = useState<PropertyType[]>(Object.values(PropertyType));
    const [propertyLocation, setPropertyLocation] = useState<PropertyLocation[]>(Object.values(PropertyLocation));
    const [propertyDifficulty, setPropertyDifficulty] = useState<PropertyDifficulty[]>(Object.values(PropertyDifficulty));
    
    const token = getJwtToken();
    const user = useReactiveVar(userVar);

    /** APOLLO REQUESTS **/
    const [createProperty] = useMutation(CREATE_PROPERTY);
    const [updateProperty] = useMutation(UPDATE_PROPERTY);

    const {
        loading: getPropertyLoading,
        data: getPropertyData,
    } = useQuery(GET_PROPERTY, {
        fetchPolicy: 'network-only',
        variables: { input: router.query.propertyId },
    });

    /** LIFECYCLES **/
    useEffect(() => {
        if (getPropertyData?.getProperty) {
            const prop = getPropertyData.getProperty;
            setInsertPropertyData({
                ...insertPropertyData,
                propertyTitle: prop.propertyTitle || '',
                propertyPrice: prop.propertyPrice || 0,
                propertyType: prop.propertyType || '',
                propertyLocation: prop.propertyLocation || '',
                propertyAddress: prop.propertyAddress || '',
                propertyDesc: prop.propertyDesc || '',
                propertyImages: prop.propertyImages || [],
                // Basic Fields
                propertyDifficulty: prop.propertyDifficulty || 'EASY',
                propertyMinAge: prop.propertyMinAge || 0,
                propertyGroupSize: prop.propertyGroupSize || 0,
                // New Fields
                propertyIncludes: prop.propertyIncludes || '',
                propertyExclude: prop.propertyExclude || '',
                propertyItinerary: prop.propertyItinerary || '',
            });
        }
    }, [getPropertyLoading, getPropertyData]);

    /** HANDLERS **/
    async function uploadImages() {
        try {
            const formData = new FormData();
            const selectedFiles = inputRef.current.files;

            if (selectedFiles.length == 0) return false;
            if (selectedFiles.length > 5) throw new Error('Cannot upload more than 5 images!');

            formData.append(
                'operations',
                JSON.stringify({
                    query: `mutation ImagesUploader($files: [Upload!]!, $target: String!) { 
                        imagesUploader(files: $files, target: $target)
                  }`,
                    variables: {
                        files: [null, null, null, null, null],
                        target: 'property',
                    },
                }),
            );
            formData.append(
                'map',
                JSON.stringify({
                    '0': ['variables.files.0'],
                    '1': ['variables.files.1'],
                    '2': ['variables.files.2'],
                    '3': ['variables.files.3'],
                    '4': ['variables.files.4'],
                }),
            );
            for (const key in selectedFiles) {
                if (/^\d+$/.test(key)) formData.append(`${key}`, selectedFiles[key]);
            }

            const response = await axios.post(`${process.env.REACT_APP_API_GRAPHQL_URL}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'apollo-require-preflight': true,
                    Authorization: `Bearer ${token}`,
                },
            });

            const responseImages = response.data.data.imagesUploader;
            setInsertPropertyData({ 
                ...insertPropertyData, 
                propertyImages: [...insertPropertyData.propertyImages, ...responseImages] 
            });
        } catch (err: any) {
            console.log('err: ', err.message);
            await sweetMixinErrorAlert(err.message);
        }
    }

    const handleDeleteImage = (index: number) => {
        const newImages = [...insertPropertyData.propertyImages];
        newImages.splice(index, 1);
        setInsertPropertyData({ ...insertPropertyData, propertyImages: newImages });
    };

    const doDisabledCheck = () => {
        if (
            insertPropertyData.propertyTitle === '' ||
            insertPropertyData.propertyPrice === 0 || 
            // @ts-ignore
            insertPropertyData.propertyType === '' || 
            // @ts-ignore
            insertPropertyData.propertyLocation === '' || 
            insertPropertyData.propertyAddress === '' || 
            // @ts-ignore
            insertPropertyData.propertyDifficulty === '' || 
            !insertPropertyData.propertyMinAge || 
            !insertPropertyData.propertyGroupSize || 
            insertPropertyData.propertyDesc === '' ||
            insertPropertyData.propertyImages.length === 0
        ) {
            return true;
        }
        return false;
    };

    const submitHandler = useCallback(async () => {
        try {
            const payload = {
                ...insertPropertyData,
                propertyMinAge: Number(insertPropertyData.propertyMinAge),
                propertyGroupSize: Number(insertPropertyData.propertyGroupSize),
                propertyPrice: Number(insertPropertyData.propertyPrice),
            };

            if (router.query.propertyId) {
                // UPDATE
                await updateProperty({ variables: { input: { ...payload, _id: router.query.propertyId } } });
                await sweetMixinSuccessAlert('Property updated successfully!');
            } else {
                // CREATE
                await createProperty({ variables: { input: payload } });
                await sweetMixinSuccessAlert('Property created successfully!');
            }

            await router.push({ pathname: '/mypage', query: { category: 'myProperties' } });
        } catch (err: any) {
            console.log("Mutation Error:", err);
            sweetErrorHandling(err).then();
        }
    }, [insertPropertyData, router.query.propertyId]);
    
    if (user?.memberType !== 'AGENT') {
        router.back();
    }

    if (device === 'mobile') return <Box p={3}>Mobile Add Property Page (Coming Soon)</Box>;

    return (
        <PageWrapper>
            <FormCard>
                <Stack spacing={4}>
                    
                    {/* Header */}
                    <Box>
                        <MainTitle>{router.query.propertyId ? 'Edit Property' : 'Add New Property'}</MainTitle>
                        <SubTitle>Fill in the details to publish your tour</SubTitle>
                    </Box>

                    {/* Inputs */}
                    <Stack spacing={3}>
                        
                        {/* Title Section */}
                        <Box>
                            <Label>Title</Label>
                            <StyledInput
                                type="text"
                                placeholder="e.g. Amazing Mountain Hiking in Fergana"
                                value={insertPropertyData.propertyTitle}
                                onChange={(e) => setInsertPropertyData({ ...insertPropertyData, propertyTitle: e.target.value })}
                            />
                        </Box>

                        {/* Price & Type */}
                        <Grid container spacing={3}>
                            <Grid item xs={12} md={6}>
                                <Label>Price ($)</Label>
                                <StyledInput
                                    type="number"
                                    placeholder="0"
                                    value={insertPropertyData.propertyPrice}
                                    onChange={(e) => setInsertPropertyData({ ...insertPropertyData, propertyPrice: Number(e.target.value) })}
                                />
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <Label>Property Type</Label>
                                <StyledSelect
                                    value={insertPropertyData.propertyType || ''}
                                    onChange={(e) => setInsertPropertyData({ ...insertPropertyData, propertyType: e.target.value as PropertyType })}
                                >
                                    <option value="" disabled>Select Type</option>
                                    {propertyType.map((type) => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </StyledSelect>
                            </Grid>
                        </Grid>

                        {/* Location & Address */}
                        <Grid container spacing={3}>
                            <Grid item xs={12} md={6}>
                                <Label>Location</Label>
                                <StyledSelect
                                    value={insertPropertyData.propertyLocation || ''}
                                    onChange={(e) => setInsertPropertyData({ ...insertPropertyData, propertyLocation: e.target.value as PropertyLocation })}
                                >
                                    <option value="" disabled>Select Location</option>
                                    {propertyLocation.map((loc) => (
                                        <option key={loc} value={loc}>{loc}</option>
                                    ))}
                                </StyledSelect>
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <Label>Address</Label>
                                <StyledInput
                                    type="text"
                                    placeholder="Detailed Address"
                                    value={insertPropertyData.propertyAddress}
                                    onChange={(e) => setInsertPropertyData({ ...insertPropertyData, propertyAddress: e.target.value })}
                                />
                            </Grid>
                        </Grid>

                        {/* Difficulty & Age & Group */}
                        <Grid container spacing={3}>
                            <Grid item xs={12} md={4}>
                                <Label>Difficulty</Label>
                                <StyledSelect
                                    value={insertPropertyData.propertyDifficulty || ''}
                                    onChange={(e) => setInsertPropertyData({ ...insertPropertyData, propertyDifficulty: e.target.value as PropertyDifficulty })}
                                >
                                    <option value="" disabled>Select Difficulty</option>
                                    {propertyDifficulty.map((diff) => (
                                        <option key={diff} value={diff}>{diff}</option>
                                    ))}
                                </StyledSelect>
                            </Grid>
                            <Grid item xs={12} md={4}>
                                <Label>Min Age</Label>
                                <StyledInput
                                    type="number"
                                    placeholder="e.g. 18"
                                    value={insertPropertyData.propertyMinAge || ''}
                                    onChange={(e) => setInsertPropertyData({ ...insertPropertyData, propertyMinAge: Number(e.target.value) })}
                                />
                            </Grid>
                            <Grid item xs={12} md={4}>
                                <Label>Group Size</Label>
                                <StyledInput
                                    type="number"
                                    placeholder="e.g. 10"
                                    value={insertPropertyData.propertyGroupSize || ''}
                                    onChange={(e) => setInsertPropertyData({ ...insertPropertyData, propertyGroupSize: Number(e.target.value) })}
                                />
                            </Grid>
                        </Grid>

                        {/* NEW: Includes & Excludes */}
                        <Grid container spacing={3}>
                            <Grid item xs={12} md={6}>
                                <Label>What is included?</Label>
                                <StyledTextarea
                                    style={{ minHeight: '100px' }}
                                    placeholder="e.g. Flight, Hotel, Meals..."
                                    value={insertPropertyData.propertyIncludes || ''}
                                    onChange={(e) => setInsertPropertyData({ ...insertPropertyData, propertyIncludes: e.target.value })}
                                />
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <Label>What is excluded?</Label>
                                <StyledTextarea
                                    style={{ minHeight: '100px' }}
                                    placeholder="e.g. Personal expenses, Visa..."
                                    value={insertPropertyData.propertyExclude || ''}
                                    onChange={(e) => setInsertPropertyData({ ...insertPropertyData, propertyExclude: e.target.value })}
                                />
                            </Grid>
                        </Grid>

                        {/* NEW: Itinerary */}
                        <Box>
                            <Label>Tour Itinerary</Label>
                            <StyledTextarea
                                style={{ minHeight: '160px' }}
                                placeholder="Day 1: Arrival and Check-in...&#10;Day 2: City Tour..."
                                value={insertPropertyData.propertyItinerary || ''}
                                onChange={(e) => setInsertPropertyData({ ...insertPropertyData, propertyItinerary: e.target.value })}
                            />
                        </Box>

                        {/* Description */}
                        <Box>
                            <Label>Full Description</Label>
                            <StyledTextarea
                                placeholder="Tell people about your amazing tour..."
                                value={insertPropertyData.propertyDesc}
                                onChange={(e) => setInsertPropertyData({ ...insertPropertyData, propertyDesc: e.target.value })}
                            />
                        </Box>

                        {/* Image Upload */}
                        <Box>
                            <Label>Gallery</Label>
                            <UploadArea onClick={() => inputRef.current.click()}>
                                <CloudUploadIcon />
                                <Typography variant="h6" color="text.primary" fontSize="16px">Drop or Select Images</Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Drop files here or click to browse (Max 5 images)
                                </Typography>
                                <input
                                    ref={inputRef}
                                    type="file"
                                    hidden
                                    multiple
                                    accept="image/*"
                                    onChange={uploadImages}
                                />
                            </UploadArea>

                            {/* Image Previews */}
                            <Stack direction="row" spacing={2} mt={3} sx={{ overflowX: 'auto', py: 1 }}>
                                {insertPropertyData.propertyImages.map((img, index) => (
                                    <Box key={index} sx={{ position: 'relative', width: 120, height: 100, flexShrink: 0, borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
                                        <img
                                            src={`${REACT_APP_API_URL}/${img}`}
                                            alt="preview"
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                        <IconButton
                                            size="small"
                                            onClick={() => handleDeleteImage(index)}
                                            sx={{
                                                position: 'absolute', top: 4, right: 4,
                                                bgcolor: 'rgba(255, 107, 107, 0.9)', color: '#fff',
                                                padding: '4px',
                                                '&:hover': { bgcolor: '#e55a5a' }
                                            }}
                                        >
                                            <DeleteForeverIcon sx={{ fontSize: '16px' }} />
                                        </IconButton>
                                    </Box>
                                ))}
                            </Stack>
                        </Box>

                        {/* Submit Button */}
                        <Box textAlign="right" pt={2}>
                            <GradientButton 
                                onClick={submitHandler} 
                                disabled={doDisabledCheck()}
                            >
                                {router.query.propertyId ? 'Update Property' : 'Publish Property'}
                            </GradientButton>
                        </Box>

                    </Stack>
                </Stack>
            </FormCard>
        </PageWrapper>
    );
};

AddProperty.defaultProps = {
    initialValues: {
        propertyTitle: '',
        propertyPrice: 0,
        propertyType: '',
        propertyLocation: '',
        propertyAddress: '',
        propertyDifficulty: 'EASY',
        propertyMinAge: 0,
        propertyGroupSize: 0,
        propertyDesc: '',
        propertyImages: [],
        propertyIncludes: '',
        propertyExclude: '',
        propertyItinerary: '',
    },
};

export default AddProperty;