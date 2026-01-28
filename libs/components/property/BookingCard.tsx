import React, { useState } from 'react';
import { useRouter } from 'next/router'; // <--- ROUTER IMPORT QILINDI
import { Stack, Box, Typography, Button, Divider, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import moment from 'moment';
import { Property } from '../../types/property/property';

// ==========================================================
// 🎨 COLORS & FONTS
// ==========================================================
const colors = {
    theme: '#1CA8CB',      // Asosiy Moviy
    theme2: '#113D48',     // To'q Yashil/Qora (Fon uchun)
    white: '#ffffff',
    textGray: 'rgba(255, 255, 255, 0.7)',
    bgInput: '#ffffff',
};

const font = '"Manrope", sans-serif';

// ==========================================================
// 🎨 STYLED COMPONENTS
// ==========================================================

const CardWrapper = styled(Box)(({ theme }) => ({
    backgroundColor: colors.theme2,
    borderRadius: '16px',
    padding: '30px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    marginBottom: '30px',
    color: colors.white,
    position: 'relative',
    overflow: 'hidden',
}));

const Title = styled(Typography)(({ theme }) => ({
    fontFamily: font,
    fontSize: '22px',
    fontWeight: 800,
    color: colors.white,
    marginBottom: '10px',
    textAlign: 'center',
    letterSpacing: '0.5px',
}));

const SubTitle = styled(Typography)(({ theme }) => ({
    fontFamily: font,
    fontSize: '14px',
    color: colors.textGray,
    marginBottom: '25px',
    textAlign: 'center',
    lineHeight: 1.6,
    fontWeight: 500,
}));

// Tab Tugmalari
const TabButton = styled(Button, {
    shouldForwardProp: (prop) => prop !== 'active',
})<{ active?: boolean }>(({ theme, active }) => ({
    flex: 1,
    borderRadius: '100px',
    padding: '10px 15px',
    fontSize: '14px',
    fontFamily: font,
    fontWeight: 600,
    textTransform: 'capitalize',
    boxShadow: 'none',
    transition: 'all 0.3s ease',
    ...(active
        ? {
              backgroundColor: colors.theme,
              color: colors.white,
              '&:hover': { backgroundColor: '#1690af' },
          }
        : {
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              color: colors.white,
              border: '1px solid rgba(255,255,255,0.1)',
              '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.1)' },
          }),
}));

// Sana Inputi Dizayni
const DateInputBox = styled(Box)(({ theme }) => ({
    backgroundColor: colors.white,
    borderRadius: '12px',
    padding: '14px 18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    cursor: 'pointer',
    width: '100%',
    transition: 'all 0.2s',
    border: '1px solid transparent',
    '&:hover': {
        borderColor: colors.theme,
    },
    '& .date-val': {
        fontSize: '15px',
        fontWeight: 600,
        fontFamily: font,
        color: '#0A1F24',
    },
    '& svg': {
        fontSize: '20px',
        color: colors.theme,
    }
}));

// Mehmonlar qatori
const GuestRow = styled(Stack)(({ theme }) => ({
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '18px',
    '& .label': {
        fontFamily: font,
        fontSize: '16px',
        fontWeight: 600,
        color: colors.white,
    },
    '& .sub-label': {
        fontFamily: font,
        fontSize: '13px',
        color: colors.textGray,
    },
    '& .price': {
        fontFamily: font,
        fontSize: '15px',
        fontWeight: 700,
        color: colors.theme,
        marginRight: '15px',
    }
}));

// + / - Tugmalari qutisi
const CounterBox = styled(Stack)(({ theme }) => ({
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '50px',
    padding: '4px',
    gap: '5px',
    '& .btn': {
        width: '32px',
        height: '32px',
        minWidth: 'auto',
        borderRadius: '50%',
        padding: 0,
        color: colors.white,
        backgroundColor: 'rgba(255,255,255,0.1)',
        transition: '0.3s',
        '&:hover': { backgroundColor: colors.theme, color: colors.white }
    },
    '& .count': {
        fontFamily: font,
        fontSize: '15px',
        fontWeight: 700,
        width: '25px',
        textAlign: 'center',
        color: colors.white,
    }
}));

// Jami Narx qismi
const TotalBox = styled(Stack)(({ theme }) => ({
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '20px',
    marginBottom: '20px',
    padding: '15px 20px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    '& .label': {
        fontFamily: font,
        fontSize: '16px',
        fontWeight: 600,
        color: colors.white,
    },
    '& .total-price': {
        fontFamily: font,
        fontSize: '26px',
        fontWeight: 800,
        color: colors.theme,
    },
}));

// "Book Now" Tugmasi
const BookButton = styled(Button)(({ theme }) => ({
    width: '100%',
    borderRadius: '100px',
    padding: '16px',
    fontSize: '16px',
    fontFamily: font,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '1px',
    backgroundColor: colors.theme,
    color: colors.white,
    boxShadow: '0 4px 15px rgba(28, 168, 203, 0.3)',
    transition: 'all 0.3s ease',
    '&:hover': {
        backgroundColor: colors.white,
        color: colors.theme2,
        transform: 'translateY(-2px)',
        boxShadow: '0 6px 20px rgba(28, 168, 203, 0.4)',
    },
}));

// ==========================================================
// COMPONENT LOGIC
// ==========================================================

interface BookingCardProps {
    property: Property;
}

