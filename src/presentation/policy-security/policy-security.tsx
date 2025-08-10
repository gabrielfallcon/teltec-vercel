import { BannerStaticTag, ContentTag } from '@/components';
import styles from './policy-security.module.scss';

function PolicySecurityComponent() {
  return (
    <>
      <BannerStaticTag
        backgroundColor="#1947B8"
        title="Termos de Uso"
        description="Versão 1.3 – 30/06/2025"
      />

      <ContentTag>
        <div className={styles.contentPolicy}>
          <p>
            Nós estamos comprometidos a manter a confiança depositada por você
            quando adquire nossos serviços e soluções. Entendemos que, ao se
            interessar em nossas soluções ou se tornar nosso parceiro e cliente,
            você nos confia seus dados e informações. Nesse sentido, o intuito
            da presente Política de Privacidade (“Política”) é apresentar de
            maneira transparente como seus dados e informações podem ser
            coletados, tratados, compartilhados e armazenados por nós, para a
            prestação de nossos serviços.
          </p>

          <p>
            A presente Política se refere tanto aos dados coletados e tratados
            dos visitantes ao nosso site quanto aos dados coletados e tratados
            dos nossos clientes e parceiros. Essa Política está dividida da
            seguinte forma para facilitar a sua compreensão:
          </p>

          <ul>
            <li> Quais informações coletamos</li>
            <li>Como utilizamos as informações coletadas</li>
            <li>Como, quando e com quem compartilhamos suas informações</li>
            <li>Como protegemos suas informações</li>
            <li>Atualizações dessa política de privacidade</li>
          </ul>

          <h3>Lei aplicável</h3>

          <p>
            Este documento deve ser lido em conjunto com o contrato que firmamos
            para a disponibilização de nossos serviços, caso você seja nosso
            cliente. Caso tenha dúvidas ou precise tratar de qualquer assunto
            relacionado a esta Política, entre em contato conosco através do
            e-mail contato@teltecsolutions.com.br.
          </p>

          <p>
            O aceite dessa Política também é realizado quando você acessa nosso
            site e concorda em receber nossos conteúdos de forma gratuita. Isso
            indicará que você está ciente e em total acordo com a maneira pela
            qual utilizaremos suas informações e seus dados.
          </p>

          <p>
            Você deve saber que poderá revogar seu consentimento a qualquer
            tempo, bastando que você assim requisite na forma do item 2.2
            abaixo. Após essa revogação, nós excluiremos os seus dados de nossa
            base, salvo cumprimento de obrigação legal ou regulatória, ou uso
            mediante anonimização.
          </p>

          <h2>1. INFORMAÇÕES QUE COLETAMOS</h2>

          <p>Nós coletamos os seguintes tipos de informações:</p>

          <strong>1.1 Informações fornecidas por você.</strong>

          <p>
            Dados de contato do Site. Se você fez contato por meio de nosso site
            (www.teltecsolutions.com.br), você poderá nos fornecer seu nome,
            sobrenome, telefone, e-mail, o conteúdo de sua mensagem, a empresa
            que você representa, seu ramo de atividade e seu cargo.
          </p>

          <p>
            Dados de Redes Sociais e navegação no Site. Se você realizou alguma
            forma de contato conosco por meio dos formulários disponibilizados
            através do site ou de redes sociais, coletamos dessas plataformas
            seu nome, sobrenome, e-mail, telefone, empresa, ramo de atividade,
            cargo e conteúdo de sua mensagem;
          </p>

          <p>
            Dados de navegação no website. Quando você visita o nosso website,
            você será perguntado se aceita a utilização de cookies para a
            melhoria da sua experiência e aprimoramento de campanhas. Cookies
            são arquivos de texto gerados e armazenados no seu navegador ou
            aparelho por sites, aplicativos e anúncios online. Nós utilizamos
            cookies, com as seguintes finalidades: lembrar suas preferências e
            configurações, entender seus comportamentos e interesses, direcionar
            nossas campanhas de marketing e compartilhamento. Através desta
            ferramenta, é possível perceber quantas vezes você visitou o nosso
            endereço eletrônico, endereço IP, localização geográfica, fonte de
            referência, dentre outros. Nenhum dado será compartilhado com
            terceiros ou utilizado para outros fins que não os expostos;
          </p>
        </div>
      </ContentTag>
    </>
  );
}

export default PolicySecurityComponent;
