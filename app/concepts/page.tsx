import Link from 'next/link';

const concepts = [
	{ href: '/concepts/industrial-editorial', t: 'A. Industrial Editorial', d: 'Warm paper, deep ink and one signal colour. Big left-aligned type, asymmetric layouts, data as editorial proof.' },
	{ href: '/concepts/cinematic', t: 'B. Cinematic Infrastructure', d: 'Dark, full-bleed footage and numbered chapters. The operation as a film.' },
	{ href: '/concepts/human', t: 'C. Human Operations', d: 'Light and warm, with a serif voice. People first: the teams and leaders behind the service.' },
];

export default function Concepts() {
	return (
		<main className='min-h-screen bg-[#F2F1EA] text-[#10251D] px-6 py-24' style={{ fontFamily: 'var(--font-display)' }}>
			<div className='max-w-4xl mx-auto'>
				<p className='font-mono text-xs uppercase tracking-[0.2em] mb-4' style={{ fontFamily: 'var(--font-mono)' }}>InfinityBox · homepage concepts for review</p>
				<h1 className='text-5xl md:text-7xl font-bold tracking-tight mb-12'>Three directions</h1>
				<ul className='divide-y divide-[#10251D]/20 border-y border-[#10251D]/20'>
					{concepts.map((c) => (
						<li key={c.href}>
							<Link href={c.href} className='block py-8 group'>
								<span className='block text-3xl font-semibold group-hover:underline'>{c.t}</span>
								<span className='block mt-2 text-lg text-[#10251D]/70'>{c.d}</span>
							</Link>
						</li>
					))}
				</ul>
			</div>
		</main>
	);
}
