import React, { useCallback, useEffect, useState, useRef } from 'react';
import { useRouter, withRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { getJwtToken, logOut, updateUserInfo } from '../auth';
import { 
    Stack, Box, Button, IconButton, Avatar, Menu, MenuItem, 
    Drawer, List, ListItem, ListItemButton, ListItemText, Divider, Container, ListItemIcon 
} from '@mui/material';
import { styled } from '@mui/material/styles';
import Link from 'next/link';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Logout from '@mui/icons-material/Logout';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline'; // My Page iconi
import useDeviceDetect from '../hooks/useDeviceDetect';
import { useReactiveVar } from '@apollo/client';
import { userVar } from '../../apollo/store';
import { REACT_APP_API_URL } from '../config';

// --- STYLED COMPONENTS ---

const NavbarRoot = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'atTop' && prop !== 'visible',
})<{ atTop: boolean; visible: boolean }>(({ theme, atTop, visible }) => ({
    position: 'fixed',
    zIndex: 1200,
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    transform: visible ? 'translateY(0)' : 'translateY(-150%)',
    top: atTop ? '25px' : '0',
    left: atTop ? '25px' : '0',
    right: atTop ? '25px' : '0',
    width: atTop ? 'calc(100% - 50px)' : '100%',
    borderRadius: atTop ? '20px' : '0', 
    backgroundColor: 'rgba(22, 110, 130, 0.8)', 
    backdropFilter: 'blur(10px)', 
    boxShadow: atTop ? 'none' : '0px 10px 30px rgba(0,0,0,0.1)',
    [theme.breakpoints.down('lg')]: {
        width: '100%', left: 0, right: 0, top: 0, margin: 0, borderRadius: 0,
    }
}));

const InnerContainer = styled(Container)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: '15px',
    paddingBottom: '15px',
    maxWidth: '100% !important', 
    paddingLeft: '100px !important', 
    paddingRight: '30px !important',
}));

const NavLink = styled('div')<{ isScrolled: boolean }>(({ theme, isScrolled }) => ({
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 600,
    padding: '10px 15px',
    color: isScrolled ? '#f0f3f7ff' : '#eee6ebff', 
    fontFamily: '"Manrope", sans-serif', 
    transition: 'all 0.3s ease',
    '&:hover': { color: '#0093ddff' },
}));

const LogoText = styled('span')<{ isScrolled: boolean }>(({ theme, isScrolled }) => ({
    fontSize: '24px',
    fontWeight: 700,
    color: isScrolled ? '#c7ebe4ff' : '#e4dadaff',
    marginLeft: '10px',
    transition: 'color 0.3s ease',
}));

const StyledMenu = styled((props: any) => (
    <Menu
        elevation={0}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        {...props}
    />
))(({ theme }) => ({
    '& .MuiPaper-root': {
        borderRadius: 12,
        marginTop: theme.spacing(1),
        minWidth: 180,
        boxShadow: '0px 10px 40px rgba(0,0,0,0.1)',
        padding: '5px',
        '& .MuiMenuItem-root': {
            fontSize: 15,
            fontWeight: 500,
            padding: '10px 15px',
            borderRadius: '8px',
            margin: '2px 5px',
            '&:hover': {
                backgroundColor: 'rgba(22, 110, 130, 0.08)',
            }
        }
    },
}));

