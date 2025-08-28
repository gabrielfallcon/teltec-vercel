import { ImageFormats } from './post';

export type TypeService = 'cms' | 'pms' | 'isv';

export interface ServiceItemFromAPI {
  id: number;
  documentId: string;
  corDeFundo: string;
  corDoTexto: string;
  corDeEfeito: string;
  botaoCTA: string;
  imageCard: {
    formats: ImageFormats;
    url: string;
  };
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
        icon: {
          formats: ImageFormats;
          url: string;
        };
      }[]
    | null;
  tipoDeServico: TypeService | null;
  embedYoutube: string;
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
