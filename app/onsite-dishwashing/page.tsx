import ModelPage, { modelMetadata } from '@/components/seo/ModelPage';

export const metadata = modelMetadata('onsite');

export default function Page() {
	return <ModelPage model='onsite' />;
}
