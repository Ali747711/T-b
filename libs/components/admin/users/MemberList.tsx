
import React from 'react';
import Link from 'next/link';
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
} from '@mui/material';
import { styled } from '@mui/material/styles';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import { Stack } from '@mui/material';
import { Member } from '../../../types/member/member';
import { REACT_APP_API_URL } from '../../../config';
import { MemberStatus, MemberType } from '../../../enums/member.enum';

// --- TYPES ---
interface MemberPanelListType {
    members: Member[];
    anchorEl: any;
    menuIconClickHandler: (event: React.MouseEvent<HTMLElement>, index: string | number) => void;
    menuIconCloseHandler: () => void;
    updateMemberHandler: (update: any) => void;
}

// --- COLORS ---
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

const StatusButton = styled(Button, {
    shouldForwardProp: (prop) => prop !== 'status',
})<{ status?: string }>(({ status }) => ({
    textTransform: 'none',
    fontWeight: 700,
    borderRadius: '100px',
    padding: '4px 12px',
    fontSize: '12px',
    backgroundColor: status === 'ACTIVE' ? 'rgba(46, 204, 113, 0.1)' : 'rgba(231, 76, 60, 0.1)',
    color: status === 'ACTIVE' ? '#27ae60' : '#30bcb3ff',
    border: `1px solid ${status === 'ACTIVE' ? '#2ecc71' : '#2faed1ff'}`,
    '&:hover': {
        backgroundColor: status === 'ACTIVE' ? '#2ecc71' : '#75d6ffff',
        color: '#fff',
    }
}));

const TypeButton = styled(Button)({
    textTransform: 'none',
    fontWeight: 700,
    borderRadius: '100px',
    padding: '4px 12px',
    fontSize: '12px',
    backgroundColor: 'rgba(28, 168, 203, 0.1)',
    color: colors.primary,
    border: `1px solid ${colors.primary}`,
    '&:hover': {
        backgroundColor: colors.primary,
        color: '#fff',
    }
});

// MB Full Name olib tashlandi
const headCells = [
    { id: 'id', label: 'MB ID', align: 'left', width: '250px' }, // ID uchun koproq joy
    { id: 'nickname', label: 'Nickname', align: 'left' },
    { id: 'phone', label: 'Phone Num', align: 'left' },
    { id: 'type', label: 'Member Type', align: 'center' },
    { id: 'warning', label: 'Warning', align: 'center' },
    { id: 'block', label: 'Blocks', align: 'center' },
    { id: 'state', label: 'Status', align: 'center' },
];

export const MemberPanelList = (props: MemberPanelListType) => {
    const { members, anchorEl, menuIconClickHandler, menuIconCloseHandler, updateMemberHandler } = props;

    return (
        <TableContainer sx={{ borderRadius: '15px', overflow: 'hidden' }}>
            <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle" size={'medium'}>
                <StyledTableHead>
                    <TableRow>
                        {headCells.map((headCell) => (
                            <TableCell 
                                key={headCell.id} 
                                align={headCell.align as any}
                                sx={{ width: headCell.width || 'auto' }} // ID ustuni kengligi
                            >
                                {headCell.label}
                            </TableCell>
                        ))}
                    </TableRow>
                </StyledTableHead>
                
                <TableBody>
                    {members.length === 0 ? (
                        <TableRow>
                            <TableCell align="center" colSpan={7} sx={{ py: 10 }}>
                                <Typography color="textSecondary" fontWeight={600}>
                                    No data found!
                                </Typography>
                            </TableCell>
                        </TableRow>
                    ) : (
                        members.map((member: Member, index: number) => {
                            const member_image = member.memberImage
                                ? `${REACT_APP_API_URL}/${member.memberImage}`
                                : '/img/profile/defaultUser.svg';
                            
                            return (
                                <StyledTableRow hover key={member?._id}>
                                    {/* MB ID - To'liq ID ko'rsatiladi */}
                                    <TableCell align="left">
                                        <Typography variant="body2" sx={{ fontFamily: 'monospace', color: colors.textGray, fontWeight: 600 }}>
                                            {member._id}
                                        </Typography>
                                    </TableCell>

                                    {/* NICKNAME */}
                                    <TableCell align="left">
                                        <Stack direction={'row'} alignItems="center" spacing={2}>
                                            <Link href={`/member?memberId=${member._id}`}>
                                                <Avatar src={member_image} sx={{ width: 35, height: 35, border: `2px solid ${colors.primary}` }} />
                                            </Link>
                                            <Link href={`/member?memberId=${member._id}`} style={{ textDecoration: 'none' }}>
                                                <Typography fontWeight={700} color={colors.secondary} sx={{ '&:hover': { color: colors.primary } }}>
                                                    {member.memberNick}
                                                </Typography>
                                            </Link>
                                        </Stack>
                                    </TableCell>

                                    {/* PHONE */}
                                    <TableCell align="left">{member.memberPhone}</TableCell>

                                    {/* MEMBER TYPE */}
                                    <TableCell align="center">
                                        <TypeButton onClick={(e: any) => menuIconClickHandler(e, index)}>
                                            {member.memberType}
                                        </TypeButton>
                                        <Menu
                                            anchorEl={anchorEl[index]}
                                            open={Boolean(anchorEl[index])}
                                            onClose={menuIconCloseHandler}
                                            TransitionComponent={Fade}
                                        >
                                            {Object.values(MemberType)
                                                .filter((ele) => ele !== member?.memberType)
                                                .map((type: string) => (
                                                    <MenuItem key={type} onClick={() => updateMemberHandler({ _id: member._id, memberType: type })}>
                                                        {type}
                                                    </MenuItem>
                                                ))}
                                        </Menu>
                                    </TableCell>

                                    <TableCell align="center">
                                        <Chip label={member.memberWarnings} size="small" />
                                    </TableCell>

                                    <TableCell align="center">
                                        <Chip label={member.memberBlocks} size="small" color="error" variant="outlined" />
                                    </TableCell>

                                    <TableCell align="center">
                                        <StatusButton status={member.memberStatus} onClick={(e: any) => menuIconClickHandler(e, member._id)}>
                                            {member.memberStatus}
                                        </StatusButton>
                                        <Menu
                                            anchorEl={anchorEl[member._id]}
                                            open={Boolean(anchorEl[member._id])}
                                            onClose={menuIconCloseHandler}
                                            TransitionComponent={Fade}
                                        >
                                            {Object.values(MemberStatus)
                                                .filter((ele: string) => ele !== member?.memberStatus)
                                                .map((status: string) => (
                                                    <MenuItem key={status} onClick={() => updateMemberHandler({ _id: member._id, memberStatus: status })}>
                                                        {status}
                                                    </MenuItem>
                                                ))}
                                        </Menu>
                                    </TableCell>
                                </StyledTableRow>
                            );
                        })
                    )}
                </TableBody>
            </Table>
        </TableContainer>
    );
};