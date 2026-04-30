import { CareersResponse } from '@/interfaces/gupy';
import { CareersTag } from '@/presentation';
import { getJobs } from '@/services/gupy';

function isActiveJob(job: CareersResponse, now: Date): boolean {
  const publishedAt = job.publishedAt ? new Date(job.publishedAt) : null;
  const applicationDeadline = job.applicationDeadline
    ? new Date(job.applicationDeadline)
    : null;

  return (
    job.status === 'published' &&
    job.publicationType === 'external' &&
    (!publishedAt || publishedAt <= now) &&
    (!applicationDeadline || applicationDeadline >= now)
  );
}

export default async function CareersPage() {
  const careersList = await getJobs();
  const now = new Date();

  console.log(careersList, 'careersList');

  const jobs: CareersResponse[] = careersList.results.filter(job =>
    isActiveJob(job, now)
  );

  return <CareersTag careers={jobs} />;
}
