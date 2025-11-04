// Terminal Models
export interface Terminal {
  nodeId: number;
  terminalId: number;
  name: string;
  status: number;
  isDeleted: boolean;
  deployDate: string;
  lastUpdate: string;
  bankId: number;
  terminalTypeId: number;
  acquirerTerminalId: string;
  isCard: boolean;
  isTahweel: boolean;
  isMvisa: boolean;
  totalBatches: number;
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
}
