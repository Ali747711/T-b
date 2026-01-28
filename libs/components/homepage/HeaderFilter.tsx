import React, { useState } from 'react';
import { Stack, Box, Button, Popover, Typography } from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import useDeviceDetect from '../../hooks/useDeviceDetect';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { PropertyLocation } from '../../enums/property.enum';
import { PropertiesInquiry } from '../../types/property/property.input';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import moment from 'moment';

// --- STYLED COMPONENTS (PREMIUM GLASS DESIGN) ---

const FilterWrapper = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: alpha('#0c607cff', 0.7),
    backdropFilter: 'blur(12px)',
    borderRadius: '50px',
    padding: '6px 10px 6px 30px',
    border: '1px solid rgba(133, 125, 125, 0.15)',
    maxWidth: '850px',
    margin: '500px auto 0 auto',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
}));

const FilterSection = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    color: '#fff',
    gap: '12px',
    padding: '10px 15px',
    borderRadius: '30px',
    transition: 'all 0.3s ease',
    flex: 1,
    '&:hover': {
        backgroundColor: alpha('#fff', 0.1),
    },
    '& .icon': {
        color: '#ede3deff',
        fontSize: '24px'
    },
    '& .label': {
        fontSize: '15px',
        fontWeight: 600,
        color: '#fff',
        display: 'block',
        lineHeight: 1.2
    },
    '& .sublabel': {
        fontSize: '13px',
        color: alpha('#fff', 0.6),
        fontWeight: 400
    }
}));

const VerticalDivider = styled(Box)(({ theme }) => ({
    width: '5px',
    height: '35px',
    backgroundColor: alpha('#fff', 0.2),
    margin: '0 10px',
}));

const SearchButton = styled(Button)(({ theme }) => ({
    backgroundColor: '#195377ff',
    color: '#fff',
    borderRadius: '40px',
    padding: '14px 40px',
    fontSize: '16px',
    fontWeight: 700,
    textTransform: 'none',
    boxShadow: '0 4px 15px rgba(88, 193, 72, 0.4)',
    '&:hover': {
        backgroundColor: 'rgba(38, 179, 234, 1)',
        boxShadow: '0 6px 20px rgba(16, 108, 179, 0.6)',
        transform: 'translateY(-1px)'
    },
}));

const DatePickerInput = styled('div')({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    width: '100%',
    '& .date-text': {
        fontSize: '15px',
        fontWeight: 600,
        color: '#fff',
    },
    '& .placeholder': {
        fontSize: '15px',
        fontWeight: 600,
        color: '#fff',
    }
});

interface HeaderFilterProps {
    initialInput: PropertiesInquiry;
}

