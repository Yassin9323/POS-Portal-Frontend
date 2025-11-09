// Merchant Models
export interface Merchant {
  merchantRefId: number;
  merchantId: number;
  merchantName: string;
  isTerminalsActive: boolean;
  address1: string;
  address2: string;
  acquirerId: string;
  isDeleted: boolean;
  creationDate: string;
  lastUpdateDate: string;
  bankId: number;
  merchantGroup: string;
  terminalsCount: number; // Updated from totalTerminals to match backend
}

export interface PaginatedMerchants {
  items: Merchant[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export interface GetMerchantsParams {
  pageNumber?: number;
  pageSize?: number;
  searchTerm?: string;
  isDeleted?: boolean;
  bankId?: number;
}
