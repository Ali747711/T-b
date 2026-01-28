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
    Avatar,
    Typography,
    Stack,
	IconButton,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Property } from '../../../types/property/property';
import { REACT_APP_API_URL } from '../../../config';
import DeleteIcon from '@mui/icons-material/Delete';
import { PropertyStatus } from '../../../enums/property.enum';

// --- TYPES ---
interface PropertyPanelListType {
    properties: Property[];
    anchorEl: any;
    menuIconClickHandler: (event: React.MouseEvent<HTMLElement>, index: string | number) => void;
    menuIconCloseHandler: () => void;
    updatePropertyHandler: (update: any) => void;
    removePropertyHandler: (id: string) => void;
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
    color: status === 'ACTIVE' ? '#27ae60' : '#2fbed7ff',
    border: `1px solid ${status === 'ACTIVE' ? '#2ecc71' : '#26afd8ff'}`,
    '&:hover': {
        backgroundColor: status === 'ACTIVE' ? '#2ecc71' : '#12abd9ff',
        color: '#fff',
    }
}));

// --- HEAD CELLS ---
const headCells = [
    { id: 'id', label: 'PROPERTY ID', align: 'left', width: '250px' },
    { id: 'title', label: 'TITLE', align: 'left' },
    { id: 'price', label: 'PRICE', align: 'center' },
    { id: 'agent', label: 'AGENT', align: 'center' },
    { id: 'location', label: 'LOCATION', align: 'center' },
    { id: 'type', label: 'TYPE', align: 'center' },
    { id: 'status', label: 'STATUS', align: 'center' },
];

export const PropertyPanelList = (props: PropertyPanelListType) => {
    const {
        properties,
        anchorEl,
        menuIconClickHandler,
        menuIconCloseHandler,
        updatePropertyHandler,
        removePropertyHandler,
    } = props;

    return (
        <TableContainer sx={{ borderRadius: '15px', overflow: 'hidden' }}>
            <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle" size={'medium'}>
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
                    {properties.length === 0 ? (
                        <TableRow>
                            <TableCell align="center" colSpan={7} sx={{ py: 10 }}>
                                <Typography color="textSecondary" fontWeight={600}>
                                    Data not found!
                                </Typography>
                            </TableCell>
                        </TableRow>
                    ) : (
                        properties.map((property, index) => {
                            const propertyImage = `${REACT_APP_API_URL}/${property?.propertyImages[0]}`;

                            return (
                                <StyledTableRow hover key={property?._id}>
                                    {/* PROPERTY ID */}
                                    <TableCell align="left">
                                        <Typography variant="body2" sx={{ fontFamily: 'monospace', color: colors.textGray, fontWeight: 600 }}>
                                            {property._id}
                                        </Typography>
                                    </TableCell>

                                    {/* TITLE & IMAGE */}
                                    <TableCell align="left">
                                        <Stack direction={'row'} alignItems="center" spacing={2}>
                                            <Avatar 
                                                src={propertyImage} 
                                                variant="rounded"
                                                sx={{ width: 45, height: 45, border: `1px solid ${colors.border}` }} 
                                            />
                                            {property.propertyStatus === PropertyStatus.ACTIVE ? (
                                                <Link href={`/property/detail?id=${property?._id}`} style={{ textDecoration: 'none' }}>
                                                    <Typography fontWeight={700} color={colors.secondary} sx={{ '&:hover': { color: colors.primary } }}>
                                                        {property.propertyTitle}
                                                    </Typography>
                                                </Link>
                                            ) : (
                                                <Typography fontWeight={700} color={colors.textGray}>
                                                    {property.propertyTitle}
                                                </Typography>
                                            )}
                                        </Stack>
                                    </TableCell>

                                    {/* PRICE */}
                                    <TableCell align="center">
                                        <Typography fontWeight={700} color={colors.primary}>
                                            ${property.propertyPrice.toLocaleString()}
                                        </Typography>
                                    </TableCell>

                                    {/* AGENT */}
                                    <TableCell align="center">{property.memberData?.memberNick}</TableCell>

                                    {/* LOCATION */}
                                    <TableCell align="center">
                                        <Chip label={property.propertyLocation} size="small" variant="outlined" sx={{ fontWeight: 600 }} />
                                    </TableCell>

                                    {/* TYPE */}
                                    <TableCell align="center">{property.propertyType}</TableCell>

                                    {/* STATUS & ACTIONS */}
                                    <TableCell align="center">
                                        <Stack direction="row" spacing={1} justifyContent="center" alignItems="center">
                                            {property.propertyStatus === PropertyStatus.DELETE && (
                                                <IconButton 
                                                    color="error" 
                                                    onClick={() => removePropertyHandler(property._id)}
                                                    sx={{ bgcolor: 'rgba(231, 76, 60, 0.1)', '&:hover': { bgcolor: 'rgba(231, 76, 60, 0.2)' } }}
                                                >
                                                    <DeleteIcon fontSize="small" />
                                                </IconButton>
                                            )}

                                            {property.propertyStatus === PropertyStatus.SOLD && (
                                                <Chip label="SOLD" color="warning" sx={{ fontWeight: 700, borderRadius: '6px' }} />
                                            )}

                                            {property.propertyStatus === PropertyStatus.ACTIVE && (
                                                <>
                                                    <StatusButton 
                                                        status={property.propertyStatus}
                                                        onClick={(e: any) => menuIconClickHandler(e, index)}
                                                    >
                                                        {property.propertyStatus}
                                                    </StatusButton>

                                                    <Menu
                                                        anchorEl={anchorEl[index]}
                                                        open={Boolean(anchorEl[index])}
                                                        onClose={menuIconCloseHandler}
                                                        TransitionComponent={Fade}
                                                    >
                                                        {Object.values(PropertyStatus)
                                                            .filter((ele) => ele !== property.propertyStatus)
                                                            .map((status: string) => (
                                                                <MenuItem
                                                                    key={status}
                                                                    onClick={() => updatePropertyHandler({ _id: property._id, propertyStatus: status })}
                                                                >
                                                                    {status}
                                                                </MenuItem>
                                                            ))}
                                                    </Menu>
                                                </>
                                            )}
                                        </Stack>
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