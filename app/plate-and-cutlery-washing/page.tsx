import ServicePage, { serviceMetadata } from '@/components/seo/ServicePage';

export const metadata = serviceMetadata('plate-and-cutlery-washing');

export default function Page() {
	return <ServicePage slug='plate-and-cutlery-washing' />;
}
