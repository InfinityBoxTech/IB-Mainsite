import ServicePage, { serviceMetadata } from '@/components/seo/ServicePage';

export const metadata = serviceMetadata('crate-washing');

export default function Page() {
	return <ServicePage slug='crate-washing' />;
}