const Top = () => {
    const device = useDeviceDetect();
    const user = useReactiveVar(userVar);
    const { t } = useTranslation('common');
    const router = useRouter();

    // States
    const [anchorEl2, setAnchorEl2] = useState<null | HTMLElement>(null);
    const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null); // Avatar menyusi uchun state
    const [lang, setLang] = useState<string | null>('en');
    const [mobileOpen, setMobileOpen] = useState(false);

    const [visible, setVisible] = useState(true); 
    const [atTop, setAtTop] = useState(true);     
    const prevScrollPosRef = useRef(0);           

    const drop = Boolean(anchorEl2);
    const userMenuOpen = Boolean(userMenuAnchor); // Menyu ochiqligini tekshirish

    useEffect(() => {
        const storedLang = localStorage.getItem('locale');
        setLang(storedLang || 'en');
    }, [router]);

    useEffect(() => {
        const jwt = getJwtToken();
        if (jwt) updateUserInfo(jwt);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollPos = window.scrollY;
            const prevScrollPos = prevScrollPosRef.current;
            setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
            setAtTop(currentScrollPos < 50);
            prevScrollPosRef.current = currentScrollPos;
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    /** HANDLERS **/
    const langClick = (e: any) => setAnchorEl2(e.currentTarget);
    const langClose = () => setAnchorEl2(null);
    const langChoice = useCallback(async (e: any) => {
        setLang(e.target.id);
        localStorage.setItem('locale', e.target.id);
        setAnchorEl2(null);
        await router.push(router.asPath, router.asPath, { locale: e.target.id });
    }, [router]);

    const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
    
    // --- USER MENU HANDLERS ---
    const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setUserMenuAnchor(event.currentTarget);
    };
    const handleUserMenuClose = () => {
        setUserMenuAnchor(null);
    };

    const handleMyPageClick = () => {
        handleUserMenuClose();
        router.push('/mypage');
    };

    const handleLogoutClick = () => {
        handleUserMenuClose();
        logOut();
        router.push('/');
    };

    const navLinks = [
        { label: t('Home'), path: '/' },
        { label: t('Tours'), path: '/property' },
        { label: t('About Us'), path: '/about' },
        { label: t('Agents'), path: '/agent' },
        { label: t('CS'), path: '/cs' },
    ];

    const iconColor = atTop ? '#c30a0aff' : '#7d0f07ff';

    if (device === 'mobile') {
        // --- MOBILE DIZAYN ---
        return (
            <>
                <Box sx={{
                    position: 'fixed', top: 0, width: '100%', zIndex: 1200,
                    backgroundColor: '#71c3f9ff',
                    padding: '15px 20px', boxShadow: '0 2px 10px rgba(193, 31, 31, 0.05)',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                }}>
                    <Link href={'/'}>
                        <Stack direction="row" alignItems="center">
                             <Box sx={{
                                width: 32, height: 32, borderRadius: '8px',
                                backgroundColor: '#6b9cffff',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: '#fff', fontWeight: 'bold', fontSize: '36px'
                            }}> T </Box>
                            <span style={{ fontSize: '20px', fontWeight: 800, marginLeft: '8px', color: '#e4e9eeff' }}>Tripifly</span>
                        </Stack>
                    </Link>

                    <Stack direction="row" alignItems="center" spacing={1}>
                        <IconButton onClick={handleDrawerToggle} edge="end">
                            <MenuIcon sx={{ color: '#d9e0eaff', fontSize: 28 }} />
                        </IconButton>
                    </Stack>
                </Box>

                <Drawer
                    anchor="right"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    sx={{ '& .MuiDrawer-paper': { width: '80%', maxWidth: '300px' } }}
                >
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 2 }}>
                        <IconButton onClick={handleDrawerToggle}><CloseIcon /></IconButton>
                    </Box>
                    <List>
                        {navLinks.map((item, index) => (
                            <Link href={item.path} key={index}>
                                <ListItem disablePadding>
                                    <ListItemButton onClick={handleDrawerToggle}>
                                        <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 600 }} />
                                    </ListItemButton>
                                </ListItem>
                            </Link>
                        ))}
                        {user?._id && (
                            <>
                                <Divider sx={{ my: 1 }} />
                                <ListItem disablePadding onClick={() => { router.push('/mypage'); handleDrawerToggle(); }}>
                                    <ListItemButton>
                                        <ListItemIcon><PersonOutlineIcon /></ListItemIcon>
                                        <ListItemText primary={t('My Page')} primaryTypographyProps={{ fontWeight: 600 }} />
                                    </ListItemButton>
                                </ListItem>
                                <ListItem disablePadding onClick={() => { logOut(); router.push('/'); handleDrawerToggle(); }}>
                                    <ListItemButton>
                                        <ListItemIcon><Logout sx={{ color: 'red' }} /></ListItemIcon>
                                        <ListItemText primary={t('Logout')} primaryTypographyProps={{ fontWeight: 600, color: 'red' }} />
                                    </ListItemButton>
                                </ListItem>
                            </>
                        )}
                    </List>
                </Drawer>
            </>
        );
    } else {
        // --- DESKTOP: HERO-2 STYLE HEADER ---
        return (
            <NavbarRoot atTop={atTop} visible={visible}>
                <InnerContainer>
                    
                    {/* LEFT: LOGO & NAV */}
                    <Stack direction="row" alignItems="center" spacing={6}>
                        <Link href={'/'}>
                            <Stack direction="row" alignItems="center" sx={{ cursor: 'pointer' }}>
                                <Box sx={{
                                    width: 70, height: 60, borderRadius: '85px',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: '#ffffff', fontWeight: 'bold', fontSize: '30px'
                                }}> <img src="/img/logo/favicon.svg" alt="" /> </Box>
                                <LogoText isScrolled={!atTop}>Tripifly</LogoText>
                            </Stack>
                        </Link>
                        
                        <Stack direction="row" spacing={1}>
                            {navLinks.map((nav, index) => (
                                <Link href={nav.path} key={index}>
                                    <NavLink isScrolled={!atTop}>{nav.label}</NavLink>
                                </Link>
                            ))}
                        </Stack>
                    </Stack>

                    {/* RIGHT: ACTIONS */}
                    <Stack direction="row" alignItems="center" spacing={3.5}>
                        
                        {/* Language Switcher */}
                        <Box sx={{ border: `1px solid ${atTop ? '#f2f2f2ff' : '#f6f9fcff'}`, borderRadius: '50%' }}>
                            <Button disableRipple onClick={langClick} sx={{ minWidth: 'auto', p: 0 }}>
                                <img src={`/img/flag/lang${lang}.png`} alt={lang || 'en'} style={{ width: 24, height: 24, borderRadius: '50%', objectFit: 'cover' }} />
                            </Button>
                            <StyledMenu anchorEl={anchorEl2} open={drop} onClose={langClose}>
                                <MenuItem onClick={langChoice} id="en"><img src={'/img/flag/langen.png'} alt={'en'} style={{width: 20, marginRight: 10}}/> {t('English')}</MenuItem>
                                <MenuItem onClick={langChoice} id="kr"><img src={'/img/flag/langkr.png'} alt={'kr'} style={{width: 20, marginRight: 10}}/> {t('Korean')}</MenuItem>
                                <MenuItem onClick={langChoice} id="ru"><img src={'/img/flag/langru.png'} alt={'ru'} style={{width: 20, marginRight: 10}}/> {t('Russian')}</MenuItem>
                            </StyledMenu>
                        </Box>

                        {/* User Actions */}
                        {user?._id ? (
                            <>
                                <IconButton size="small" sx={{ color: iconColor }}>
                                    <NotificationsOutlinedIcon />
                                </IconButton>
                                
                                {/* AVATAR - MENYU OCHADI */}
                                <Box onClick={handleUserMenuOpen} sx={{ cursor: 'pointer', ml: 1 }}>
                                    <Avatar 
                                        src={user?.memberImage ? `${REACT_APP_API_URL}/${user?.memberImage}` : '/img/profile/defaultUser.svg'} 
                                        sx={{ width: 40, height: 40, border: `2px solid ${atTop ? '#e3ddddff' : '#1f5895ff'}` }} 
                                    />
                                </Box>

                                {/* USER DROPDOWN MENU */}
                                <StyledMenu 
                                    anchorEl={userMenuAnchor} 
                                    open={userMenuOpen} 
                                    onClose={handleUserMenuClose}
                                >
                                    {/* Option 1: My Page */}
                                    <MenuItem onClick={handleMyPageClick}>
                                        <PersonOutlineIcon sx={{ mr: 1.5, color: '#687179' }} fontSize="small" /> 
                                        {t('My Page')}
                                    </MenuItem>
                                    
                                    <Divider />
                                    
                                    {/* Option 2: Logout */}
                                    <MenuItem onClick={handleLogoutClick}>
                                        <Logout sx={{ mr: 1.5, color: '#e33030ff' }} fontSize="small" /> 
                                        <span style={{ color: '#e33030ff' }}>{t('Logout')}</span>
                                    </MenuItem>
                                </StyledMenu>
                            </>
                        ) : (
                            <Link href={'/account/join'}>
                                <Button sx={{ 
                                    color: atTop ? '#f5efefff' : '#d4d9dfff',
                                    fontWeight: 700,
                                    fontSize: '18px',
                                    textTransform: 'none',
                                    marginRight: '10px'
                                }}>
                                    {t('Login')}
                                </Button>
                            </Link>
                        )}

                        <Link href={'/property'}>
                            <Button variant="contained" sx={{ 
                                borderRadius: '5px', 
                                padding: '12px 28px', 
                                backgroundColor: '#0962c8ff', 
                                color: '#f1ebebff', 
                                fontWeight: 600,
                                textTransform: 'none',
                                boxShadow: 'none',
                                '&:hover': { backgroundColor: '#1ebecdff' },
                            }}>
                                {t('Book Now')}
                            </Button>
                        </Link>
                    </Stack>
                </InnerContainer>
            </NavbarRoot>
        );
    }
};

export default withRouter(Top);