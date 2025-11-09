// Terminal Models
export interface Terminal {
  nodeId: number;
  terminalId: number;
  name: string;
  vendorId: number | null;
  gcs: boolean;
  status: number;
  statusText: string;
  isDeleted: boolean;
  bankId: number | null;
  terminalTypeId: number | null;
  terminalGroup: string | null;
}

export interface PaginatedTerminals {
  items: Terminal[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export interface GetTerminalsParams {
  pageNumber?: number;
  pageSize?: number;
  searchTerm?: string;
  isDeleted?: boolean;
  bankId?: number;
  status?: number;
}
