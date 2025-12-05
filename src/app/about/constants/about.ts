export interface ProccessProps {
  icon: string;
  summary: string;
  info: string;
}

export interface TeltecValuesProps {
  title: string;
  description: string;
}

export const listProccess: ProccessProps[] = [
  {
    icon: '/assets/png/comunity.png',
    summary:
      'Nosso objetivo é fazer um softlanding no campo digital. Colocamos nossa equipe do início ao fim do projeto.',
    info: 'Consultoria e diagnóstico personalizado',
  },
  {
    icon: '/assets/png/cloud.png',
    summary:
      'Através de nosso conhecimento técnico, desenvolvemos a solução ideal para nossos clientes.',
    info: 'Infraestrutura digital sob medida',
  },
  {
    icon: '/assets/png/ecosystem.png',
    summary:
      'Soluções 360 para promover a digitalização de todas as áreas de sua empresa.',
    info: 'Cloud IA, Cibersegurança, Finops e Modern Works',
  },
  {
    icon: '/assets/png/file.png',
    summary:
      'Onboarding de tecnologias capazes de melhorar o desempenho e eficiência da companhia.',
    info: 'Implementação estratégica',
  },
  {
    icon: '/assets/png/invest-monitor.png',
    summary:
      'Redução de custos e maior capacitação dos setores, evitando custos dispensáveis.',
    info: 'Otimização de custos',
  },
  {
    icon: '/assets/png/customer.png',
    summary:
      'Equipe especializada disponível para sanar dúvidas, educar e solucionar desafios do dia-a-dia.',
    info: 'Suporte contínuo',
  },
];

export const teltecValues: TeltecValuesProps[] = [
  {
    title: 'O hoje',
    description:
      'A Teltec Data atua como parceira na transformação digital, entregando um ecossistema de soluções tecnológicas que acompanha o cliente em todas as etapas da jornada',
  },
  {
    title: 'Como',
    description:
      'Combinamos experiência e inovação para entregar soluções digitais que transformam negócios. Atuamos com consultoria estratégica, infraestrutura sob medida, Cloud, IA, Cibersegurança, FinOps e Modern Work, garantindo performance, segurança e escalabilidade. Tudo isso com implementação ágil, otimização de custos e suporte contínuo, para que cada cliente avance com confiança rumo ao futuro.',
  },
  {
    title: 'O Amanhã',
    description:
      'Ser a principal parceira de negócios em tecnologia para empresas brasileiras, oferecendo soluções inovadoras, confiáveis e estratégicas que impulsionem a evolução digital e gerem impacto real nos resultados de nossos clientes.',
  },
];
