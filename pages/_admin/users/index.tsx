import React, { useCallback, useEffect, useState } from 'react';
import type { NextPage } from 'next';
import withAdminLayout from '../../../libs/components/layout/LayoutAdmin';
import { MemberPanelList } from '../../../libs/components/admin/users/MemberList';
import { Box, InputAdornment, Stack, Divider, Select, MenuItem, OutlinedInput, TablePagination, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { TabContext } from '@mui/lab';
import CancelRoundedIcon from '@mui/icons-material/CancelRounded';
import { MembersInquiry } from '../../../libs/types/member/member.input';
import { Member } from '../../../libs/types/member/member';
import { MemberStatus, MemberType } from '../../../libs/enums/member.enum';
import { sweetErrorHandling } from '../../../libs/sweetAlert';
import { MemberUpdate } from '../../../libs/types/member/member.update';
import { useMutation, useQuery } from '@apollo/client';
import { UPDATE_MEMBER_BY_ADMIN } from '../../../apollo/admin/mutation';
import { GET_ALL_MEMBERS_BY_ADMIN } from '../../../apollo/admin/query';
import { T } from '../../../libs/types/common';

// --- STYLED COMPONENTS (Tugmalar dizayni uchun) ---
const StatusTabButton = styled(Button, {
    shouldForwardProp: (prop) => prop !== 'active',
})<{ active?: boolean }>(({ active }) => ({
    textTransform: 'none',
    fontWeight: 700,
    borderRadius: '10px',
    padding: '8px 24px',
    fontSize: '14px',
    backgroundColor: active ? '#1CA8CB' : 'transparent',
    color: active ? '#fff' : '#113D48',
    border: `1px solid ${active ? '#1CA8CB' : '#D1EAF0'}`,
    '&:hover': {
        backgroundColor: active ? '#1CA8CB' : 'rgba(28, 168, 203, 0.1)',
        borderColor: '#1CA8CB',
    }
}));

const AdminUsers: NextPage = ({ initialInquiry, ...props }: any) => {
    const [anchorEl, setAnchorEl] = useState<[] | HTMLElement[]>([]);
    const [membersInquiry, setMembersInquiry] = useState<MembersInquiry>(initialInquiry);
    const [members, setMembers] = useState<Member[]>([]);
    const [membersTotal, setMembersTotal] = useState<number>(0);
    const [value, setValue] = useState(
        membersInquiry?.search?.memberStatus ? membersInquiry?.search?.memberStatus : 'ALL',
    );
    const [searchText, setSearchText] = useState('');
    const [searchType, setSearchType] = useState('ALL');

    /** APOLLO REQUESTS **/
    const [updateMemberByAdmin] = useMutation(UPDATE_MEMBER_BY_ADMIN);
    const { refetch: getAllMembersRefetch } = useQuery(GET_ALL_MEMBERS_BY_ADMIN, {
        fetchPolicy: 'network-only',
        variables: { input: membersInquiry },
        notifyOnNetworkStatusChange: true,
        onCompleted: (data: T) => {
            setMembers(data?.getAllMembersByAdmin?.list);
            setMembersTotal(data?.getAllMembersByAdmin?.metaCounter[0]?.total ?? 0);
        },
    });

    /** LIFECYCLES **/
    useEffect(() => {
        getAllMembersRefetch({ input: membersInquiry }).then();
    }, [membersInquiry]);

    /** HANDLERS **/
    const changePageHandler = async (event: unknown, newPage: number) => {
        membersInquiry.page = newPage + 1;
        setMembersInquiry({ ...membersInquiry });
    };

    const changeRowsPerPageHandler = async (event: React.ChangeEvent<HTMLInputElement>) => {
        membersInquiry.limit = parseInt(event.target.value, 10);
        membersInquiry.page = 1;
        setMembersInquiry({ ...membersInquiry });
    };

    const tabChangeHandler = (newValue: string) => {
        setValue(newValue);
        setSearchText('');
        const inquiry = { ...membersInquiry, page: 1 };

        switch (newValue) {
            case 'ACTIVE': inquiry.search = { memberStatus: MemberStatus.ACTIVE }; break;
            case 'BLOCK': inquiry.search = { memberStatus: MemberStatus.BLOCKED }; break;
            case 'DELETE': inquiry.search = { memberStatus: MemberStatus.DELETE }; break;
            default: delete inquiry?.search?.memberStatus; break;
        }
        setMembersInquiry(inquiry);
    };

    const menuIconClickHandler = (e: any, index: string | number) => {
        const tempAnchor = [...anchorEl];
        tempAnchor[index as number] = e.currentTarget;
        setAnchorEl(tempAnchor as HTMLElement[]);
    };

    const updateMemberHandler = async (updateData: MemberUpdate) => {
        try {
            await updateMemberByAdmin({ variables: { input: updateData } });
            setAnchorEl([]);
            await getAllMembersRefetch({ input: membersInquiry });
        } catch (err: any) {
            sweetErrorHandling(err).then();
        }
    };

    const searchTextHandler = () => {
        setMembersInquiry({ ...membersInquiry, search: { ...membersInquiry.search, text: searchText } });
    };

    return (
        <Box component={'div'} className={'content'}>
            <Typography variant={'h2'} sx={{ mb: '24px', fontWeight: 900, color: '#113D48' }}>
                Member List
            </Typography>

            <Box component={'div'} sx={{ bgcolor: '#fff', p: '35px', borderRadius: '24px', boxShadow: '0 10px 40px rgba(17, 61, 72, 0.05)' }}>
                
                {/* 1. SEARCH AREA (TEPADA) */}
                <Stack direction="row" alignItems="center" sx={{ mb: '30px' }}>
                    <OutlinedInput
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        sx={{ flexGrow: 1, borderRadius: '12px', bgcolor: '#f4f7f9' }}
                        placeholder="Search user name"
                        onKeyDown={(event) => event.key === 'Enter' && searchTextHandler()}
                        endAdornment={
                            <InputAdornment position="end" sx={{ cursor: 'pointer' }} onClick={searchTextHandler}>
                                <img src="/img/icons/search_icon.png" alt={'searchIcon'} style={{ width: '20px' }} />
                            </InputAdornment>
                        }
                    />
                    <Select 
                        sx={{ width: '160px', ml: '20px', borderRadius: '12px' }} 
                        value={searchType}
                        onChange={(e) => {
                            const val = e.target.value;
                            setSearchType(val);
                            const inquiry = { ...membersInquiry, page: 1 };
                            if (val !== 'ALL') inquiry.search = { ...inquiry.search, memberType: val as MemberType };
                            else delete inquiry?.search?.memberType;
                            setMembersInquiry(inquiry);
                        }}
                    >
                        <MenuItem value={'ALL'}>All Types</MenuItem>
                        <MenuItem value={'USER'}>User</MenuItem>
                        <MenuItem value={'AGENT'}>Agent</MenuItem>
                        <MenuItem value={'ADMIN'}>Admin</MenuItem>
                    </Select>
                </Stack>

                {/* 2. STATUS FILTERS (SEARCHNING OSTIDA GORIZONTAL) */}
                <Stack direction="row" spacing={2} sx={{ mb: '30px' }}>
                    {['ALL', 'ACTIVE', 'BLOCK', 'DELETE'].map((status) => (
                        <StatusTabButton 
                            key={status}
                            active={value === status}
                            onClick={() => tabChangeHandler(status)}
                        >
                            {status === 'BLOCK' ? 'Blocked' : status === 'DELETE' ? 'Deleted' : status.charAt(0) + status.slice(1).toLowerCase()}
                        </StatusTabButton>
                    ))}
                </Stack>

                <Divider sx={{ mb: '30px', opacity: 0.5 }} />

                {/* 3. TABLE DATA */}
                <TabContext value={value}>
                    <MemberPanelList
                        members={members}
                        anchorEl={anchorEl}
                        menuIconClickHandler={menuIconClickHandler}
                        menuIconCloseHandler={() => setAnchorEl([])}
                        updateMemberHandler={updateMemberHandler}
                    />

                    <TablePagination
                        rowsPerPageOptions={[10, 20, 40, 60]}
                        component="div"
                        count={membersTotal}
                        rowsPerPage={membersInquiry?.limit}
                        page={membersInquiry?.page - 1}
                        onPageChange={changePageHandler}
                        onRowsPerPageChange={changeRowsPerPageHandler}
                        sx={{ mt: '20px' }}
                    />
                </TabContext>
            </Box>
        </Box>
    );
};

AdminUsers.defaultProps = {
    initialInquiry: {
        page: 1,
        limit: 10,
        sort: 'createdAt',
        search: {},
    },
};

export default withAdminLayout(AdminUsers);