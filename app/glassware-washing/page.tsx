import ServicePage, { serviceMetadata } from '@/components/seo/ServicePage';

export const metadata = serviceMetadata('glassware-washing');

export default function Page() {
	return <ServicePage slug='glassware-washing' />;
}
