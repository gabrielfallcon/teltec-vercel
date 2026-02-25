import { CareersTag } from '@/presentation';
import { getJobs } from '@/services/gupy';

export default async function CareersPage() {
  const careersList = await getJobs();

  return <CareersTag careers={careersList} />;
}
