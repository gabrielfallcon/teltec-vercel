import { ButtonTag, ContentTag } from '@/components';
import styles from './carrers-detail.module.scss';

function CarrersDetailCompent() {
  return (
    <>
      <section className={styles.carrersDetailWrapper}>
        <ContentTag>
          <div className={styles.contentResumeJob}>
            <h2>Product Analyst | Senior</h2>

            <p>Oportunidade também disponível para PCD​</p>

            <span>Local</span>
            <span>Brasil - Remoto</span>

            <ButtonTag
              label="Candidatar-se agora >"
              size="md"
              variant="primary"
            />
          </div>

          <div className={styles.contentResponsability}>
            <div className={styles.item}>
              <span>Responsabilidades e atribuições​​</span>
              <ul>
                <li>
                  Atuar na análise e entendimento das necessidades de negócio,
                  traduzindo-as em requisitos funcionais e não funcionais claros
                  e detalhados;
                </li>
                <li>
                  Elaborar, documentar e refinar user stories, critérios de
                  aceite e fluxos funcionais;
                </li>
                <li>
                  Participar de reuniões de planejamento, refinamento e revisão
                  junto aos times de produto e desenvolvimento (Squads Ágeis);
                </li>
                <li>
                  Apoiar na priorização de demandas e no planejamento de
                  entregas, alinhando expectativas com stakeholders e áreas
                  parceiras;
                </li>
                <li>
                  Acompanhar o ciclo completo de desenvolvimento e evolução dos
                  produtos digitais, garantindo aderência às necessidades do
                  negócio e qualidade técnica;
                </li>
                <li>
                  Atuar de forma colaborativa com desenvolvedores, arquitetos e
                  QAs para garantir entendimento técnico e viabilidade das
                  soluções;
                </li>
                <li>
                  Contribuir na documentação técnica e funcional dos sistemas,
                  apoiando a gestão de mudanças e a comunicação entre times;
                </li>
                <li>
                  Monitorar e identificar oportunidades de melhoria nos produtos
                  e processos, propondo soluções inovadoras e orientadas a
                  dados;
                </li>
                <li>
                  Apoiar a automação de processos e integração de ferramentas de
                  CI/CD em conjunto com os times técnicos;
                </li>
                <li>
                  Garantir qualidade e performance dos produtos digitais, com
                  foco em entrega de valor ao cliente e satisfação do usuário
                  final.
                </li>
              </ul>
            </div>

            <div className={styles.item}>
              <span>Requisitos e qualificações​​​</span>

              <ul>
                <li>
                  Formação em Análise e Desenvolvimento de Sistemas, Engenharia
                  da Computação, Sistemas de Informação ou áreas correlatas;
                </li>
                <li>
                  Experiência com análise de requisitos e levantamento de
                  necessidades de negócio;
                </li>
                <li>
                  Vivência com escrita de user stories, critérios de aceite e
                  documentação funcional;
                </li>
                <li>
                  Conhecimento em metodologias ágeis (Scrum, Kanban) e
                  participação em squads multidisciplinares;
                </li>
                <li>
                  Capacidade de análise crítica, visão sistêmica e raciocínio
                  lógico para propor soluções tecnológicas;
                </li>
                <li>
                  Habilidade de comunicação para atuar entre áreas técnicas e de
                  negócio;
                </li>
                <li>
                  Experiência em ferramentas de gestão ágil (ex: Jira, Azure
                  DevOps, Trello, Miro);
                </li>
                <li>
                  Experiência com sustentação de sistemas, monitoramento de bugs
                  e suporte a canais digitais (URAs, apps, web);
                </li>
                <li>
                  Conhecimento em integrações e práticas DevOps será considerado
                  diferencial;
                </li>
                <li>
                  Desejável: vivência em ambientes críticos ou empresas de
                  telecomunicações/tecnologia; Perfil proativo, organizado,
                  colaborativo e orientado à melhoria contínua.
                </li>
              </ul>
            </div>
          </div>
        </ContentTag>
      </section>

      <section className={styles.benefitsWrapper}>
        <ContentTag>
          <div className={styles.contentBenefitsText}>
            <h2>Os melhores benefícios só a gente tem!</h2>

            <p>
              Somos incansáveis na busca pela excelência e estamos sempre em
              busca de novas parcerias para proporcionar uma vida mais saudável
              e feliz a todos os nossos colaboradores.
            </p>
          </div>

          <ul className={styles.benefitsList}>
            <li>Convênios médicos</li>
            <li>Convênios odontológicos</li>
            <li>Vale alimentação</li>
            <li>Vale transporte</li>
            <li>Seguro de vida</li>
            <li>Convênio SESC</li>
            <li>Convênio ACATE</li>
            <li>
              Benefícios flexíveis{' '}
              <p>
                Através das seguintes modalidades: refeição, alimentação, saúde,
                educação e mobilidade{' '}
              </p>
            </li>
            <li>Redução de carga horária para amamentação</li>
            <li>
              Bolsa de estudos <p>(Pós-graduação, MBA, especializações)</p>
            </li>
            <li>
              Bolsa de idiomas <p>Estudos de língua estrangeira.</p>
            </li>
            <li>
              Momento Conectar <p>Aulas práticas de atividades físicas.</p>
            </li>
            <li>
              Programa Runtec{' '}
              <p>
                Incentivos para que os colaboradores participem de competições
                esportivas.
              </p>
            </li>
            <li>Modelo híbrido de trabalho</li>
            <li>Café, frutas e snacks à disposição</li>
            <li>100% de subsídios em certificações técnicas</li>
            <li>
              Clube de vantagens{' '}
              <p>
                Contempla parcerias com a Vittude – plataforma de psicoterapia,
                Total Pass – plataforma de academias pelo Brasil todo e a New
                Value – plataforma de serviços financeiros.
              </p>
            </li>
            <li>Day Off de aniversário</li>
            <li>
              Programa indique e ganhe{' '}
              <p>Bonificações por indicação e contratação de profissionais.</p>
            </li>
            <li>Bonificação por atingimento de metas comerciais</li>
            <li>
              Teltec Academy{' '}
              <p>
                Universidade corporativa para favorecer a cultura de
                aprendizagem contínua e desenvolvimento.
              </p>
            </li>
            <li>
              Premiações{' '}
              <p>
                Prêmios para atitudes de destaque e para líderes destacados.
              </p>
            </li>
          </ul>
        </ContentTag>
      </section>
    </>
  );
}

export default CarrersDetailCompent;
