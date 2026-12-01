export const metadata = {
	alternates: { canonical: 'https://getinfinitybox.com/terms-of-service' },
	title: 'Terms of Service',
	description: 'Terms for using the InfinityBox website, getinfinitybox.com.',
};

export default function TermsOfService() {
	return (
		<main className="bg-white pt-20 pb-20">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
				<h1 className="text-4xl font-bold text-neutral-900 mb-8">Terms of Service</h1>
				<div className="prose prose-lg text-neutral-600">
					<p>Last updated: 30 Nov 2026</p>
					<p>
						These terms apply to your use of getinfinitybox.com, operated by InfinityBox Private Limited (&ldquo;InfinityBox&rdquo;). By using the site you agree to them.
					</p>
					<h2>1. About the site</h2>
					<p>
						The site describes our commercial dishwashing services. It is for general information. It is not an offer or a contract, and nothing on it is a guarantee of any result. Services are provided only under a written agreement with InfinityBox.
					</p>
					<h2>2. Acceptable use</h2>
					<p>
						Use the site only for lawful purposes. Do not attempt to disrupt it, gain unauthorised access to it, or copy it in bulk by automated means other than normal search-engine indexing.
					</p>
					<h2>3. Content and ownership</h2>
					<p>
						The text, logos, images and video on this site belong to InfinityBox or its licensors. You may not reproduce them without our written permission, except for quoting short extracts with credit.
					</p>
					<h2>4. Enquiries</h2>
					<p>
						Information you send through the contact form is handled as described in our <a href="/privacy-policy">Privacy Policy</a>.
					</p>
					<h2>5. Liability</h2>
					<p>
						We take care to keep the site accurate but provide it as is. To the extent the law allows, InfinityBox is not liable for losses arising from your use of the site or reliance on its content.
					</p>
					<h2>6. Links</h2>
					<p>The site may link to third-party websites. We do not control them and are not responsible for their content.</p>
					<h2>7. Governing law</h2>
					<p>These terms are governed by the laws of India. Courts at Bengaluru have jurisdiction.</p>
					<h2>8. Contact</h2>
					<p>
						InfinityBox Private Limited, Hustlehub Tech Park, HSR Layout, Bengaluru 560102. Email:{' '}
						<a href="mailto:admin@getinfinitybox.com">admin@getinfinitybox.com</a>.
					</p>
				</div>
			</div>
		</main>
	);
}
