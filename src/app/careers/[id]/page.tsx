import { CareersDetailTag } from '@/presentation';
import { getJobById } from '@/services/gupy';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const careerDetail = await getJobById(id);

  return <CareersDetailTag job={careerDetail} />;
}
