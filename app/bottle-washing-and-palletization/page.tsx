import ServicePage, { serviceMetadata } from '@/components/seo/ServicePage';

export const metadata = serviceMetadata('bottle-washing-and-palletization');

export default function Page() {
	return <ServicePage slug='bottle-washing-and-palletization' />;
}
