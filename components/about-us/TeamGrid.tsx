import { Linkedin, Mail } from 'lucide-react';
import { team, initials, type TeamMember } from '@/data/team';

function Portrait({ m, className = '' }: { m: TeamMember; className?: string }) {
	return m.image ? (
		<img src={m.image} alt={m.name} loading='lazy' className={`h-full w-full object-cover object-top ${className}`} />
	) : (
		<div className={`h-full w-full flex items-center justify-center bg-gradient-to-br from-emerald-700 to-neutral-900 text-white text-5xl font-bold ${className}`}>
			{initials(m.name)}
		</div>
	);
}

function Links({ m, dark = false }: { m: TeamMember; dark?: boolean }) {
	const cls = dark
		? 'w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white'
		: 'w-9 h-9 rounded-full bg-neutral-100 hover:bg-emerald-50 flex items-center justify-center text-neutral-700 hover:text-emerald-700';
	return (
		<div className='flex gap-2'>
			{m.linkedin && (
				<a href={m.linkedin} target='_blank' rel='noopener noreferrer' className={cls} aria-label={`${m.name} on LinkedIn`}>
					<Linkedin className='w-4 h-4' />
				</a>
			)}
			{m.email && (
				<a href={`mailto:${m.email}`} className={cls} aria-label={`Email ${m.name}`}>
					<Mail className='w-4 h-4' />
				</a>
			)}
		</div>
	);
}

export default function TeamGrid({ compact = false }: { compact?: boolean }) {
	const founders = team.filter((m) => m.founder);
	const others = team.filter((m) => !m.founder);
	if (compact) {
		return (
			<ul className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4'>
				{team.map((m) => (
					<li key={m.name}>
						<div className='aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-200'>
							<Portrait m={m} />
						</div>
						<p className='mt-3 font-semibold text-neutral-900 leading-tight'>{m.name}</p>
						<p className='text-sm text-neutral-500'>{m.role}</p>
					</li>
				))}
			</ul>
		);
	}
	return (
		<div className='flex flex-col gap-16'>
			<div className='grid gap-6 lg:grid-cols-2'>
				{founders.map((m) => (
					<article key={m.name} className='grid sm:grid-cols-[220px_1fr] overflow-hidden rounded-3xl bg-neutral-900 text-white'>
						<div className='aspect-[4/5] sm:aspect-auto sm:h-full bg-neutral-800'>
							<Portrait m={m} />
						</div>
						<div className='p-7 flex flex-col gap-3'>
							<p className='text-sm font-semibold uppercase tracking-wider text-emerald-400'>{m.role}</p>
							<h3 className='text-2xl font-bold'>{m.name}</h3>
							<p className='text-neutral-300 leading-relaxed text-[15px]'>{m.bio}</p>
							<div className='mt-auto pt-2'>
								<Links m={m} dark />
							</div>
						</div>
					</article>
				))}
			</div>
			<div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
				{others.map((m) => (
					<article key={m.name} className='flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-neutral-200'>
						<div className='aspect-[4/5] bg-neutral-100'>
							<Portrait m={m} />
						</div>
						<div className='p-6 flex flex-col gap-2 flex-1'>
							<h3 className='text-xl font-bold text-neutral-900'>{m.name}</h3>
							<p className='text-sm font-semibold text-emerald-700'>{m.role}</p>
							<p className='text-[15px] text-neutral-600 leading-relaxed'>{m.summary}</p>
							<div className='mt-auto pt-3'>
								<Links m={m} />
							</div>
						</div>
					</article>
				))}
			</div>
		</div>
	);
}
