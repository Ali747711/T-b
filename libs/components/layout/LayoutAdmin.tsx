
import type { ComponentType } from 'react';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import MenuList from '../admin/AdminMenuList';
import { 
    Toolbar, Box, Stack, Menu, MenuItem, Drawer, AppBar, 
    Avatar, IconButton, Divider, Typography, Tooltip, Badge 
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { getJwtToken, logOut, updateUserInfo } from '../../auth';
import { useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import { REACT_APP_API_URL } from '../../config';
import { MemberType } from '../../enums/member.enum';
import { Bell, SignOut, UserCircle } from 'phosphor-react';

const drawerWidth = 280;

// --- COLORS ---
const adminColors = {
    theme: '#1CA8CB',
    dark: '#113D48',
    lightBg: '#F0F9FB',
    white: '#ffffff',
    border: 'rgba(255, 255, 255, 0.1)',
    contentBorder: '#D1EAF0'
};

// --- STYLED COMPONENTS ---
const AdminLayoutRoot = styled(Box)({
    display: 'flex',
    backgroundColor: adminColors.lightBg,
    minHeight: '100vh',
});

const StyledAppBar = styled(AppBar)({
    width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: drawerWidth,
    backgroundColor: adminColors.dark,
    color: adminColors.white,
    boxShadow: 'none',
    borderBottom: `1px solid ${adminColors.border}`,
});

const StyledDrawer = styled(Drawer)({
    width: drawerWidth,
    flexShrink: 0,
    '& .MuiDrawer-paper': {
        width: drawerWidth,
        boxSizing: 'border-box',
        backgroundColor: adminColors.dark,
        color: adminColors.white,
        borderRight: `1px solid ${adminColors.border}`,
    },
});

const MainContent = styled(Box)({
    flexGrow: 1,
    padding: '30px',
    marginTop: '64px', // AppBar balandligi
    minHeight: 'calc(100vh - 64px)',
});

const withAdminLayout = (Component: ComponentType) => {
    return (props: object) => {
        const router = useRouter();
        const user = useReactiveVar(userVar);
        const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);
        const [loading, setLoading] = useState(true);

        useEffect(() => {
            const jwt = getJwtToken();
            if (jwt) updateUserInfo(jwt);
            setLoading(false);
        }, []);

        useEffect(() => {
            if (!loading && user.memberType !== MemberType.ADMIN) {
                router.push('/').then();
            }
        }, [loading, user, router]);

        const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
            setAnchorElUser(event.currentTarget);
        };

        const handleCloseUserMenu = () => {
            setAnchorElUser(null);
        };

        const logoutHandler = () => {
            logOut();
            router.push('/').then();
        };

        if (loading || !user || user?.memberType !== MemberType.ADMIN) return null;

        return (
            <AdminLayoutRoot>
                {/* 1. TOP HEADER (APPBAR) */}
                <StyledAppBar position="fixed">
                    <Toolbar sx={{ justifyContent: 'space-between', px: '30px !important' }}>
                        <Typography variant="h6" fontWeight={700}>
                            Dashboard Overview
                        </Typography>

                        <Stack direction="row" spacing={3} alignItems="center">
                            <Tooltip title="Notifications">
                                <IconButton sx={{ color: adminColors.white }}>
                                    <Badge badgeContent={4} color="error">
                                        <Bell size={24} weight="duotone" />
                                    </Badge>
                                </IconButton>
                            </Tooltip>

                            <Stack direction="row" spacing={1.5} alignItems="center" onClick={handleOpenUserMenu} sx={{ cursor: 'pointer' }}>
                                <Box textAlign="right">
                                    <Typography variant="body2" fontWeight={800}>{user?.memberNick}</Typography>
                                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>Super Admin</Typography>
                                </Box>
                                <Avatar
                                    src={user?.memberImage ? `${REACT_APP_API_URL}/${user?.memberImage}` : '/img/profile/defaultUser.svg'}
                                    sx={{ border: `2px solid ${adminColors.theme}`, width: 40, height: 40 }}
                                />
                            </Stack>
                        </Stack>

                        <Menu
                            sx={{ mt: '45px' }}
                            anchorEl={anchorElUser}
                            open={Boolean(anchorElUser)}
                            onClose={handleCloseUserMenu}
                            PaperProps={{
                                sx: { width: 220, borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }
                            }}
                        >
                            <Box sx={{ p: 2, textAlign: 'center', bgcolor: adminColors.lightBg }}>
                                <Typography fontWeight={800}>{user?.memberNick}</Typography>
                                <Typography variant="caption" color="textSecondary">{user?.memberPhone}</Typography>
                            </Box>
                            <Divider />
                            <MenuItem onClick={handleCloseUserMenu} sx={{ py: 1.5 }}>
                                <UserCircle size={20} style={{ marginRight: 10 }} /> Profile Settings
                            </MenuItem>
                            <MenuItem onClick={logoutHandler} sx={{ py: 1.5, color: 'error.main' }}>
                                <SignOut size={20} style={{ marginRight: 10 }} /> Logout
                            </MenuItem>
                        </Menu>
                    </Toolbar>
                </StyledAppBar>

                {/* 2. SIDEBAR (DRAWER) */}
                <StyledDrawer variant="permanent" anchor="left">
                   

                    <Divider sx={{ borderColor: adminColors.border, mx: 2, mb: 2 }} />
                    
                    {/* AdminMenuList komponenti sidebar foni bilan bir xil bo'ladi */}
                    <MenuList />
                </StyledDrawer>

                {/* 3. MAIN CONTENT AREA */}
                <MainContent>
                    <Box 
                        sx={{ 
                            backgroundColor: adminColors.white, 
                            borderRadius: '24px', 
                            p: '40px',
                            minHeight: '100%',
                            boxShadow: '0 10px 40px rgba(17, 61, 72, 0.05)',
                            border: `1px solid ${adminColors.contentBorder}`
                        }}
                    >
                        {/*@ts-ignore*/}
                        <Component {...props} />
                    </Box>
                </MainContent>
            </AdminLayoutRoot>
        );
    };
};

export default withAdminLayout;