const HeaderFilter = (props: HeaderFilterProps) => {
    const { initialInput } = props;
    const device = useDeviceDetect();
    const { t } = useTranslation('common');
    const router = useRouter();

    const [searchFilter, setSearchFilter] = useState<PropertiesInquiry>(initialInput);
    const [anchorElLoc, setAnchorElLoc] = useState<HTMLDivElement | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);

    // --- HANDLERS ---

    const handleLocationClick = (event: React.MouseEvent<HTMLDivElement>) => {
        setAnchorElLoc(event.currentTarget);
    };

    const handleLocationClose = () => {
        setAnchorElLoc(null);
    };

    const handleLocationSelect = (location: string) => {
        setSearchFilter({
            ...searchFilter,
            search: { ...searchFilter.search, locationList: [location as PropertyLocation] },
        });
        handleLocationClose();
    };

    const pushSearchHandler = async () => {
        try {
            const cleanSearch = { ...searchFilter.search };
            if (cleanSearch.locationList?.length === 0) delete cleanSearch.locationList;
            
            const queryParams: any = { 
                input: JSON.stringify({ ...searchFilter, search: cleanSearch }) 
            };
            
            if (selectedDate) {
                queryParams.date = moment(selectedDate).format('YYYY-MM-DD');
            }

            await router.push({
                pathname: '/property',
                query: queryParams,
            });
        } catch (err: any) {
            console.log('ERROR:', err);
        }
    };

    const openLoc = Boolean(anchorElLoc);

    if (device === 'mobile') {
        return <Box sx={{p:2, color: '#fff'}}>Mobile Filter Placeholder</Box>;
    }

    return (
        <Stack sx={{ width: '100%', mt: 8, position: 'relative', zIndex: 10 }}>
            <FilterWrapper>
                
                {/* --- 1. LOCATION SECTION --- */}
                <FilterSection onClick={handleLocationClick}>
                    <LocationOnIcon className="icon" />
                    <Box sx={{ width: '100%' }}>
                        <Typography className="label">
                            {searchFilter?.search?.locationList?.[0] || t('Location')}
                        </Typography>
                        <Typography className="sublabel">
                            {searchFilter?.search?.locationList?.[0] ? t('Selected') : t('Select Destination')}
                        </Typography>
                    </Box>
                    <ExpandMoreIcon sx={{ color: '#fff', opacity: 0.7 }} />
                </FilterSection>

                <Popover
                    open={openLoc}
                    anchorEl={anchorElLoc}
                    onClose={handleLocationClose}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                    PaperProps={{
                        sx: {
                            mt: 2, borderRadius: '16px', minWidth: '220px',
                            boxShadow: '0 8px 20px rgba(0,0,0,0.2)', overflow: 'hidden',
                            bgcolor: '#fff'
                        }
                    }}
                >
                    <Stack>
                        {Object.values(PropertyLocation).map((loc) => (
                            <Box 
                                key={loc} 
                                onClick={() => handleLocationSelect(loc)}
                                sx={{
                                    p: '12px 20px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 2,
                                    '&:hover': { bgcolor: 'linear-gradient(90deg, #ebd5d5ff 30%, #d8c6bdff 90%)' },
                                    borderBottom: '1px solid #f0f0f0'
                                }}
                            >
                                <img src={`/img/banner/cities/${loc}.webp`} alt={loc} style={{ width: 30, height: 30, borderRadius: '50%', objectFit: 'cover' }} />
                                <Typography fontWeight={600} fontSize="14px">{loc}</Typography>
                            </Box>
                        ))}
                    </Stack>
                </Popover>

                <VerticalDivider />

                {/* --- 2. DATE PICKER SECTION --- */}
                <FilterSection>
                    <CalendarMonthIcon className="icon" />
                    <Box sx={{ width: '100%', position: 'relative', zIndex: 20 }}>
                        <DatePicker
                                selected={selectedDate}
                                onChange={(date: Date | null, event?: any) => setSelectedDate(date)}
                                dateFormat="dd/MM/yyyy"
                                placeholderText="Select Date"
                                // TUZATISH: popperModifiers olib tashlandi, chunki u xatolik beryapti
                                popperPlacement="bottom-start"
                                customInput={
                                    <DatePickerInput>
                                        <span className={selectedDate ? 'date-text' : 'placeholder'}>
                                            {selectedDate ? moment(selectedDate).format('DD/MM/YYYY') : t('Select Date')}
                                        </span>
                                        <span className="sublabel">{t('When?')}</span>
                                    </DatePickerInput>
                                }
                            />
                    </Box>
                    <ExpandMoreIcon sx={{ color: '#fff', opacity: 0.7 }} />
                </FilterSection>

                {/* --- 3. SEARCH BUTTON --- */}
                <SearchButton 
                    startIcon={<SearchIcon />} 
                    onClick={pushSearchHandler}
                >
                    {t('Search')}
                </SearchButton>

            </FilterWrapper>
            
            <style jsx global>{`
                .react-datepicker-wrapper {
                    width: 100%;
                }
                .react-datepicker {
                    border: none;
                    border-radius: 16px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                    font-family: 'Inter', sans-serif;
                    z-index: 9999 !important;
                }
                .react-datepicker__header {
                    background-color: #f4f6f8;
                    border-bottom: 1px solid #e0e0e0;
                    border-top-left-radius: 16px;
                    border-top-right-radius: 16px;
                }
                .react-datepicker__day--selected, 
                .react-datepicker__day--keyboard-selected {
                    background-color: #e6dfddff !important;
                    border-radius: 50%;
                    color: white !important;
                }
                .react-datepicker__triangle {
                    display: none;
                }
            `}</style>
        </Stack>
    );
};

HeaderFilter.defaultProps = {
    initialInput: {
        page: 1,
        limit: 9,
        search: {
            locationList: [],
        },
    },
};

export default HeaderFilter;