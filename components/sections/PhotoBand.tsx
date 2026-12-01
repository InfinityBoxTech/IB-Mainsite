// Full-width photo with a short statement over it.
export default function PhotoBand({
	img,
	alt,
	title,
	text,
	align = 'left',
}: {
	img: string;
	alt: string;
	title: string;
	text?: string;
	align?: 'left' | 'right';
}) {
	return (
		<section className='relative isolate min-h-[60vh] flex items-end overflow-hidden bg-neutral-900'>
			<img src={`/images/ops/${img}.webp`} alt={alt} loading='lazy' className='absolute inset-0 -z-10 h-full w-full object-cover' />
			<div
				className={`absolute inset-0 -z-10 ${
					align === 'left' ? 'bg-gradient-to-r from-black/80 via-black/40 to-transparent' : 'bg-gradient-to-l from-black/80 via-black/40 to-transparent'
				}`}
			/>
			<div className={`container-inner mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full flex ${align === 'right' ? 'justify-end' : ''}`}>
				<div className='max-w-xl text-white'>
					<h2 className='text-3xl md:text-5xl font-bold tracking-tight mb-4'>{title}</h2>
					{text && <p className='text-lg md:text-xl text-neutral-200 leading-relaxed'>{text}</p>}
				</div>
			</div>
		</section>
	);
}
