'use client';

import { useState } from 'react';
import { Loader2, CheckCircle2, Upload } from 'lucide-react';

// Google Apps Script web app that writes to the "Careers applications" Sheet
// and saves CVs to Drive (InfinityBox Careers – Applications folder).
export const APPLY_ENDPOINT = process.env.NEXT_PUBLIC_APPLY_ENDPOINT || 'https://script.google.com/macros/s/AKfycbzbMxFodp_4gXq6ODiUiu1LiTDinv7Zd5ivysTXLzP2fmtfr66VyomuYcAP1qpMGk5f/exec';

const MAX_MB = 8;
const ACCEPT = '.pdf,.doc,.docx';

type Props = { roleTitle: string; roleLocation: string; roleSlug: string };

const field =
	'w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-base text-neutral-900 placeholder:text-neutral-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20';
const label = 'block text-sm font-medium text-neutral-700 mb-1.5';

function toBase64(file: File): Promise<string> {
	return new Promise((resolve, reject) => {
		const r = new FileReader();
		r.onload = () => resolve(String(r.result).split(',')[1] || '');
		r.onerror = () => reject(r.error);
		r.readAsDataURL(file);
	});
}

export default function ApplyForm({ roleTitle, roleLocation, roleSlug }: Props) {
	const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
	const [error, setError] = useState('');
	const [fileName, setFileName] = useState('');
	const city = (roleLocation || '').split(/[,(]/)[0].trim();

	async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setError('');
		const form = e.currentTarget;
		const fd = new FormData(form);
		const cv = fd.get('cv') as File | null;
		if (!cv || !cv.size) return setError('Please attach your CV.');
		const ext = cv.name.split('.').pop()?.toLowerCase() || '';
		if (!['pdf', 'doc', 'docx'].includes(ext)) return setError('CV must be a PDF or Word file.');
		if (cv.size > MAX_MB * 1024 * 1024) return setError(`CV must be under ${MAX_MB} MB.`);

		setStatus('sending');
		try {
			const payload = {
				role: `${roleTitle} – ${city}`,
				roleSlug,
				site: 'InfinityBox',
				name: fd.get('name'),
				email: fd.get('email'),
				phone: fd.get('phone'),
				city: fd.get('city'),
				experience: fd.get('experience'),
				company: fd.get('company'),
				currentCtc: fd.get('currentCtc'),
				expectedCtc: fd.get('expectedCtc'),
				notice: fd.get('notice'),
				linkedin: fd.get('linkedin'),
				hardest: fd.get('hardest'),
				website: fd.get('website'),
				source: new URLSearchParams(window.location.search).get('src') || document.referrer || 'direct',
				cvName: cv.name,
				cvData: await toBase64(cv),
			};
			const res = await fetch(APPLY_ENDPOINT, {
				method: 'POST',
				headers: { 'Content-Type': 'text/plain;charset=utf-8' },
				body: JSON.stringify(payload),
			});
			const out = await res.json().catch(() => ({ ok: res.ok }));
			if (!out.ok) throw new Error(out.error || 'failed');
			setStatus('done');
			form.reset();
			setFileName('');
		} catch {
			setStatus('error');
			setError('Something went wrong. Please try again, or email your CV to hiring@getinfinitybox.com.');
		}
	}

	if (status === 'done') {
		return (
			<div className='rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center'>
				<CheckCircle2 className='mx-auto mb-3 h-10 w-10 text-emerald-600' />
				<p className='text-lg font-semibold text-neutral-900'>Application received</p>
				<p className='mt-1 text-neutral-600'>
					Thank you. Our hiring team reviews every application and will contact you if your profile fits {roleTitle}.
				</p>
			</div>
		);
	}

	return (
		<form id='apply' onSubmit={onSubmit} className='rounded-2xl border border-neutral-200 bg-neutral-50 p-5 sm:p-6'>
			<h3 className='text-xl font-semibold text-neutral-900'>Apply for this role</h3>
			<p className='mt-1 mb-5 text-sm text-neutral-600'>Takes about 3 minutes. Fields marked * are required.</p>
			{/* honeypot */}
			<input type='text' name='website' tabIndex={-1} autoComplete='off' className='hidden' aria-hidden='true' />
			<div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
				<div>
					<label className={label} htmlFor='ap-name'>Full name *</label>
					<input id='ap-name' name='name' required className={field} autoComplete='name' />
				</div>
				<div>
					<label className={label} htmlFor='ap-phone'>Phone *</label>
					<input id='ap-phone' name='phone' required type='tel' className={field} autoComplete='tel' />
				</div>
				<div>
					<label className={label} htmlFor='ap-email'>Email *</label>
					<input id='ap-email' name='email' required type='email' className={field} autoComplete='email' />
				</div>
				<div>
					<label className={label} htmlFor='ap-city'>Current city *</label>
					<input id='ap-city' name='city' required className={field} />
				</div>
				<div>
					<label className={label} htmlFor='ap-exp'>Total experience (years) *</label>
					<input id='ap-exp' name='experience' required inputMode='decimal' className={field} />
				</div>
				<div>
					<label className={label} htmlFor='ap-company'>Current / last company</label>
					<input id='ap-company' name='company' className={field} />
				</div>
				<div>
					<label className={label} htmlFor='ap-cctc'>Current CTC (₹ LPA) *</label>
					<input id='ap-cctc' name='currentCtc' required className={field} placeholder='e.g. 9.5' />
				</div>
				<div>
					<label className={label} htmlFor='ap-ectc'>Expected CTC (₹ LPA) *</label>
					<input id='ap-ectc' name='expectedCtc' required className={field} placeholder='e.g. 12' />
				</div>
				<div>
					<label className={label} htmlFor='ap-notice'>Notice period *</label>
					<select id='ap-notice' name='notice' required className={field} defaultValue=''>
						<option value='' disabled>Select</option>
						<option>Immediate</option>
						<option>15 days</option>
						<option>30 days</option>
						<option>60 days</option>
						<option>90 days</option>
					</select>
				</div>
				<div>
					<label className={label} htmlFor='ap-li'>LinkedIn profile</label>
					<input id='ap-li' name='linkedin' type='url' className={field} placeholder='https://linkedin.com/in/…' />
				</div>
			</div>
			<div className='mt-4'>
				<label className={label} htmlFor='ap-hard'>The hardest thing you have owned end to end *</label>
				<textarea id='ap-hard' name='hardest' required rows={4} maxLength={1500} className={field}
					placeholder='What was it, what did you do, and what was the result?' />
			</div>
			<div className='mt-4'>
				<span className={label}>CV (PDF or Word, max {MAX_MB} MB) *</span>
				<label className='flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-neutral-300 bg-white px-4 py-3 text-neutral-600 hover:border-emerald-500'>
					<Upload className='h-5 w-5 text-emerald-600' />
					<span className='truncate'>{fileName || 'Choose file'}</span>
					<input name='cv' type='file' accept={ACCEPT} required className='sr-only'
						onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} />
				</label>
			</div>
			{error && <p className='mt-4 text-sm text-red-600'>{error}</p>}
			<button type='submit' disabled={status === 'sending'}
				className='mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 font-semibold text-white hover:bg-emerald-700 disabled:opacity-60 sm:w-auto'>
				{status === 'sending' ? (<><Loader2 className='h-5 w-5 animate-spin' /> Sending…</>) : 'Submit application'}
			</button>
		</form>
	);
}