const BookingCard = ({ property }: BookingCardProps) => {
    const router = useRouter(); // <--- Router chaqirildi
    const [bookingType, setBookingType] = useState<'online' | 'inquiry'>('online');
    const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
    const [startDate, endDate] = dateRange;
    
    const [guests, setGuests] = useState({
        adults: 1,
        youth: 0,
        children: 0
    });

    const basePrice = property?.propertyPrice || 0; 

    const prices = {
        adult: basePrice,
        youth: basePrice * 0.8,
        children: basePrice * 0.5
    };

    const handleGuestChange = (type: 'adults' | 'youth' | 'children', operation: 'inc' | 'dec') => {
        setGuests(prev => ({
            ...prev,
            [type]: operation === 'inc' ? prev[type] + 1 : Math.max(0, prev[type] - 1)
        }));
    };

    const totalPrice = (guests.adults * prices.adult) + (guests.youth * prices.youth) + (guests.children * prices.children);

    // CLICK HANDLER
    const handleBookNow = () => {
        // Bu yerda kerak bo'lsa ma'lumotlarni (narx, sana, odam soni) ham yuborishingiz mumkin.
        // Masalan: router.push(`/contact?total=${totalPrice}`);
        router.push('/contact');
    };

    return (
        <CardWrapper>
            <Title>Book This Tour</Title>
            <SubTitle>Secure your spot for an unforgettable journey!</SubTitle>

            {/* TABS */}
            <Stack direction="row" spacing={1.5} mb={3} sx={{ backgroundColor: 'rgba(255,255,255,0.05)', p: 0.5, borderRadius: '100px' }}>
                <TabButton 
                    active={bookingType === 'online'} 
                    onClick={() => setBookingType('online')}
                >
                    Online Booking
                </TabButton>
                <TabButton 
                    active={bookingType === 'inquiry'} 
                    onClick={() => setBookingType('inquiry')}
                >
                    Inquiry Form
                </TabButton>
            </Stack>

            {/* DATES */}
            <Typography variant="caption" sx={{ fontFamily: font, fontWeight: 700, mb: 1, display: 'block', color: colors.theme, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Select Dates
            </Typography>
            <Stack direction="row" spacing={2} mb={3}>
                <Box sx={{ width: '100%' }}>
                    <DatePicker
                        selectsRange={true}
                        startDate={startDate}
                        endDate={endDate}
                        onChange={(update) => setDateRange(update)}
                        placeholderText="Check In - Check Out"
                        customInput={
                            <DateInputBox>
                                <span className="date-val">
                                    {startDate ? moment(startDate).format('MMM DD') : 'Start Date'} 
                                    {' — '}
                                    {endDate ? moment(endDate).format('MMM DD') : 'End Date'}
                                </span>
                                <CalendarMonthIcon />
                            </DateInputBox>
                        }
                    />
                </Box>
            </Stack>

            {/* GUESTS COUNTERS */}
            <Box>
                {/* Adults */}
                <GuestRow>
                    <Box>
                        <Typography className="label">Adults</Typography>
                        <Typography className="sub-label">Age 18+</Typography>
                    </Box>
                    <Stack direction="row" alignItems="center">
                        <Typography className="price">${prices.adult.toFixed(0)}</Typography>
                        <CounterBox>
                            <IconButton className="btn" onClick={() => handleGuestChange('adults', 'dec')}><RemoveIcon fontSize="small" /></IconButton>
                            <span className="count">{guests.adults}</span>
                            <IconButton className="btn" onClick={() => handleGuestChange('adults', 'inc')}><AddIcon fontSize="small" /></IconButton>
                        </CounterBox>
                    </Stack>
                </GuestRow>

                {/* Youth */}
                <GuestRow>
                    <Box>
                        <Typography className="label">Youth</Typography>
                        <Typography className="sub-label">Age 13-17</Typography>
                    </Box>
                    <Stack direction="row" alignItems="center">
                        <Typography className="price">${prices.youth.toFixed(0)}</Typography>
                        <CounterBox>
                            <IconButton className="btn" onClick={() => handleGuestChange('youth', 'dec')}><RemoveIcon fontSize="small" /></IconButton>
                            <span className="count">{guests.youth}</span>
                            <IconButton className="btn" onClick={() => handleGuestChange('youth', 'inc')}><AddIcon fontSize="small" /></IconButton>
                        </CounterBox>
                    </Stack>
                </GuestRow>

                {/* Children */}
                <GuestRow>
                    <Box>
                        <Typography className="label">Children</Typography>
                        <Typography className="sub-label">Age 0-12</Typography>
                    </Box>
                    <Stack direction="row" alignItems="center">
                        <Typography className="price">${prices.children.toFixed(0)}</Typography>
                        <CounterBox>
                            <IconButton className="btn" onClick={() => handleGuestChange('children', 'dec')}><RemoveIcon fontSize="small" /></IconButton>
                            <span className="count">{guests.children}</span>
                            <IconButton className="btn" onClick={() => handleGuestChange('children', 'inc')}><AddIcon fontSize="small" /></IconButton>
                        </CounterBox>
                    </Stack>
                </GuestRow>
            </Box>

            <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.15)' }} />

            {/* TOTAL */}
            <TotalBox>
                <Typography className="label">Total Price</Typography>
                <span className="total-price">${totalPrice.toFixed(0)}</span>
            </TotalBox>

            {/* SUBMIT BUTTON */}
            <BookButton onClick={handleBookNow}>
                BOOK NOW
            </BookButton>

        </CardWrapper>
    );
};

export default BookingCard;