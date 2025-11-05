export type TypeService =
  | 'cms'
  | 'pms'
  | 'isv'
  | 'infraestrutura-cloud '
  | 'gestao-de-custos-na-nuvem'
  | 'seguranca-e-governanca'
  | 'dados-e-ia'
  | 'ambiente-de-trabalho-moderno'
  | 'inovacao-de-aplicacoes';

export interface ServiceItemFromAPI {
  id: number;
  documentId: string;
  corDeFundo: string;
  corEfeitoDoTexto: string;
  corDeEfeito: string;
  botaoCTA: string;
  imageCardPath: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  titulo: string;
  subtitulo: string | null;
  bloco01Titulo: string;
  bloco01Descricao: string;
  listaDeServicoTitulo: string | null;
  listaDeServicos:
    | {
        title: string;
        subtitle: string;
        icon: string;
      }[]
    | null;
  tipoDeServico: TypeService | null;
  embedYoutube: string;
  videoDescription: string;
}

export interface ServiceListResponse {
  data: ServiceItemFromAPI[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}
