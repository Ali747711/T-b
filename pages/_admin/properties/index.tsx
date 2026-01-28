import React, { useEffect, useState } from 'react';
import type { NextPage } from 'next';
import withAdminLayout from '../../../libs/components/layout/LayoutAdmin';
import { Box, Stack, Button, Divider, Select, MenuItem, Typography, TablePagination } from '@mui/material';
import { styled } from '@mui/material/styles';
import { TabContext } from '@mui/lab';
import { PropertyPanelList } from '../../../libs/components/admin/properties/PropertyList';
import { AllPropertiesInquiry } from '../../../libs/types/property/property.input';
import { Property } from '../../../libs/types/property/property';
import { PropertyLocation, PropertyStatus } from '../../../libs/enums/property.enum';
import { sweetConfirmAlert, sweetErrorHandling } from '../../../libs/sweetAlert';
import { PropertyUpdate } from '../../../libs/types/property/property.update';
import { useMutation, useQuery } from '@apollo/client';
import { REMOVE_PROPERTY_BY_ADMIN, UPDATE_PROPERTY_BY_ADMIN } from '../../../apollo/admin/mutation';
import { GET_ALL_PROPERTIES_BY_ADMIN } from '../../../apollo/admin/query';
import { T } from '../../../libs/types/common';

// --- STYLED COMPONENTS ---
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

const AdminProperties: NextPage = ({ initialInquiry, ...props }: any) => {
    const [anchorEl, setAnchorEl] = useState<[] | HTMLElement[]>([]);
    const [propertiesInquiry, setPropertiesInquiry] = useState<AllPropertiesInquiry>(initialInquiry);
    const [properties, setProperties] = useState<Property[]>([]);
    const [propertiesTotal, setPropertiesTotal] = useState<number>(0);
    const [value, setValue] = useState(
        propertiesInquiry?.search?.propertyStatus ? propertiesInquiry?.search?.propertyStatus : 'ALL',
    );
    const [searchType, setSearchType] = useState('ALL');

    /** APOLLO REQUESTS **/
    const [updatePropertyByAdmin] = useMutation(UPDATE_PROPERTY_BY_ADMIN);
    const [removePropertyByAdmin] = useMutation(REMOVE_PROPERTY_BY_ADMIN);

    const { refetch: getAllPropertiesByAdminRefetch } = useQuery(GET_ALL_PROPERTIES_BY_ADMIN, {
        fetchPolicy: 'network-only',
        variables: { input: propertiesInquiry },
        onCompleted: (data?: T) => {
            setProperties(data?.getAllPropertiesByAdmin?.list);
            setPropertiesTotal(data?.getAllPropertiesByAdmin?.metaCounter[0]?.total ?? 0);
        },
    });

    /** LIFECYCLES **/
    useEffect(() => {
        getAllPropertiesByAdminRefetch({ input: propertiesInquiry }).then();
    }, [propertiesInquiry]);

    /** HANDLERS **/
    const changePageHandler = async (event: unknown, newPage: number) => {
        propertiesInquiry.page = newPage + 1;
        setPropertiesInquiry({ ...propertiesInquiry });
    };

    const changeRowsPerPageHandler = async (event: React.ChangeEvent<HTMLInputElement>) => {
        propertiesInquiry.limit = parseInt(event.target.value, 10);
        propertiesInquiry.page = 1;
        setPropertiesInquiry({ ...propertiesInquiry });
    };

    const tabChangeHandler = (newValue: string) => {
        setValue(newValue);
        const inquiry = { ...propertiesInquiry, page: 1, sort: 'createdAt' };

        switch (newValue) {
            case 'ACTIVE': inquiry.search = { propertyStatus: PropertyStatus.ACTIVE }; break;
            case 'SOLD': inquiry.search = { propertyStatus: PropertyStatus.SOLD }; break;
            case 'DELETE': inquiry.search = { propertyStatus: PropertyStatus.DELETE }; break;
            default: delete inquiry?.search?.propertyStatus; break;
        }
        setPropertiesInquiry(inquiry);
    };

    const menuIconClickHandler = (e: any, index: string | number) => {
        const tempAnchor = [...anchorEl];
        tempAnchor[index as number] = e.currentTarget;
        setAnchorEl(tempAnchor as HTMLElement[]);
    };

    const menuIconCloseHandler = () => setAnchorEl([]);

    const removePropertyHandler = async (id: string) => {
        try {
            if (await sweetConfirmAlert('Are you sure to remove?')) {
                await removePropertyByAdmin({ variables: { input: id } });
                await getAllPropertiesByAdminRefetch({ input: propertiesInquiry });
            }
        } catch (err: any) {
            sweetErrorHandling(err).then();
        }
    };

    const searchTypeHandler = (newValue: string) => {
        setSearchType(newValue);
        const inquiry = { ...propertiesInquiry, page: 1 };
        if (newValue !== 'ALL') {
            inquiry.search = { ...inquiry.search, propertyLocationList: [newValue as PropertyLocation] };
        } else {
            delete inquiry?.search?.propertyLocationList;
        }
        setPropertiesInquiry(inquiry);
    };

    const updatePropertyHandler = async (updateData: PropertyUpdate) => {
        try {
            await updatePropertyByAdmin({ variables: { input: updateData } });
            menuIconCloseHandler();
            await getAllPropertiesByAdminRefetch({ input: propertiesInquiry });
        } catch (err: any) {
            sweetErrorHandling(err).then();
        }
    };

    return (
        <Box component={'div'} className={'content'}>
            <Typography variant={'h2'} sx={{ mb: '24px', fontWeight: 900, color: '#113D48' }}>
                Tour List
            </Typography>

            <Box component={'div'} sx={{ bgcolor: '#fff', p: '35px', borderRadius: '24px', boxShadow: '0 10px 40px rgba(17, 61, 72, 0.05)' }}>
                <TabContext value={value}>
                    {/* 1. SELECT LOCATION (SEARCH AREA) */}
                    
                    {/* 2. STATUS FILTERS (GORIZONTAL) */}
                    <Stack direction="row" spacing={2} sx={{ mb: '30px' }}>
                        {['ALL', 'ACTIVE', 'SOLD', 'DELETE'].map((status) => (
                            <StatusTabButton
                                key={status}
                                active={value === status}
                                onClick={() => tabChangeHandler(status)}
                            >
                                {status === 'DELETE' ? 'Delete' : status.charAt(0) + status.slice(1).toLowerCase()}
                            </StatusTabButton>
                        ))}
                    </Stack>

                    <Divider sx={{ mb: '30px', opacity: 0.5 }} />

                    {/* 3. TABLE DATA */}
                    <PropertyPanelList
                        properties={properties}
                        anchorEl={anchorEl}
                        menuIconClickHandler={menuIconClickHandler}
                        menuIconCloseHandler={menuIconCloseHandler}
                        updatePropertyHandler={updatePropertyHandler}
                        removePropertyHandler={removePropertyHandler}
                    />

                    <TablePagination
                        rowsPerPageOptions={[10, 20, 40, 60]}
                        component="div"
                        count={propertiesTotal}
                        rowsPerPage={propertiesInquiry?.limit}
                        page={propertiesInquiry?.page - 1}
                        onPageChange={changePageHandler}
                        onRowsPerPageChange={changeRowsPerPageHandler}
                        sx={{ mt: '20px' }}
                    />
                </TabContext>
            </Box>
        </Box>
    );
};

AdminProperties.defaultProps = {
    initialInquiry: {
        page: 1,
        limit: 10,
        sort: 'createdAt',
        direction: 'DESC',
        search: {},
    },
};

export default withAdminLayout(AdminProperties);