import React, { useCallback, useState } from 'react';
import {
    Stack,
    Typography,
    Box,
    Button,
    IconButton,
    InputAdornment,
    OutlinedInput,
    Slider,
    Divider,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import RefreshIcon from '@mui/icons-material/Refresh';
import CloseIcon from '@mui/icons-material/Close';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CategoryIcon from '@mui/icons-material/Category';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import TerrainIcon from '@mui/icons-material/Terrain';
import CheckIcon from '@mui/icons-material/Check';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';

// ENUMLAR
import { PropertyLocation, PropertyType, PropertyDifficulty } from '../../enums/property.enum';
import { PropertiesInquiry } from '../../types/property/property.input';

// --- COLORS (Booking Card bilan bir xil) ---
const colors = {
    theme: '#c3dadfff',      // Asosiy Moviy
    theme2: '#20a8caff',     // To'q Yashil (Fon)
    white: '#ffffff',
    textGray: 'rgba(234, 221, 221, 0.7)',
    bgInput: '#ffffff',
    border: 'rgba(153, 33, 33, 0.1)'
};

const font = '"Manrope", sans-serif';

// --- STYLED COMPONENTS ---

const FilterWrapper = styled(Stack)(({ theme }) => ({
    width: '100%',
    backgroundColor: "#0c6d7bff", // To'q fon
    borderRadius: '16px',
    padding: '25px',
    boxShadow: '0 10px 40px rgba(178, 8, 8, 0.15)',
    border: `1px solid "#b53939ff"`,
    position: 'sticky',
    top: '100px',
    transition: 'all 0.3s ease',
    color: "#ecd2d2ff",
}));

const HeaderBox = styled(Box)({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
    paddingBottom: '10px',
    borderBottom: `1px dashed ${colors.border}`,
});

const FilterTitle = styled(Typography)({
    fontFamily: font,
    fontSize: '20px',
    fontWeight: 800,
    color: "#eeeeeeff",
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
});

const SectionLabel = styled(Typography)({
    fontFamily: font,
    fontSize: '13px',
    fontWeight: 700,
    color: "#f7f7f7ff", // Sarlavhalar Moviy
    marginTop: '25px',
    marginBottom: '12px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
});

const SearchInput = styled(OutlinedInput)({
    backgroundColor: colors.white,
    borderRadius: '12px',
    fontSize: '15px',
    fontWeight: 500,
    height: '50px',
    fontFamily: font,
    '& fieldset': { border: 'none' },
    '& input': { padding: '10px 18px', color: '#000000ff' },
});

const SquareItem = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'active',
})<{ active?: boolean }>(({ active }) => ({
    display: 'flex',
    alignItems: 'center',
    padding: '10px 14px',
    borderRadius: '10px',
    cursor: 'pointer',
    border: '1px solid',
    borderColor: active ? "#d8e4e7ff": 'rgba(33, 114, 130, 0.1)',
    backgroundColor: active ? "#a9bbc0ff" : 'rgba(255, 255, 255, 0.05)',
    transition: 'all 0.2s ease',
    marginBottom: '8px',
    marginRight: '8px',
    '&:hover': {
        borderColor: "#26a3c2ff",
        backgroundColor: 'rgba(153, 38, 38, 0.1)',
    },
    '& .checkbox-box': {
        width: '18px',
        height: '18px',
        borderRadius: '4px',
        border: `2px solid ${active ? "#bfcdd0ff": 'rgba(173, 208, 215, 0.3)'}`,
        backgroundColor: active ? "#b0e5edff": 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: '10px',
        color: colors.theme,
    },
    '& .label-text': {
        fontSize: '13px',
        fontWeight: 600,
        fontFamily: font,
        color: "#05262cff",
        textTransform: 'capitalize',
    }
}));

