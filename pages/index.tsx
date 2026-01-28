import { NextPage } from 'next';
import useDeviceDetect from '../libs/hooks/useDeviceDetect';
import withLayoutMain from '../libs/components/layout/LayoutHome';
import CommunityBoards from '../libs/components/homepage/CommunityBoards';
import PopularProperties from '../libs/components/homepage/PopularProperties';
import TopAgents from '../libs/components/homepage/TopAgents';
import Events from '../libs/components/homepage/Events';
import TrendProperties from '../libs/components/homepage/TrendProperties';
import { Stack } from '@mui/material';
import Advertisement from '../libs/components/homepage/Advertisement';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import About1 from '../libs/components/homepage/About1';
import Counter2 from '../libs/components/homepage/Counter2';
import Choose2 from '../libs/components/homepage/Experience';
import Application from '../libs/components/homepage/Application';

export const getStaticProps = async ({ locale }: any) => ({
	props: {
		...(await serverSideTranslations(locale, ['common'])),
	},
});

const Home: NextPage = () => {
	const device = useDeviceDetect();

	if (device === 'mobile') {
		return (
			<Stack className={'home-page'}>
				<About1 />
				<Counter2 />
				<TrendProperties />
				<Choose2 />
				<PopularProperties />
				<Advertisement />
				<Application />
				<TopAgents />
				<Events />

			</Stack>
		);
	} else {
		return (
			<Stack className={'home-page'}>
				<About1 />
				<Counter2 />
				<TrendProperties />
				<Choose2 />
				<PopularProperties />
				<Advertisement />
				<Application />
				<TopAgents />
				<Events />
			</Stack>
		);
	}
};

export default withLayoutMain(Home);
