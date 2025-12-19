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
      path: '#jobs',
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
    src: '/assets/profiles/marcos.jpg',
    summary:
      '"A Teltec é uma empresa humana e colaborativa, que investe constantemente em pessoas, sempre inserindo, ouvindo e colocando cada um como dono. Os colaboradores são engajados com o propósito e esse espírito de time é contagiante. É um ambiente diferenciado, que valoriza cada indivíduo, oferecendo espaço de aprendizado, oportunidades de crescimento e acolhimento. Trabalhar aqui significa ter liberdade para dividir ideias, sentir-se respeitado e confortável para compartilhar experiências, independentemente da diversidade. Como muitos dizem, trabalhar na Teltec é uma verdadeira utopia: ambiente incrível, gestores acessíveis e inúmeras oportunidades de desenvolvimento e aperfeiçoamento profissional."',
    autor: 'Marcos Vinicius Ribeiro',
    job: 'Analista de Soluções Cloud – Suporte',
  },
  {
    src: '/assets/profiles/leonardo.jpg',
    summary:
      '"Trabalhar na Teltec é uma experiência ímpar. Desde os cargos de liderança até os estagiários, todos são acessíveis, receptivos e sempre dispostos a ajudar ou ouvir novas ideias. O ambiente é inspirador e acolhedor, promovendo constantemente o desenvolvimento pessoal e profissional. A Teltec valoriza o que há de melhor em cada um de nós, incentivando a colaboração, a inovação e o crescimento conjunto."',
    autor: 'Leonardo Rodrigues de Andrade',
    job: 'Estagiário em Soluções Cloud – Adoção',
  },
  {
    src: '/assets/profiles/isis.jpeg',
    summary:
      '"A Teltec é mais que um local de trabalho ou uma empresa; a Teltec é um lugar de acolhimento, com pessoas incríveis e verdadeiros profissionais. Trabalhar na Teltec, pra mim, é um privilégio. Aqui eu tenho qualidade de vida, oportunidades de crescimento e aprendizado. Trabalhar na Teltec é uma bênção de Deus na minha vida!"',
    autor: 'Isis Carvalho',
    job: 'Assistente de Soluções Cloud - Aplicações de Negócio',
  },
  {
    src: '/assets/profiles/camila.jpg',
    summary:
      '"Trabalhar na Teltec Data é ter a certeza de estar em um ambiente humano e leve, com uma cultura que reconhece e respeita cada colaborador. É gratificante fazer parte de um time que compartilha conhecimento, se apoia no dia a dia e comemora cada conquista em conjunto. Aqui, me sinto motivada a crescer todos os dias, e não só como profissional, mas também como pessoa em um lugar que valoriza de verdade as relações e o bem-estar de todos."',
    autor: 'Camila Aparecida dos Santos',
    job: 'Assistente Comercial',
  },
  {
    src: '/assets/profiles/vania.jpeg',
    summary:
      '"A Teltec é uma empresa de grandes oportunidades.Aqui, temos autonomia para desenvolver projetos e pessoas, buscando sempre o crescimento e aprendizado.Valorizamos o cuidado, a colaboração, o respeito e a diversidade.Trabalhar na Teltec é fazer parte de um ambiente que inspira, transforma e impulsiona o futuro."',
    autor: 'Vania Faria',
    job: 'Gerente de Operações',
  },
];
