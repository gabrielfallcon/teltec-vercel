import { ReactNode } from 'react';

interface SquadProps {
  title: string;
  subtitle: string;
  icon: string;
  button?: { path: string; label: string };
}

interface ValueProps {
  step: string;
  description: ReactNode;
}

interface StepJobProps {
  step: string;
}

interface SliderProps {
  src: string;
  summary: string;
  autor: string;
  job: string;
}

export const listSquadProps: SquadProps[] = [
  {
    icon: '/assets/icon/like.png',
    title: 'Cultura e bem-estar',
    subtitle:
      'Temos um espaço colaborativo que estimula a criatividade, o trabalho e o happy hour e contamos com práticas semanais para promover hábitos saudáveis. Por aqui, não pode faltar café, boas risadas e diversão, pois acreditamos que nos momentos de integração e bate-papo que as conexões entre os times acontecem!',
  },
  {
    icon: '/assets/icon/partner.png',
    title: 'Trabalho Híbrido',
    subtitle:
      'Assumimos o modelo híbrido de trabalho para aproveitar o melhor dos dois mundos com autonomia e flexibilidade. O importante é estarmos sempre conectados!',
  },
  {
    icon: '/assets/icon/pms03.png',
    title: 'Inovação e desenvolvimento',
    subtitle:
      'Aceleramos o desenvolvimento de habilidades para talentos ansiosos por aprender e trabalhar com tecnologias de ponta. Temos programa de bolsa de estudos para pós-graduação e idiomas, universidade corporativa, treinamentos e certificações técnicas, capacitação mensal e PDIs.',
  },
  {
    icon: '/assets/icon/cms02.png',
    title: 'Certificações Técnicas',
    subtitle:
      'Oferecemos treinamentos e certificações exclusivas da Microsoft para impulsionar seu desenvolvimento. Nossas certificações tecnológicas são 100% custeadas pela Teltec.',
  },
  {
    icon: '/assets/icon/work-hard.png',
    title: 'Work Hard, Play hard!',
    subtitle:
      'Temos foco total na meta e objetivos, mas também trabalhamos com alto astral. Nossos encontros são organizados especialmente para que todos aproveitem um momento único, acreditamos que as integrações são essenciais para a nossa qualidade de vida.',
  },
  {
    icon: '/assets/icon/rocket-work.png',
    title: 'Go LATAM',
    subtitle:
      'Trabalhe com clientes Nacionais e LATAM ao lado de um dos maiores players de tecnologia do mundo: Microsoft. E aproveite dos nossos escritórios em São Paulo, Brasília, Porto Alegre e Florianópolis.',
  },
  {
    icon: '/assets/icon/sprout.png',
    title: 'Agenda ESG Teltec 2030: Transformar é nosso desafio!',
    subtitle:
      'Tornando o mundo cada vez mais colaborativo, sustentável e humano, nós, da Teltec, acreditamos nas pessoas e em seu poder de transformação! Por aqui, nutrimos ambientes colaborativos, mantendo vivo o desejo de buscar a excelência na construção de um futuro melhor. Nosso papel na construção desse futuro tem responsabilidade, ética e paixão! Nesse sentido, desde 2019, somos apoiadores e signatários do Movimento Nacional ODS SC – movimento social, constituído por voluntários, de caráter apartidário, plural e ecumênico, com a finalidade de contribuir para a melhoria da qualidade de vida da sociedade catarinense, visando cumprir e facilitar a incorporação dos compromissos da Agenda 2030 para o desenvolvimento sustentável.',
    button: {
      label: 'Confira nossas vagas',
      path: '/carrers',
    },
  },
];

export const listValues: ValueProps[] = [
  {
    step: '01.',
    description: (
      <span>
        <strong>O combinado</strong> é o combinado.
      </span>
    ),
  },
  {
    step: '02.',
    description: (
      <span>
        <strong>Trabalhamos juntos,</strong> ganhamos juntos.
      </span>
    ),
  },
  {
    step: '03.',
    description: (
      <span>
        O importante <strong>é fazer acontecer.</strong> Coloque seu bloco na
        rua!
      </span>
    ),
  },
  {
    step: '04.',
    description: (
      <span>
        Acomodação é o <strong>princípio do fim.</strong>
      </span>
    ),
  },
  {
    step: '05.',
    description: (
      <span>
        Todos têm procuração com plenos poderes{' '}
        <strong>para fazer o que é certo.</strong>
      </span>
    ),
  },
  {
    step: '06.',
    description: (
      <span>
        Missão dada é <strong>missão cumprida.</strong>
      </span>
    ),
  },
  {
    step: '07.',
    description: (
      <span>
        Dentro da Teltec, <strong>só alto astral.</strong>
      </span>
    ),
  },
  {
    step: '08.',
    description: (
      <span>
        <strong>Simplicidade</strong> é o grau máximo da sofisticação.
      </span>
    ),
  },
];

export const listStepJobs: StepJobProps[] = [
  {
    step: 'Cadastro',
  },
  {
    step: 'Entrevista com o RH',
  },
  {
    step: 'Teste Mindsight',
  },
  {
    step: ' Entrevista (Gestão)',
  },
  {
    step: 'Formulário de Compliance',
  },
  {
    step: 'Validação técnica',
  },
  {
    step: 'Carta Oferta',
  },
  {
    step: 'Contratação',
  },
];

export const imagesSlider: SliderProps[] = [
  {
    src: '/assets/banners/banner-01-mobile.png',
    summary:
      '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velitm."',
    autor: 'Amanda Barbosa',
    job: 'Marketing',
  },
  {
    src: '/assets/banners/banner-01-mobile.png',
    summary:
      '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velitm."',
    autor: 'Amanda Barbosa',
    job: 'Marketing',
  },
  {
    src: '/assets/banners/banner-01-mobile.png',
    summary:
      '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velitm."',
    autor: 'Amanda Barbosa',
    job: 'Marketing',
  },
];
