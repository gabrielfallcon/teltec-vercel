import { AboutTag } from '@/presentation';
import { listProccess, teltecValues } from './constants/about';

export default function About() {
  return <AboutTag listProccess={listProccess} teltecValues={teltecValues} />;
}
