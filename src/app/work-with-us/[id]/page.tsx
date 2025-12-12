import { CarrersDetailTag } from '@/presentation';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // const services = await getServices();
  console.log(id);

  return <CarrersDetailTag />;
}
