export const metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/privacy-policy' },
	title: 'Privacy Policy',
	description: 'How InfinityBox Private Limited collects, uses and protects personal information submitted through getinfinitybox.com.',
};

export default function PrivacyPolicy() {
	return (
		<main className="bg-white pt-20 pb-20">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
				<h1 className="text-4xl font-bold text-neutral-900 mb-8">Privacy Policy</h1>
				<div className="prose prose-lg text-neutral-600">
					<p>Last updated: 30 Nov 2026</p>
					<p>
						InfinityBox Private Limited (&ldquo;InfinityBox&rdquo;, &ldquo;we&rdquo;) provides commercial dishwashing as a service. This policy explains what personal information we collect through getinfinitybox.com, why we collect it and how we handle it.
					</p>
					<h2>1. Information we collect</h2>
					<p>
						When you use our contact form, we collect the details you enter: your name, work email address, company name, phone number, the services you are interested in and your message. We also receive basic technical information that your browser sends to any website, such as your IP address and browser type.
					</p>
					<h2>2. How we use it</h2>
					<p>
						We use the information to reply to your enquiry, to discuss our services with you and to keep a record of the conversation. We do not use it for any unrelated purpose.
					</p>
					<h2>3. Sharing</h2>
					<p>
						We do not sell your information or share it for advertising. It is seen only by InfinityBox staff who respond to enquiries, and by service providers who host our website, send email and store our contact records on our behalf.
					</p>
					<h2>4. Retention and security</h2>
					<p>
						We keep your details for as long as needed to respond to you and to maintain a business relationship, and delete them on request unless the law requires us to keep them. We use reasonable technical and organisational measures to protect the information we hold.
					</p>
					<h2>5. Your choices</h2>
					<p>
						You can ask us to access, correct or delete the personal information we hold about you, or to stop contacting you, by writing to{' '}
						<a href="mailto:admin@getinfinitybox.com">admin@getinfinitybox.com</a>.
					</p>
					<h2>6. Changes</h2>
					<p>We may update this policy and will change the date above when we do.</p>
					<h2>7. Contact</h2>
					<p>
						InfinityBox Private Limited, Hustlehub Tech Park, HSR Layout, Bengaluru 560102. Email:{' '}
						<a href="mailto:admin@getinfinitybox.com">admin@getinfinitybox.com</a>.
					</p>
				</div>
			</div>
		</main>
	);
}
