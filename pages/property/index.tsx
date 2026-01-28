import React, { ChangeEvent, MouseEvent, useEffect, useState } from 'react';
import { NextPage } from 'next';
import { Box, Button, Menu, MenuItem, Pagination, Stack, Typography, Grid, Container } from '@mui/material';
import PropertyCard from '../../libs/components/property/PropertyCard';
import useDeviceDetect from '../../libs/hooks/useDeviceDetect';
import withLayoutBasic from '../../libs/components/layout/LayoutBasic';
import Filter from '../../libs/components/property/Filter'; // <-- ESKI FILTER QAYTARILDI
import { useRouter } from 'next/router';
import { PropertiesInquiry } from '../../libs/types/property/property.input';
import { Property } from '../../libs/types/property/property';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import { Direction, Message } from '../../libs/enums/common.enum';
import { useMutation, useQuery, useReactiveVar } from '@apollo/client';
import { GET_PROPERTIES } from '../../apollo/user/query';
import { T } from '../../libs/types/common';
import { LIKE_TARGET_PROPERTY } from '../../apollo/user/mutation';
import { sweetMixinErrorAlert, sweetTopSmallSuccessAlert } from '../../libs/sweetAlert';
import { userVar } from '../../apollo/store';

export const getStaticProps = async ({ locale }: any) => ({
    props: {
        ...(await serverSideTranslations(locale, ['common'])),
    },
});

