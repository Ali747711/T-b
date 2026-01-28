"use client"
import React, { useState } from 'react';
import { Box, Stack, List, ListItemButton, ListItemIcon, ListItemText, Collapse, Typography, Avatar, Divider, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ChatsCircle, Headset, User, UserCircleGear, SignOut, Bell } from 'phosphor-react';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

// --- COLORS ---
const adminColors = {
    theme: '#1CA8CB',   // Moviy
    dark: '#113D48',    // Sidebar foni
    lightBg: '#F0F9FB', // Kontent foni
    white: '#ffffff',
    border: 'rgba(255, 255, 255, 0.96)',
    contentBorder: '#D1EAF0'
};

// --- STYLED COMPONENTS ---
const MainWrapper = styled(Stack)({
    flexDirection: 'row',
    minHeight: '100vh',
    backgroundColor: adminColors.lightBg,
});

const SidebarContainer = styled(Box)({
    width: '280px',
    backgroundColor: adminColors.dark,
    color: adminColors.white,
    display: 'flex',
    flexDirection: 'column',
    position: 'sticky',
    top: 0,
    height: '100vh',
});

const RightSideArea = styled(Box)({
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
});

const AdminHeader = styled(Box)({
    backgroundColor: adminColors.dark,
    padding: '15px 40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    color: "#248ca1ff",
    borderBottom: `1px solid ${adminColors.border}`,
});

const ContentCard = styled(Box)({
    margin: '30px',
    backgroundColor: adminColors.white,
    borderRadius: '24px',
    padding: '35px',
    minHeight: 'calc(100vh - 150px)',
    boxShadow: '0 10px 40px rgba(17, 61, 72, 0.05)',
    border: `1px solid ${adminColors.contentBorder}`,
});

const StyledMenuButton = styled(ListItemButton, {
    shouldForwardProp: (prop) => prop !== 'active',
})<{ active?: boolean }>(({ active }) => ({
    borderRadius: '12px',
    margin: '4px 15px',
    padding: '12px 20px',
    backgroundColor: active ? 'rgba(28, 168, 203, 0.15)' : 'transparent',
    '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.05)' },
    '& .MuiTypography-root': {
        fontWeight: active ? 800 : 500,
        color: active ? adminColors.theme : adminColors.white,
    },
    '& svg': { color: active ? adminColors.theme : 'rgba(255,255,255,0.6)' }
}));

// --- MAIN COMPONENT ---
const AdminMenuList = () => {
    const router = useRouter();
    const { pathname } = router;
    const [openCS, setOpenCS] = useState(pathname.includes('/cs'));

    const menuItems = [
        { title: 'Users', icon: <User size={22} weight="duotone" />, url: '/_admin/users' },
        { title: 'Properties', icon: <UserCircleGear size={22} weight="duotone" />, url: '/_admin/properties' },
    ];

    return (
        <MainWrapper>
            {/* 1. SIDEBAR SECTION */}
            <SidebarContainer>
                <Box sx={{ p: '40px 30px', display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ bgcolor: "#ffffffba", p: 1, borderRadius: '10px', display: 'flex' }}>
                        <img src="/img/favicon.svg" alt="logo" style={{ width: '35px' }} />
                    </Box>
                    <Typography variant="h5" fontWeight={700} letterSpacing={1}>Tripifly</Typography>
                </Box>

                <List disablePadding>
                    {menuItems.map((item) => (
                        <Link href={item.url} key={item.title} style={{ textDecoration: 'none' }}>
                            <StyledMenuButton active={pathname.includes(item.url)}>
                                <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                                <ListItemText primary={item.title} />
                            </StyledMenuButton>
                        </Link>
                    ))}

                    {/* Collapsible CS Menu */}
                    <StyledMenuButton onClick={() => setOpenCS(!openCS)} active={pathname.includes('/cs')}>
                        <ListItemIcon sx={{ minWidth: 40 }}><Headset size={22} weight="duotone" /></ListItemIcon>
                        <ListItemText primary="CS" />
                        {openCS ? <ExpandLess /> : <ExpandMore />}
                    </StyledMenuButton>
                    <Collapse in={openCS} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            <Link href="/_admin/cs/faq" style={{ textDecoration: 'none' }}>
                                <StyledMenuButton sx={{ pl: 7 }} active={pathname.includes('/faq')}>
                                    <ListItemText primary="FAQ" />
                                </StyledMenuButton>
                            </Link>
                            <Link href="/_admin/cs/notice" style={{ textDecoration: 'none' }}>
                                <StyledMenuButton sx={{ pl: 7 }} active={pathname.includes('/notice')}>
                                    <ListItemText primary="Notice" />
                                </StyledMenuButton>
                            </Link>
                        </List>
                    </Collapse>
                </List>

                <Box sx={{ mt: 'auto', p: 3, borderTop: `1px solid ${adminColors.border}` }}>
                    <StyledMenuButton sx={{ m: 0 }}>
                        <ListItemIcon sx={{ minWidth: 40 }}><SignOut size={22} /></ListItemIcon>
                        <ListItemText primary="Logout" />
                    </StyledMenuButton>
                </Box>
            </SidebarContainer>

            {/* 2. HEADER & CONTENT SECTION */}
            <RightSideArea>
                <AdminHeader>
                    <Typography variant="h6" fontWeight={700}>Dashboard Overview</Typography>
                    <Stack direction="row" spacing={3} alignItems="center">
                        <IconButton sx={{ color: '#1b8cc5ff' }}><Bell size={24} /></IconButton>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                            <Box textAlign="right">
                                <Typography variant="body2" fontWeight={700}>Admin User</Typography>
                                <Typography variant="caption" sx={{ color: "#2e7b99ff" }}>Super Admin</Typography>
                            </Box>
                            <Avatar src="/img/profile/admin.jpg" sx={{ border: `2px solid ${adminColors.theme}` }} />
                        </Stack>
                    </Stack>
                </AdminHeader>

                <ContentCard>
                    {/* Bu yerda sahifa kontenti chiqadi */}
                    <Box mb={4}>
                        <Typography variant="h4" fontWeight={900} color={adminColors.dark}>
                            Welcome to Tripifly Admin
                        </Typography>
                        <Typography variant="body1" color="textSecondary" sx={{ mt: 1 }}>
                            Manage your users, tours, and community boards in a unified interface.
                        </Typography>
                    </Box>
                    <Divider sx={{ mb: 4 }} />
                    
                    {/* Namuna Jadval yoki Malumotlar */}
                    <Box sx={{ p: 4, bgcolor: '#307ba1ff', borderRadius: '15px', border: '1px dashed #D1EAF0' }}>
                        <Typography align="center" color="textSecondary">
                            Select a menu from the sidebar to start managing data.
                        </Typography>
                    </Box>
                </ContentCard>
            </RightSideArea>
        </MainWrapper>
    );
};

export default AdminMenuList;