const ExpandableLocationBox = styled(Box)({
    display: 'flex',
    flexWrap: 'wrap',
    overflow: 'hidden',
    maxHeight: '110px', 
    transition: 'max-height 1.5s cubic-bezier(0.4, 0, 0.2, 1)', 
    position: 'relative',
    '&:hover': {
        maxHeight: '1000px',
    },
    '&::after': {
        content: '""',
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '30px',
        background: 'linear-gradient(to top, #113D48, rgba(17, 61, 72, 0))',
        pointerEvents: 'none',
    },
    '&:hover::after': { opacity: 0 }
});

const PrettoSlider = styled(Slider)({
    color: colors.theme,
    height: 6,
    '& .MuiSlider-track': { border: 'none' },
    '& .MuiSlider-thumb': {
        height: 20,
        width: 20,
        backgroundColor: '#dfd6d6ff',
        border: '2px solid currentColor',
        '&:hover': { boxShadow: '0 0 0 8px rgba(28, 168, 203, 0.16)' },
        '&:before': { display: 'none' },
    },
    '& .MuiSlider-valueLabel': {
        backgroundColor: colors.theme,
        fontFamily: font,
    }
});

const ResetButton = styled(Button)({
    fontFamily: font,
    textTransform: 'none',
    color: "#f0e6e6ff",
    fontSize: '13px',
    '&:hover': { color: colors.theme, backgroundColor: 'transparent' }
});

// --- COMPONENT ---

interface FilterProps {
    searchFilter: PropertiesInquiry;
    setSearchFilter: any;
    initialInput: PropertiesInquiry;
}

