import ModelPage, { modelMetadata } from '@/components/seo/ModelPage';

export const metadata = modelMetadata('offsite');

export default function Page() {
	return <ModelPage model='offsite' />;
}