const PropertyList: NextPage = ({ initialInput, ...props }: any) => {
    const device = useDeviceDetect();
    const router = useRouter();
    const user = useReactiveVar(userVar);
    const [searchFilter, setSearchFilter] = useState<PropertiesInquiry>(
        router?.query?.input ? JSON.parse(router?.query?.input as string) : initialInput,
    );
    const [properties, setProperties] = useState<Property[]>([]);
    const [total, setTotal] = useState<number>(0);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [sortingOpen, setSortingOpen] = useState(false);
    const [filterSortName, setFilterSortName] = useState('New');

    /** APOLLO REQUESTS **/
    const [likeTargetProperty] = useMutation(LIKE_TARGET_PROPERTY);

    const {
        loading: getPropertiesLoading,
        data: getPropertiesData,
        error: getPropertiesError,
        refetch: getPropertiesRefetch,
    } = useQuery(GET_PROPERTIES, {
        fetchPolicy: 'network-only',
        variables: { input: searchFilter },
        notifyOnNetworkStatusChange: true,
        onCompleted: (data: T) => {
            setProperties(data?.getProperties?.list);
            setTotal(data?.getProperties?.metaCounter[0]?.total);
        },
    });

    /** LIFECYCLES **/
    useEffect(() => {
        if (router.query.input) {
            const inputObj = JSON.parse(router?.query?.input as string);
            setSearchFilter(inputObj);
        }
        setCurrentPage(searchFilter.page === undefined ? 1 : searchFilter.page);
    }, [router]);

    /** HANDLERS **/
    const handlePaginationChange = async (event: ChangeEvent<unknown>, value: number) => {
        searchFilter.page = value;
        await router.push(
            `/property?input=${JSON.stringify(searchFilter)}`,
            `/property?input=${JSON.stringify(searchFilter)}`,
            { scroll: false },
        );
        setCurrentPage(value);
    };

    const likePropertyHandler = async (user: T, id: string) => {
        try {
            if (!id) return;
            if (!user._id) throw new Error(Message.NOT_AUTHENTICATED);

            await likeTargetProperty({ variables: { input: id } });
            await getPropertiesRefetch({ input: initialInput });
            await sweetTopSmallSuccessAlert('Success', 800);
        } catch (err: any) {
            console.log('ERROR, likePropertyHandler:', err.message);
            sweetMixinErrorAlert(err.message).then();
        }
    };

    const sortingClickHandler = (e: MouseEvent<HTMLElement>) => {
        setAnchorEl(e.currentTarget);
        setSortingOpen(true);
    };

    const sortingCloseHandler = () => {
        setSortingOpen(false);
        setAnchorEl(null);
    };

    const sortingHandler = (e: React.MouseEvent<HTMLLIElement>) => {
        switch (e.currentTarget.id) {
            case 'new':
                setSearchFilter({ ...searchFilter, sort: 'createdAt', direction: Direction.DESC });
                setFilterSortName('New');
                break;
            case 'lowest':
                setSearchFilter({ ...searchFilter, sort: 'propertyPrice', direction: Direction.ASC });
                setFilterSortName('Lowest Price');
                break;
            case 'highest':
                setSearchFilter({ ...searchFilter, sort: 'propertyPrice', direction: Direction.DESC });
                setFilterSortName('Highest Price');
                break;
        }
        setSortingOpen(false);
        setAnchorEl(null);
    };

    if (device === 'mobile') {
        return <div>PROPERTIES MOBILE (Coming Soon)</div>;
    }

    return (
        <div id="property-list-page" style={{ position: 'relative' }}>
            <Container maxWidth="xl"> {/* 1300px kenglik uchun xl yoki lg ishlatamiz */}
                
                {/* SORTING SECTION (TOP RIGHT) */}
                <Box component={'div'} className={'right'} sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2, mb: 2 }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <Typography variant="body2" color="text.secondary">Sort by:</Typography>
                        <Button 
                            onClick={sortingClickHandler} 
                            endIcon={<KeyboardArrowDownRoundedIcon />}
                            sx={{ color: '#1A2027', fontWeight: 600, textTransform: 'none', bgcolor: '#fff', border: '1px solid #ddd' }}
                        >
                            {filterSortName}
                        </Button>
                    </Stack>
                    <Menu anchorEl={anchorEl} open={sortingOpen} onClose={sortingCloseHandler} sx={{ paddingTop: '5px' }}>
                        <MenuItem onClick={sortingHandler} id={'new'} disableRipple>New</MenuItem>
                        <MenuItem onClick={sortingHandler} id={'lowest'} disableRipple>Lowest Price</MenuItem>
                        <MenuItem onClick={sortingHandler} id={'highest'} disableRipple>Highest Price</MenuItem>
                    </Menu>
                </Box>

                <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} className={'property-page'}>
                    
                    {/* LEFT SIDE: FILTER */}
                    <Stack className={'filter-config'} sx={{ width: { xs: '100%', md: '300px' }, flexShrink: 0 }}>
                        {/* Oldingi Filter komponentini qaytardik */}
                        {/* @ts-ignore */}
                        <Filter searchFilter={searchFilter} setSearchFilter={setSearchFilter} initialInput={initialInput} />
                    </Stack>

                    {/* RIGHT SIDE: LIST */}
                    <Stack className="main-config" sx={{ flexGrow: 1 }} mb={'76px'}>
                        <Stack className={'list-config'}>
                            {properties?.length === 0 ? (
                                <Box sx={{ textAlign: 'center', py: 5 }}>
                                    <img src="/img/icons/icoAlert.svg" alt="" style={{ marginBottom: '10px' }} />
                                    <Typography>No Properties found!</Typography>
                                </Box>
                            ) : (
                                <Grid container spacing={3}>
                                    {properties.map((property: Property) => (
                                        <Grid item xs={12} sm={6} lg={4} key={property._id}>
                                            <PropertyCard 
                                                property={property} 
                                                likePropertyHandler={likePropertyHandler} 
                                            />
                                        </Grid>
                                    ))}
                                </Grid>
                            )}
                        </Stack>

                        {/* PAGINATION */}
                        <Stack className="pagination-config" sx={{ mt: 5, color: '#040404ff', alignItems: 'center' }}>
                            {properties.length !== 0 && (
                                <Pagination
                                    page={currentPage}
                                    count={Math.ceil(total / searchFilter.limit)}
                                    onChange={handlePaginationChange}
                                    shape="circular"
                                    color="primary"
                                />
                            )}
                            {properties.length !== 0 && (
                                <Typography variant="caption" sx={{ mt: 2, color: '#040404ff' }}>
                                    Total {total} properties available
                                </Typography>
                            )}
                        </Stack>
                    </Stack>
                </Stack>
            </Container>
        </div>
    );
};

PropertyList.defaultProps = {
    initialInput: {
        page: 1,
        limit: 9,
        sort: 'createdAt',
        direction: 'DESC',
        search: {
            // Eski squaresRange ni olib tashladik, chunki backendda yo'q
            // Agar backendda narx bo'yicha filter bo'lsa:
            pricesRange: {
                start: 0,
                end: 2000000,
            },
        },
    },
};

export default withLayoutBasic(PropertyList);