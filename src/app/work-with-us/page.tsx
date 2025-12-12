import { WorkWithUsTag } from '@/presentation';
import { getJobs } from '@/services/gupy';

export default async function WorkWithUs() {
  const carrersList = await getJobs();

  return <WorkWithUsTag carrersList={carrersList} />;
}
