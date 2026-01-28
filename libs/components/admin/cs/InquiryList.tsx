"use client"
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
    TableCell,
    TableHead,
    TableBody,
    TableRow,
    Table,
    TableContainer,
    Button,
    Menu,
    Fade,
    MenuItem,
    Box,
    Chip,
    Avatar,
    Typography,
    Stack,
} from '@mui/material';
import { styled } from '@mui/material/styles';

// --- COLORS (Turmet Theme) ---
const colors = {
    primary: '#1CA8CB',
    secondary: '#113D48',
    lightBlue: '#F0F9FB',
    border: '#D1EAF0',
    white: '#ffffff',
    textGray: '#637381'
};

// --- STYLED COMPONENTS ---
const StyledTableHead = styled(TableHead)({
    backgroundColor: colors.lightBlue,
    '& .MuiTableCell-root': {
        color: colors.secondary,
        fontWeight: 800,
        fontSize: '13px',
        textTransform: 'uppercase',
        borderBottom: `2px solid ${colors.border}`,
    }
});

const StyledTableRow = styled(TableRow)({
    '&:hover': {
        backgroundColor: 'rgba(28, 168, 203, 0.04) !important',
        transition: '0.3s',
    },
    '& .MuiTableCell-root': {
        fontSize: '14px',
        color: colors.secondary,
        padding: '16px',
        borderBottom: `1px solid ${colors.border}`,
    }
});

const QnaStatusChip = styled(Chip, {
    shouldForwardProp: (prop) => prop !== 'status',
})<{ status?: string }>(({ status }) => ({
    fontWeight: 800,
    fontSize: '11px',
    borderRadius: '8px',
    backgroundColor: status === 'ANSWERED' ? 'rgba(46, 204, 113, 0.1)' : 'rgba(241, 196, 15, 0.1)',
    color: status === 'ANSWERED' ? '#27ae60' : '#f39c12',
    border: `1px solid ${status === 'ANSWERED' ? '#2ecc71' : '#f1c40f'}`,
}));

// --- HEAD CELLS ---
const headCells = [
    { id: 'id', label: 'INQUIRY ID', align: 'left', width: '250px' },
    { id: 'category', label: 'CATEGORY', align: 'center' },
    { id: 'title', label: 'SUBJECT', align: 'left' },
    { id: 'writer', label: 'WRITER', align: 'left' },
    { id: 'date', label: 'DATE', align: 'center' },
    { id: 'qna_case_status', label: 'QNA STATUS', align: 'center' },
];

interface InquiryPanelListType {
    dense?: boolean;
    membersData?: any;
    searchMembers?: any;
    anchorEl?: any;
    handleMenuIconClick?: any;
    handleMenuIconClose?: any;
    generateMentorTypeHandle?: any;
}

export const InquiryList = (props: InquiryPanelListType) => {
    const {
        dense,
        membersData = [1, 2, 3, 4, 5], // Namuna datasi
        anchorEl,
        handleMenuIconClick,
        handleMenuIconClose,
        generateMentorTypeHandle,
    } = props;
    const router = useRouter();

    return (
        <Stack>
            <TableContainer sx={{ borderRadius: '15px', overflow: 'hidden' }}>
                <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle" size={dense ? 'small' : 'medium'}>
                    <StyledTableHead>
                        <TableRow>
                            {headCells.map((headCell) => (
                                <TableCell 
                                    key={headCell.id} 
                                    align={headCell.align as any}
                                    sx={{ width: headCell.width || 'auto' }}
                                >
                                    {headCell.label}
                                </TableCell>
                            ))}
                        </TableRow>
                    </StyledTableHead>
                    
                    <TableBody>
                        {membersData.length === 0 ? (
                            <TableRow>
                                <TableCell align="center" colSpan={6} sx={{ py: 10 }}>
                                    <Typography color="textSecondary" fontWeight={600}>
                                        No inquiries found!
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            membersData.map((ele: any, index: number) => {
                                const member_image = '/img/profile/defaultUser.svg';
                                const qnaStatus = index % 2 === 0 ? 'ANSWERED' : 'PENDING'; // Namuna holati

                                return (
                                    <StyledTableRow hover key={index}>
                                        {/* INQUIRY ID */}
                                        <TableCell align="left">
                                            <Typography variant="body2" sx={{ fontFamily: 'monospace', color: colors.textGray, fontWeight: 600 }}>
                                                654d2a...{index}ef10c
                                            </Typography>
                                        </TableCell>

                                        {/* CATEGORY */}
                                        <TableCell align="center">
                                            <Chip 
                                                label="PAYMENT" 
                                                size="small" 
                                                sx={{ fontWeight: 700, bgcolor: colors.lightBlue, color: colors.primary }} 
                                            />
                                        </TableCell>

                                        {/* TITLE / SUBJECT */}
                                        <TableCell align="left">
                                            <Link href={`/_admin/cs/inquiry/detail?id=${index}`} style={{ textDecoration: 'none' }}>
                                                <Typography fontWeight={700} color={colors.secondary} sx={{ '&:hover': { color: colors.primary } }}>
                                                    Problem with tour booking payment
                                                </Typography>
                                            </Link>
                                        </TableCell>

                                        {/* WRITER */}
                                        <TableCell align="left">
                                            <Stack direction="row" alignItems="center" spacing={1.5}>
                                                <Avatar src={member_image} sx={{ width: 30, height: 30, border: `1px solid ${colors.primary}` }} />
                                                <Typography variant="body2" fontWeight={600}>
                                                    User_Nick
                                                </Typography>
                                            </Stack>
                                        </TableCell>

                                        {/* DATE */}
                                        <TableCell align="center">
                                            <Typography variant="body2" color="textSecondary">
                                                20 Dec, 2025
                                            </Typography>
                                        </TableCell>

                                        {/* QNA STATUS & ACTIONS */}
                                        <TableCell align="center">
                                            <Stack direction="row" spacing={1} justifyContent="center" alignItems="center">
                                                <QnaStatusChip 
                                                    label={qnaStatus} 
                                                    status={qnaStatus} 
                                                    size="small" 
                                                />
                                                <Button 
                                                    onClick={(e: any) => handleMenuIconClick(e, index)}
                                                    sx={{ 
                                                        minWidth: '35px',
                                                        height: '30px',
                                                        borderRadius: '8px',
                                                        color: colors.primary,
                                                        bgcolor: 'rgba(28, 168, 203, 0.1)',
                                                        fontWeight: 900
                                                    }}
                                                >
                                                    ...
                                                </Button>
                                            </Stack>

                                            <Menu
                                                anchorEl={anchorEl[index]}
                                                open={Boolean(anchorEl[index])}
                                                onClose={handleMenuIconClose}
                                                TransitionComponent={Fade}
                                            >
                                                <MenuItem onClick={handleMenuIconClose}>
                                                    <Typography variant="subtitle2">Reply</Typography>
                                                </MenuItem>
                                                <MenuItem onClick={handleMenuIconClose}>
                                                    <Typography variant="subtitle2" color="error">Close Inquiry</Typography>
                                                </MenuItem>
                                            </Menu>
                                        </TableCell>
                                    </StyledTableRow>
                                );
                            })
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Stack>
    );
};