const Filter = (props: FilterProps) => {
    const { searchFilter, setSearchFilter, initialInput } = props;
    const { t } = useTranslation('common');
    const router = useRouter();
    const [searchText, setSearchText] = useState<string>(searchFilter?.search?.text || '');
    const [priceRange, setPriceRange] = useState<number[]>([0, 5000]);

    const pushSearchHandler = async () => {
        try {
            const newFilter = { ...searchFilter, search: { ...searchFilter.search, text: searchText } };
            setSearchFilter(newFilter);
            await router.push(`/property?input=${JSON.stringify(newFilter)}`, undefined, { scroll: false });
        } catch (err: any) { console.log(err); }
    };

    const propertyLocationHandler = useCallback(async (value: string) => {
        const current = searchFilter?.search?.locationList || [];
        const newLocations = current.includes(value as PropertyLocation)
            ? current.filter((item) => item !== value)
            : [...current, value];
        const newFilter = { ...searchFilter, search: { ...searchFilter.search, locationList: newLocations } };
        setSearchFilter(newFilter);
        await router.push(`/property?input=${JSON.stringify(newFilter)}`, undefined, { scroll: false });
    }, [searchFilter]);

    const propertyTypeHandler = useCallback(async (value: string) => {
        const current = searchFilter?.search?.typeList || [];
        const newTypes = current.includes(value as PropertyType)
            ? current.filter((item) => item !== value)
            : [...current, value];
        const newFilter = { ...searchFilter, search: { ...searchFilter.search, typeList: newTypes } };
        setSearchFilter(newFilter);
        await router.push(`/property?input=${JSON.stringify(newFilter)}`, undefined, { scroll: false });
    }, [searchFilter]);

    const propertyDifficultyHandler = useCallback(async (value: string) => {
        const current = (searchFilter?.search as any)?.difficultyList || [];
        const newDiffs = current.includes(value as PropertyDifficulty)
            ? current.filter((item: any) => item !== value)
            : [...current, value];
        const newFilter = { ...searchFilter, search: { ...searchFilter.search, difficultyList: newDiffs } };
        setSearchFilter(newFilter);
        await router.push(`/property?input=${JSON.stringify(newFilter)}`, undefined, { scroll: false });
    }, [searchFilter]);

    const handlePriceChange = (event: Event, newValue: number | number[]) => setPriceRange(newValue as number[]);

    const refreshHandler = async () => {
        setSearchText('');
        setPriceRange([0, 5000]);
        setSearchFilter(initialInput);
        await router.push(`/property?input=${JSON.stringify(initialInput)}`, undefined, { scroll: false });
    };

    return (
        <FilterWrapper>
            <HeaderBox>
                <FilterTitle>
                    <FilterAltIcon sx={{ color: colors.theme }} /> Filter
                </FilterTitle>
                <ResetButton onClick={refreshHandler} startIcon={<RefreshIcon />}>
                    Reset
                </ResetButton>
            </HeaderBox>

            {/* SEARCH */}
            <Box mb={2}>
                <SearchInput
                    fullWidth
                    placeholder={'Search by tour name...'}
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') pushSearchHandler(); }}
                    endAdornment={
                        <InputAdornment position="end">
                            {searchText && (
                                <IconButton onClick={() => setSearchText('')} edge="end" size="small">
                                    <CloseIcon fontSize="small"/>
                                </IconButton>
                            )}
                            <IconButton onClick={pushSearchHandler} edge="end" size="small" sx={{ color: colors.theme }}>
                                <SearchIcon fontSize="medium" />
                            </IconButton>
                        </InputAdornment>
                    }
                />
            </Box>

            <Divider sx={{ my: 1, borderColor: colors.border }} />

            {/* LOCATION */}
            <SectionLabel><LocationOnIcon /> Location</SectionLabel>
            <ExpandableLocationBox>
                {Object.values(PropertyLocation).map((loc) => (
                    <SquareItem key={loc} active={searchFilter?.search?.locationList?.includes(loc as PropertyLocation)} onClick={() => propertyLocationHandler(loc)}>
                        <div className="checkbox-box">
                            {searchFilter?.search?.locationList?.includes(loc as PropertyLocation) && <CheckIcon sx={{fontSize: '14px'}}/>}
                        </div>
                        <span className="label-text">{loc.replace(/_/g, ' ')}</span>
                    </SquareItem>
                ))}
            </ExpandableLocationBox>

            {/* PRICE RANGE */}
            <SectionLabel><Typography component="span" fontSize="16px" fontWeight={900} color={colors.theme} mr={1}>$</Typography>Price Range</SectionLabel>
            <Box px={1} mb={2}>
                <PrettoSlider
                    value={priceRange}
                    onChange={handlePriceChange}
                    valueLabelDisplay="auto"
                    min={0}
                    max={10000}
                />
                <Stack direction="row" justifyContent="space-between">
                    <Typography variant="caption" sx={{color: colors.textGray, fontWeight: 700}}>${priceRange[0]}</Typography>
                    <Typography variant="caption" sx={{color: colors.textGray, fontWeight: 700}}>${priceRange[1]}+</Typography>
                </Stack>
            </Box>

            {/* TYPE */}
            <SectionLabel><CategoryIcon /> Tour Type</SectionLabel>
            <Box sx={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}>
                {Object.values(PropertyType).map((type) => (
                    <SquareItem key={type} active={searchFilter?.search?.typeList?.includes(type as PropertyType)} onClick={() => propertyTypeHandler(type)}>
                        <div className="checkbox-box">
                            {searchFilter?.search?.typeList?.includes(type as PropertyType) && <CheckIcon sx={{fontSize: '14px'}}/>}
                        </div>
                        <span className="label-text">{type}</span>
                    </SquareItem>
                ))}
            </Box>

            {/* DIFFICULTY */}
            <SectionLabel><TerrainIcon /> Difficulty</SectionLabel>
            <Box sx={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}>
                {Object.values(PropertyDifficulty).map((diff) => {
                    const isActive = (searchFilter?.search as any)?.difficultyList?.includes(diff as PropertyDifficulty);
                    return (
                        <SquareItem key={diff} active={isActive} onClick={() => propertyDifficultyHandler(diff)}>
                            <div className="checkbox-box">
                                {isActive && <CheckIcon sx={{fontSize: '14px'}}/>}
                            </div>
                            <span className="label-text">{diff}</span>
                        </SquareItem>
                    );
                })}
            </Box>
        </FilterWrapper>
    );
};

export default Filter;