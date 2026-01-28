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
    Divider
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

const CategoryChip = styled(Chip)({
    fontWeight: 700,
    backgroundColor: 'rgba(28, 168, 203, 0.1)',
    color: colors.primary,
    border: `1px solid ${colors.primary}`,
    borderRadius: '8px',
});

// --- HEAD CELLS ---
const headCells = [
    { id: 'id', label: 'ARTICLE ID', align: 'left', width: '250px' },
    { id: 'category', label: 'CATEGORY', align: 'center' },
    { id: 'title', label: 'TITLE', align: 'left' },
    { id: 'writer', label: 'WRITER', align: 'left' },
    { id: 'date', label: 'DATE', align: 'center' },
    { id: 'status', label: 'STATUS', align: 'center' },
];

interface FaqArticlesPanelListType {
    dense?: boolean;
    articlesData?: any[]; // Namuna sifatida articlesData nomiga almashtirildi
    anchorEl?: any;
    handleMenuIconClick?: any;
    handleMenuIconClose?: any;
    updateArticleStatusHandler?: any;
}

export const FaqArticlesPanelList = (props: FaqArticlesPanelListType) => {
    const {
        dense,
        articlesData = [1, 2, 3, 4, 5], // Namuna datasi
        anchorEl,
        handleMenuIconClick,
        handleMenuIconClose,
        updateArticleStatusHandler,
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
                        {articlesData.length === 0 ? (
                            <TableRow>
                                <TableCell align="center" colSpan={6} sx={{ py: 10 }}>
                                    <Typography color="textSecondary" fontWeight={600}>
                                        No articles found!
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            articlesData.map((article: any, index: number) => {
                                const writer_image = '/img/profile/defaultUser.svg';

                                return (
                                    <StyledTableRow hover key={index}>
                                        {/* ARTICLE ID */}
                                        <TableCell align="left">
                                            <Typography variant="body2" sx={{ fontFamily: 'monospace', color: colors.textGray, fontWeight: 600 }}>
                                                652a1b...{index}ad20f {/* Namuna ID */}
                                            </Typography>
                                        </TableCell>

                                        {/* CATEGORY */}
                                        <TableCell align="center">
                                            <CategoryChip label="FREE" size="small" />
                                        </TableCell>

                                        {/* TITLE */}
                                        <TableCell align="left">
                                            <Typography fontWeight={700} color={colors.secondary}>
                                                How to book a tour in Tripifly?
                                            </Typography>
                                        </TableCell>

                                        {/* WRITER */}
                                        <TableCell align="left">
                                            <Stack direction="row" alignItems="center" spacing={1.5}>
                                                <Avatar src={writer_image} sx={{ width: 30, height: 30, border: `1px solid ${colors.primary}` }} />
                                                <Typography variant="body2" fontWeight={600}>
                                                    Agent_Nick
                                                </Typography>
                                            </Stack>
                                        </TableCell>

                                        {/* DATE */}
                                        <TableCell align="center">
                                            <Typography variant="body2" color="textSecondary">
                                                19 Dec, 2025
                                            </Typography>
                                        </TableCell>

                                        {/* STATUS & ACTIONS */}
                                        <TableCell align="center">
                                            <Button 
                                                onClick={(e: any) => handleMenuIconClick(e, index)}
                                                sx={{ 
                                                    textTransform: 'none', 
                                                    fontWeight: 800, 
                                                    borderRadius: '100px',
                                                    color: colors.primary,
                                                    bgcolor: 'rgba(28, 168, 203, 0.1)',
                                                    border: `1px solid ${colors.primary}`,
                                                    px: 2
                                                }}
                                            >
                                                ACTIVE
                                            </Button>

                                            <Menu
                                                anchorEl={anchorEl[index]}
                                                open={Boolean(anchorEl[index])}
                                                onClose={handleMenuIconClose}
                                                TransitionComponent={Fade}
                                            >
                                                <MenuItem onClick={handleMenuIconClose}>
                                                    <Typography variant="subtitle2" color="error">BLOCK</Typography>
                                                </MenuItem>
                                                <MenuItem onClick={handleMenuIconClose}>
                                                    <Typography variant="subtitle2">ARCHIVE</Typography>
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