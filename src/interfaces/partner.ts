export interface PartnerItemFromAPI {
  id: number;
  documentId: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  titulo: string;
  subtitulo: string | null;
  bloco01Titulo: string;
  bloco01Descricao: string;
  nossosServicosTitulo: string;
  nossosServicosDescricao: string;
  nomeDoParceiro: string;
}

export interface ServiceListResponse {
  data: PartnerItemFromAPI[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}
