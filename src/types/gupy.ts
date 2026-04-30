export interface Job {
  id: number;
  name: string;
  status: string;
  publicationType: string;

  publishedAt: string | null;
  applicationDeadline: string | null;
  hiringDeadline: string | null;

  closedAt: string | null;
  cancelAt: string | null;

  addressCity?: string;
}
