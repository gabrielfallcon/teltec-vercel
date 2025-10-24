import { ImageFormats, RichTextBlock } from './post';

export interface BannerProps {
  text: string;
}

export interface ClientProps {
  titulo: string;
  numeros: number;
  info: string;
  path: string;
}

export interface HomeItemFromAPI {
  id: number;
  documentId: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  banners: BannerProps[];
  quemSomosTitulo: string;
  quemSomosDescricao: RichTextBlock[];
  clientes: ClientProps[];
  nossosServicosTitulo: string;
  nossosServicosDescricao: RichTextBlock[];
}

export interface HomeListResponse {
  data: HomeItemFromAPI[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface BannerFromAPI {
  id: number;
  title: string;
  buttonName: string;
  buttonPath: string;
  textColor: string;
  position: 'left' | 'center' | 'rigth';
  imageDesktop: ImageFormats;
  imageMobile: ImageFormats;
  fontSize: number;
}
