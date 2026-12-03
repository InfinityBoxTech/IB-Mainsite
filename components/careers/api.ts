import { JobsApiResponse, JobListing, JobDetail } from './types';
import { careerJobs } from '@/data/careers';

// Open roles now live in data/careers.ts (static, versioned with the site).
// The functions keep their old async signatures so the components are unchanged.

export async function fetchJobs(params?: {
	page?: number;
	limit?: number;
	department?: string;
	search?: string;
}): Promise<{ jobs: JobListing[]; pagination: JobsApiResponse['data']['pagination'] }> {
	let jobs: JobListing[] = careerJobs.filter((j) => j.is_active);
	if (params?.department && params.department !== 'All') {
		jobs = jobs.filter((j) => j.department === params.department);
	}
	if (params?.search) {
		const q = params.search.toLowerCase();
		jobs = jobs.filter((j) => `${j.title} ${j.location} ${j.department}`.toLowerCase().includes(q));
	}
	const limit = params?.limit ?? 100;
	const page = params?.page ?? 1;
	const total = jobs.length;
	return {
		jobs: jobs.slice((page - 1) * limit, page * limit),
		pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
	};
}

export async function fetchJobById(id: number): Promise<JobDetail> {
	const job = careerJobs.find((j) => j.id === id);
	if (!job) throw new Error('Job not found');
	return job;
}

export async function fetchJobBySlug(slug: string): Promise<JobDetail> {
	const job = careerJobs.find((j) => j.slug === slug);
	if (!job) throw new Error('Job not found');
	return job;
}
